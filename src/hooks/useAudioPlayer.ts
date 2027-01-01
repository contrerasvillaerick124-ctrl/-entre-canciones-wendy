/* ==========================================================================
   ENTRE CANCIONES, WENDY - Hook de reproductor de audio (abstraccion)

   Implementacion real basada en un unico HTMLAudioElement persistente.
   Reglas:
   - El audio solo empieza por una accion del usuario (play sincrono en el clic).
   - Un solo elemento <audio>; no se recrea al cambiar cancion, volumen o estado.
   - La fuente solo se reasigna cuando cambia la URL.
   - Si play() es rechazado se maneja sin errores en consola y el estado no
     queda en "reproduciendo".
   ========================================================================== */

import { useCallback, useEffect, useRef, useState } from 'react';

export type EstadoReproduccion = 'idle' | 'cargando' | 'reproduciendo' | 'pausado';

export interface CancionActiva {
  id: string;
  titulo: string;
  artista: string;
  portada?: string;
  url: string;
  proveedor: 'nativo' | 'spotify' | 'youtube';
}

export interface AudioPlayerAPI {
  reproducir: () => Promise<void>;
  reproducirCancion: (cancion: CancionActiva) => void;
  precargar: (cancion: CancionActiva | null) => void;
  pausar: () => Promise<void>;
  alternar: () => Promise<void>;
  buscar: (segundos: number) => void;
  saltar: (deltaSegundos: number) => void;
  setVolumen: (volumen: number) => void;
  setCancion: (cancion: CancionActiva) => void;
  estado: EstadoReproduccion;
  volumen: number;
  cancion: CancionActiva | null;
  progreso: number;
  duracion: number;
  error: string | null;
  esReproducible: boolean;
  setOnEnded: (cb: () => void) => void;
}

const URL_VALIDA = (url: string): boolean =>
  Boolean(url && url !== '#' && !url.startsWith('mailto:'));

const ULTIMA_CANCION_KEY = 'welcome:ultima-cancion';

function leerUltimaCancion(): string | null {
  try {
    return window.sessionStorage.getItem(ULTIMA_CANCION_KEY);
  } catch {
    return null;
  }
}

function guardarUltimaCancion(id: string): void {
  try {
    window.sessionStorage.setItem(ULTIMA_CANCION_KEY, id);
  } catch {
    /* sessionStorage no disponible */
  }
}

export interface CancionElegible {
  id: string;
  titulo: string;
  artista: string;
  audio_url: string | null;
  portada_url: string | null;
  favorita: boolean;
}

/* Elige al azar respetando favoritas primero y distinta de la ultima. */
export function elegirCancionBienvenida(canciones: CancionElegible[]): CancionActiva | null {
  const conAudio = canciones.filter((c) => {
    const titulo = c.titulo?.trim() ?? '';
    return Boolean(c.audio_url) && titulo.length > 0 && titulo !== '00_00';
  });
  const favoritas = conAudio.filter((c) => c.favorita);
  const pool = favoritas.length > 0 ? favoritas : conAudio;
  if (pool.length === 0) return null;

  const ultimaId = leerUltimaCancion();
  const opciones = pool.length > 1 ? pool.filter((c) => c.id !== ultimaId) : pool;
  const disponibles = opciones.length > 0 ? opciones : pool;
  const elegida = disponibles[Math.floor(Math.random() * disponibles.length)];

  guardarUltimaCancion(elegida.id);
  return {
    id: elegida.id,
    titulo: elegida.titulo,
    artista: elegida.artista,
    portada: elegida.portada_url ?? undefined,
    url: elegida.audio_url ?? '',
    proveedor: 'nativo',
  };
}

