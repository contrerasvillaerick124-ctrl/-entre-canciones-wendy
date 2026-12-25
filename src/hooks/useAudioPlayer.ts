/* ==========================================================================
   ENTRE CANCIONES, WENDY - Hook de reproductor de audio (abstraccion)
   
   Implementacion real basada en HTMLAudioElement para el proveedor 'nativo'.
   Mantiene la misma API que el stub de la fase 0.
   
   Reglas importantes:
   - Nunca iniciar audio automaticamente.
   - No simular reproduccion cuando no existe audio disponible.
   - Si el proveedor externo no permite controlar desde la app, usar sus
     controles oficiales y documentar sus limitaciones.
   - El estado se conserva al cambiar de seccion (el hook vive en App).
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
  pausar: () => Promise<void>;
  alternar: () => Promise<void>;
  setVolumen: (volumen: number) => void;
  setCancion: (cancion: CancionActiva) => void;
  estado: EstadoReproduccion;
  volumen: number;
  cancion: CancionActiva | null;
  progreso: number; /* 0 a 1, cuando la fuente lo permita */
  duracion: number; /* segundos */
  error: string | null;
  esReproducible: boolean; /* true si la cancion actual tiene fuente valida */
  setOnEnded: (cb: () => void) => void; /* se invoca cuando la cancion termina naturalmente */
}

const URL_VALIDA = (url: string): boolean =>
  Boolean(url && url !== '#' && !url.startsWith('mailto:'));

export function useAudioPlayer(): AudioPlayerAPI {
  const [estado, setEstado] = useState<EstadoReproduccion>('idle');
  const [volumen, setVolumenState] = useState(0.7);
  const [cancion, setCancionState] = useState<CancionActiva | null>(null);
  const [progreso, setProgreso] = useState(0);
  const [duracion, setDuracion] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cancionRef = useRef<CancionActiva | null>(null);
  const onEndedRef = useRef<(() => void) | null>(null);
  const mountedRef = useRef(true);

  /* Inicializar elemento de audio (una sola vez; el volumen se aplica aparte) */
  useEffect(() => {
    mountedRef.current = true;
    const audio = new Audio();
    audio.volume = 0.7;
    audioRef.current = audio;

    const handleTimeUpdate = () => {
      if (!mountedRef.current || !audioRef.current) return;
      const d = audioRef.current.duration;
      setProgreso(d > 0 ? audioRef.current.currentTime / d : 0);
    };

    const handleLoadedMetadata = () => {
      if (!mountedRef.current || !audioRef.current) return;
      setDuracion(audioRef.current.duration);
    };

    const handleEnded = () => {
      if (!mountedRef.current) return;
      setEstado('pausado');
      setProgreso(0);
      onEndedRef.current?.();
    };

    const handleError = () => {
      if (!mountedRef.current) return;
      setError('No se pudo cargar el archivo de audio.');
      setEstado('idle');
    };

    audioRef.current.addEventListener('timeupdate', handleTimeUpdate);
    audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
    audioRef.current.addEventListener('ended', handleEnded);
    audioRef.current.addEventListener('error', handleError);

    return () => {
      mountedRef.current = false;
      audioRef.current?.removeEventListener('timeupdate', handleTimeUpdate);
      audioRef.current?.removeEventListener(
        'loadedmetadata',
        handleLoadedMetadata
      );
      audioRef.current?.removeEventListener('ended', handleEnded);
      audioRef.current?.removeEventListener('error', handleError);
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  /* Aplicar volumen al elemento de audio */
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, volumen));
    }
  }, [volumen]);

  const esReproducible = useCallback(
    (c: CancionActiva) =>
      c.proveedor === 'nativo' && URL_VALIDA(c.url),
    []
  );

  const setCancionHook = useCallback(
    (c: CancionActiva) => {
      cancionRef.current = c;
      setCancionState(c);
      setEstado('idle');
      setProgreso(0);
      setError(null);
      setDuracion(0);

      const audio = audioRef.current;
      if (!audio) return;

      audio.pause();
      audio.src = '';

      if (esReproducible(c)) {
        audio.src = c.url;
        audio.load();
      }
    },
    [esReproducible]
  );

  const reproducir = useCallback(async () => {
    setError(null);
    const target = cancionRef.current ?? cancion;
    if (!target) {
      setError('No hay cancion seleccionada.');
      return;
    }
    if (!esReproducible(target)) {
      setError('Esta cancion no tiene una fuente de audio valida.');
      setEstado('idle');
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    try {
      setEstado('cargando');
      await audio.play();
      setEstado('reproduciendo');
    } catch {
      setError('No se pudo iniciar la reproduccion.');
      setEstado('idle');
    }
  }, [cancion, esReproducible]);

  const pausar = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setEstado('pausado');
  }, []);

  const alternar = useCallback(async () => {
    if (estado === 'reproduciendo') await pausar();
    else await reproducir();
  }, [estado, reproducir, pausar]);

  const setVolumenHook = useCallback((v: number) => {
    setVolumenState(Math.max(0, Math.min(1, v)));
  }, []);

  const setOnEndedHook = useCallback((cb: () => void) => {
    onEndedRef.current = cb;
  }, []);

  return {
    reproducir,
    pausar,
    alternar,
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