export function useAudioPlayer(): AudioPlayerAPI {
  const [estado, setEstado] = useState<EstadoReproduccion>('idle');
  const [volumen, setVolumenState] = useState(0.7);
  const [cancion, setCancionState] = useState<CancionActiva | null>(null);
  const [progreso, setProgreso] = useState(0);
  const [duracion, setDuracion] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const precargaRef = useRef<HTMLAudioElement | null>(null);
  const cancionRef = useRef<CancionActiva | null>(null);
  const onEndedRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(true);
  const intentoRef = useRef(0);
  const gestoPendienteRef = useRef(false);
  const quiereSonarRef = useRef(false);
  const volumenRef = useRef(0.7);
  const reproducirConGestoRef = useRef<(c: CancionActiva) => void>(() => {});

  const esReproducible = useCallback(
    (c: CancionActiva) => c.proveedor === 'nativo' && URL_VALIDA(c.url),
    []
  );

  /* Un solo <audio> persistente + un segundo Audio oculto solo para precargar. */
  useEffect(() => {
    mountedRef.current = true;
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.volume = 0.7;
    audioRef.current = audio;

    const pre = new Audio();
    pre.preload = 'metadata';
    pre.muted = true;
    pre.volume = 0;
    precargaRef.current = pre;

    /* Ambos elementos comparten listeners. Solo el activo (audioRef) afecta
       al estado de la UI; el otro queda como reserva precargada silenciosa. */
    const handleTimeUpdate = (evento: Event) => {
      const el = evento.currentTarget as HTMLAudioElement;
      if (!mountedRef.current || audioRef.current !== el) return;
      const d = el.duration;
      setProgreso(d > 0 && Number.isFinite(d) ? el.currentTime / d : 0);
    };

    const handleLoadedMetadata = (evento: Event) => {
      const el = evento.currentTarget as HTMLAudioElement;
      if (!mountedRef.current || audioRef.current !== el) return;
      setDuracion(Number.isFinite(el.duration) ? el.duration : 0);
    };

    const handlePlaying = (evento: Event) => {
      const el = evento.currentTarget as HTMLAudioElement;
      if (!mountedRef.current || audioRef.current !== el) return;
      gestoPendienteRef.current = false;
      setError(null);
      setEstado('reproduciendo');
    };

    const handleWaiting = (evento: Event) => {
      const el = evento.currentTarget as HTMLAudioElement;
      if (!mountedRef.current || audioRef.current !== el || el.paused) return;
      setEstado('cargando');
    };

    const handleEnded = (evento: Event) => {
      const el = evento.currentTarget as HTMLAudioElement;
      if (!mountedRef.current || audioRef.current !== el) return;
      quiereSonarRef.current = false;
      setEstado('pausado');
      setProgreso(0);
      onEndedRef.current?.();
    };

    const handleError = (evento: Event) => {
      const el = evento.currentTarget as HTMLAudioElement;
      if (!mountedRef.current || audioRef.current !== el) return;
      if (!el.getAttribute('src')) return;
      if (el.error?.code === 1) return;
      quiereSonarRef.current = false;
      setError('No se pudo cargar el archivo de audio.');
      setEstado('idle');
    };

    /* Si el navegador bloquea el autoplay, el primer clic/tecla del usuario
       arranca la cancion ya cargada. Va en fase burbuja para que los botones
       (play, siguiente, Entrar...) ejecuten antes su propia accion y no se
       pisen con este reintento. */
    const desbloquearConGesto = (evento: Event) => {
      if (!gestoPendienteRef.current) return;
      if (evento.type === 'keydown') {
        const target = evento.target;
        if (
          target instanceof Element &&
          target.closest('button, a, input, select, textarea, [role="button"]')
        ) {
          return;
        }
      }
      gestoPendienteRef.current = false;
      const target = cancionRef.current;
      if (target) reproducirConGestoRef.current(target);
    };

    for (const el of [audio, pre]) {
      el.addEventListener('timeupdate', handleTimeUpdate);
      el.addEventListener('loadedmetadata', handleLoadedMetadata);
      el.addEventListener('playing', handlePlaying);
      el.addEventListener('waiting', handleWaiting);
      el.addEventListener('ended', handleEnded);
      el.addEventListener('error', handleError);
    }
    window.addEventListener('click', desbloquearConGesto);
    window.addEventListener('keydown', desbloquearConGesto);

    /* Si Welcome eligio cancion antes de que este efecto corriera (los efectos
       de los hijos se ejecutan antes que los del padre), dejamos su fuente lista. */
    const pendiente = cancionRef.current;
    if (pendiente && esReproducible(pendiente)) {
      const yaCargada = audio.dataset.cancionUrl === pendiente.url;
      if (!yaCargada) {
        audio.dataset.cancionUrl = pendiente.url;
        audio.src = pendiente.url;
        audio.preload = 'auto';
        audio.load();
      }
      /* Si se pidio reproducir (p. ej. tras el doble montaje de StrictMode),
         retomamos el play sobre el audio vigente sin esperar otro render. */
      if (quiereSonarRef.current) {
        const token = ++intentoRef.current;
        setEstado('cargando');
        let promesa: Promise<void> | undefined;
        try {
          promesa = audio.play();
        } catch {
          if (intentoRef.current === token) {
            quiereSonarRef.current = false;
            setError('No se pudo iniciar la reproduccion.');
            setEstado('idle');
          }
        }
        if (promesa && typeof promesa.catch === 'function') {
          promesa.catch((motivo: unknown) => {
            if (!mountedRef.current || intentoRef.current !== token) return;
            quiereSonarRef.current = false;
            const nombre = motivo instanceof DOMException ? motivo.name : '';
            if (nombre === 'NotAllowedError') {
              gestoPendienteRef.current = true;
              setEstado('idle');
              return;
            }
            setError('No se pudo iniciar la reproduccion.');
            setEstado('idle');
          });
        }
      }
    }

    return () => {
      mountedRef.current = false;
      for (const el of [audio, pre]) {
        el.removeEventListener('timeupdate', handleTimeUpdate);
        el.removeEventListener('loadedmetadata', handleLoadedMetadata);
        el.removeEventListener('playing', handlePlaying);
        el.removeEventListener('waiting', handleWaiting);
        el.removeEventListener('ended', handleEnded);
        el.removeEventListener('error', handleError);
        el.pause();
      }
      window.removeEventListener('click', desbloquearConGesto);
      window.removeEventListener('keydown', desbloquearConGesto);
      if (audioRef.current === audio || audioRef.current === pre) audioRef.current = null;
      if (precargaRef.current === audio || precargaRef.current === pre) precargaRef.current = null;
    };
  }, [esReproducible]);

  /* Aplicar volumen a ambos elementos sin recrearlos. */
  useEffect(() => {
    const v = Math.max(0, Math.min(1, volumen));
    volumenRef.current = v;
    if (audioRef.current) audioRef.current.volume = v;
    if (precargaRef.current) precargaRef.current.volume = v;
  }, [volumen]);

  /* Carga una cancion SIN reproducirla (la fuente queda lista). */
  const setCancionHook = useCallback((c: CancionActiva) => {
    gestoPendienteRef.current = false;
    quiereSonarRef.current = false;
    cancionRef.current = c;
    setCancionState((prev) =>
      prev && prev.id === c.id && prev.url === c.url && prev.titulo === c.titulo && prev.artista === c.artista
        ? prev
        : c
    );
    setError(null);

    const audio = audioRef.current;
    if (!audio) return;

    if (!esReproducible(c)) {
      intentoRef.current += 1;
      audio.pause();
      delete audio.dataset.cancionUrl;
      audio.removeAttribute('src');
      audio.load();
      setEstado('idle');
      setProgreso(0);
      setDuracion(0);
      return;
    }

    /* Misma fuente ya cargada: no reasignar src ni cortar la reproduccion. */
    if (audio.dataset.cancionUrl === c.url) return;

    intentoRef.current += 1;
    audio.pause();
    audio.dataset.cancionUrl = c.url;
    audio.src = c.url;
    audio.preload = 'auto';
    audio.load();
    setEstado('idle');
    setProgreso(0);
    setDuracion(0);
  }, [esReproducible]);

  /* Asigna la fuente (si cambio) y llama play() en el mismo tick.
     Si la cancion pedida ya estaba precargada en la reserva, se promueve esa
     reserva a elemento activo para arrancar al instante con su buffer. */
  const reproducirCancion = useCallback((c: CancionActiva) => {
    if (!esReproducible(c)) {
      cancionRef.current = c;
      quiereSonarRef.current = false;
      setCancionState((prev) => (prev && prev.id === c.id && prev.url === c.url ? prev : c));
      setError('Esta cancion no tiene una fuente de audio valida.');
      setEstado('idle');
      return;
    }

    quiereSonarRef.current = true;
    cancionRef.current = c;
    setCancionState((prev) =>
      prev && prev.id === c.id && prev.url === c.url && prev.titulo === c.titulo && prev.artista === c.artista
        ? prev
        : c
    );
    setError(null);

    const audio = audioRef.current;
    if (!audio) return;

    gestoPendienteRef.current = false;
    const mismaFuente = audio.dataset.cancionUrl === c.url;

    if (!mismaFuente) {
      const reserva = precargaRef.current;
      const puedePromover =
        !!reserva &&
        reserva !== audio &&
        reserva.dataset.cancionUrl === c.url &&
        !reserva.error;

      if (puedePromover && reserva) {
        /* La reserva ya tiene cargada esta cancion: pasa a ser la activa. */
        audio.pause();
        audio.muted = true;
        audioRef.current = reserva;
        precargaRef.current = audio;
        reserva.muted = false;
        reserva.volume = volumenRef.current;
        try {
          reserva.currentTime = 0;
        } catch {
          /* algunos navegadores no permiten seek aun sin metadata */
        }
        setProgreso(0);
        setDuracion(Number.isFinite(reserva.duration) ? reserva.duration : 0);
      } else {
        audio.pause();
        audio.dataset.cancionUrl = c.url;
        audio.src = c.url;
        audio.preload = 'auto';
        audio.load();
        setProgreso(0);
        setDuracion(0);
      }
    } else if (!audio.paused) {
      /* Ya esta sonando o cargando la misma fuente: no repetir play(). */
      if (audio.readyState >= 3) setEstado('reproduciendo');
      return;
    }

    const activo = audioRef.current;
    if (!activo) return;

    const token = ++intentoRef.current;
    setEstado('cargando');

    let promesa: Promise<void> | undefined;
    try {
      promesa = activo.play();
    } catch {
      if (intentoRef.current === token) {
        quiereSonarRef.current = false;
        setError('No se pudo iniciar la reproduccion.');
        setEstado('idle');
      }
      return;
    }

    if (promesa && typeof promesa.catch === 'function') {
      promesa.catch((motivo: unknown) => {
        /* AbortError por cambio de cancion o pausa deliberada: se ignora. */
        if (!mountedRef.current || intentoRef.current !== token) return;
        const nombre = motivo instanceof DOMException ? motivo.name : '';
        if (nombre === 'NotAllowedError') {
          /* Autoplay bloqueado por el navegador: se reintenta con el primer gesto. */
          quiereSonarRef.current = false;
          gestoPendienteRef.current = true;
          setEstado('idle');
          return;
        }
        quiereSonarRef.current = false;
        setError('No se pudo iniciar la reproduccion.');
        setEstado('idle');
      });
    }
  }, [esReproducible]);

  useEffect(() => {
    reproducirConGestoRef.current = reproducirCancion;
  }, [reproducirCancion]);

  const reproducir = useCallback((): Promise<void> => {
    const target = cancionRef.current;
    if (!target) {
      setError('No hay cancion seleccionada.');
      return Promise.resolve();
    }
    reproducirCancion(target);
    return Promise.resolve();
  }, [reproducirCancion]);

  const pausar = useCallback(async () => {
    intentoRef.current += 1;
    gestoPendienteRef.current = false;
    quiereSonarRef.current = false;
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setEstado('pausado');
  }, []);

  const alternar = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused && !audio.ended) {
      intentoRef.current += 1;
      gestoPendienteRef.current = false;
      quiereSonarRef.current = false;
      audio.pause();
      setEstado('pausado');
      return;
    }
    const target = cancionRef.current;
    if (!target) return;
    reproducirCancion(target);
  }, [reproducirCancion]);

  /* Mueve el tiempo de la cancion activa (segundos absolutos). */
  const buscar = useCallback((segundos: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const dur = audio.duration;
    const max = Number.isFinite(dur) && dur > 0 ? dur : Math.max(0, segundos);
    const destino = Math.max(0, Math.min(Number.isFinite(segundos) ? segundos : 0, max));
    try {
      audio.currentTime = destino;
    } catch {
      return;
    }
    if (Number.isFinite(dur) && dur > 0) setProgreso(destino / dur);
  }, []);

  /* Adelanta o retrocede el tiempo de la cancion activa. */
  const saltar = useCallback((deltaSegundos: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const dur = audio.duration;
    const base = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const max = Number.isFinite(dur) && dur > 0 ? dur : Math.max(0, base + deltaSegundos);
    const destino = Math.max(0, Math.min(base + deltaSegundos, max));
    try {
      audio.currentTime = destino;
    } catch {
      return;
    }
    if (Number.isFinite(dur) && dur > 0) setProgreso(destino / dur);
  }, []);

  /* Precarga la siguiente cancion en un segundo Audio oculto. */
  const precargar = useCallback((c: CancionActiva | null) => {
    const pre = precargaRef.current;
    if (!pre) return;

    if (!c || !esReproducible(c)) {
      if (pre.dataset.cancionUrl) {
        pre.pause();
        delete pre.dataset.cancionUrl;
        pre.removeAttribute('src');
        pre.load();
      }
      return;
    }

    const audio = audioRef.current;
    if (audio && audio.dataset.cancionUrl === c.url) return;
    if (pre.dataset.cancionUrl === c.url && !pre.error) return;

    pre.muted = true;
    pre.volume = 0;
    pre.dataset.cancionUrl = c.url;
    pre.src = c.url;
    pre.preload = 'auto';
    pre.load();
  }, [esReproducible]);

  const setVolumenHook = useCallback((v: number) => {
    const valor = Math.max(0, Math.min(1, v));
    volumenRef.current = valor;
    setVolumenState(valor);
    if (audioRef.current) audioRef.current.volume = valor;
    if (precargaRef.current) precargaRef.current.volume = valor;
  }, []);

  const setOnEndedHook = useCallback((cb: () => void) => {
    onEndedRef.current = cb;
  }, []);

  return {
    reproducir,
    reproducirCancion,
    precargar,
    pausar,
    alternar,
    buscar,
    saltar,
    setVolumen: setVolumenHook,
    setCancion: setCancionHook,
    setOnEnded: setOnEndedHook,
    estado,
    volumen,
    cancion,
    progreso,
    duracion,
    error,
    esReproducible: !!cancion && esReproducible(cancion),
  };
}
