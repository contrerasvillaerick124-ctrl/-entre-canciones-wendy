/* ==========================================================================
   ENTRE CANCIONES, WENDY - App (shell principal)
   
   Capa superior de la aplicacion. Gestiona:
   - Seccion activa (inicio / musica / cartas / recuerdos / carta-final).
   - Estado de la portada (entrada / interior).
   - Transicion de entrada desde la portada nocturna al interior claro.
   - Navegacion principal persistente.
   - Reproductor persistente (comparte estado entre secciones).
   - Rutas de administración (/admin/*) con React Router.
   
   El reproductor NO se desmonta al cambiar de seccion.
   ========================================================================== */

import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Routes, Route, Navigate, useLocation, useSearchParams, useNavigate } from 'react-router-dom';

import { Nav } from './components/Navigation/Nav';
import { EntranceTransition } from './components/Transition/EntranceTransition';
import { MusicPlayerBar } from './components/MusicPlayer/MusicPlayerBar';
import { WI_STORAGE_KEY } from './welcome-intro/welcomeConfig';
import { WelcomeIntro } from './welcome-intro/WelcomeIntro';
import { Welcome } from './sections/Welcome/Welcome';
import { AdminErrorBoundary } from './components/AdminErrorBoundary';
import { APP } from './data/settings';
import { useCanciones } from './hooks/useCanciones';
import { elegirCancionBienvenida, useAudioPlayer, type CancionActiva } from './hooks/useAudioPlayer';
const Music = lazy(() => import('./sections/Music/Music').then((m) => ({ default: m.Music })));
const Letters = lazy(() => import('./sections/Letters/Letters').then((m) => ({ default: m.Letters })));
const Memories = lazy(() => import('./sections/Memories/Memories').then((m) => ({ default: m.Memories })));
const FinalLetter = lazy(() => import('./sections/FinalLetter/FinalLetter').then((m) => ({ default: m.FinalLetter })));

const AdminLayout = lazy(() => import('./pages/admin/AdminLayout').then((m) => ({ default: m.AdminLayout })));
const Dashboard = lazy(() => import('./pages/admin/Dashboard').then((m) => ({ default: m.Dashboard })));
const Canciones = lazy(() => import('./pages/admin/Canciones').then((m) => ({ default: m.Canciones })));
const Cartas = lazy(() => import('./pages/admin/Cartas').then((m) => ({ default: m.Cartas })));
const Albumes = lazy(() => import('./pages/admin/Albumes').then((m) => ({ default: m.Albumes })));
const Recuerdos = lazy(() => import('./pages/admin/Recuerdos').then((m) => ({ default: m.Recuerdos })));
const SubirAlbum = lazy(() => import('./pages/admin/SubirAlbum').then((m) => ({ default: m.SubirAlbum })));
const CartaFinal = lazy(() => import('./pages/admin/CartaFinal').then((m) => ({ default: m.CartaFinal })));
const Importar = lazy(() => import('./pages/admin/Importar').then((m) => ({ default: m.Importar })));

/* Cache local de canciones para arrancar el audio en cuanto carga la pagina,
   sin esperar a la consulta de Supabase. Se revalida con los datos frescos. */
const CANCIONES_CACHE_KEY = 'welcome:canciones-cache-v1';

interface CancionCache {
  id: string;
  titulo: string;
  artista: string;
  audio_url: string | null;
  portada_url: string | null;
  favorita: boolean;
  publicado: boolean;
}

function leerCancionesCache(): CancionCache[] {
  try {
    const raw = window.localStorage.getItem(CANCIONES_CACHE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CancionCache[]) : [];
  } catch {
    return [];
  }
}

function guardarCancionesCache(canciones: CancionCache[]): void {
  try {
    window.localStorage.setItem(CANCIONES_CACHE_KEY, JSON.stringify(canciones));
  } catch {
    /* localStorage no disponible */
  }
}

import './styles/variables.css';
import './styles/animations.css';
import './styles/global.css';

export type SeccionId =
  | 'inicio'
  | 'musica'
  | 'cartas'
  | 'recuerdos'
  | 'carta-final';

export default function App() {
  const location = useLocation();
  const esRutaAdmin = location.pathname.startsWith('/admin');

  const [seccion, setSeccion] = useState<SeccionId>('inicio');
  const [enPortada, setEnPortada] = useState(true);
  const [transicionVisible, setTransicionVisible] = useState(false);
  const [cartaAAbriDesdeMusica, setCartaAAbriDesdeMusica] = useState<string | null>(null);
  const [introNonce, setIntroNonce] = useState(0);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const reproducirBienvenida = useCallback(() => {
    try { window.localStorage.removeItem(WI_STORAGE_KEY); } catch { /* noop */ }
    try { window.sessionStorage.removeItem(WI_STORAGE_KEY); } catch { /* noop */ }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('intro', '1');
      window.history.replaceState({}, '', url.toString());
    } catch { /* noop */ }
    setIntroNonce((n) => n + 1);
  }, []);

  /* Reproductor persistente: el estado vive aqui y se comparte entre secciones. */
  const player = useAudioPlayer();

  /* Precarga secciones en idle para que cambiar de pestaña sea instantáneo. */
  useEffect(() => {
    const precargar = () => {
      void import('./sections/Music/Music');
      void import('./sections/Letters/Letters');
      void import('./sections/Memories/Memories');
      void import('./sections/FinalLetter/FinalLetter');
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(precargar, { timeout: 2000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(precargar, 1200);
    return () => window.clearTimeout(t);
  }, []);
  const {
    cancion: cancionActual,
    estado,
    reproducir,
    reproducirCancion,
    precargar,
    buscar,
    saltar,
    setOnEnded,
  } = player;
  const { data: cancionesDb } = useCanciones({ incluirNoPublicados: true });
  const seleccionInicialRef = useRef(false);
  const pendienteEntrarRef = useRef(false);
  const enPortadaInicial = enPortada && location.pathname === '/' && !esRutaAdmin;

  const cambiarSeccion = useCallback((id: SeccionId) => {
    setSeccion(id);
    setEnPortada(false);
  }, []);

  const cambiarSeccionDesdeNav = useCallback((id: SeccionId) => {
    if (location.pathname === '/cartas') navigate('/', { replace: true });
    if (id === 'inicio') {
      setSeccion('inicio');
      setEnPortada(true);
      return;
    }
    cambiarSeccion(id);
  }, [cambiarSeccion, location.pathname, navigate]);

  const cancionesReproducibles = useMemo(
    () => cancionesDb.filter((c) => c.publicado && Boolean(c.audio_url)),
    [cancionesDb]
  );

  /* Misma función base que usa Entrar para iniciar la canción al azar.
     Se reutiliza desde la intro (gesto de usuario, síncrono). */
  const iniciarCancionAleatoria = useCallback(() => {
    if (cancionActual) {
      void reproducir();
    } else if (cancionesReproducibles.length > 0) {
      const elegida = elegirCancionBienvenida(cancionesReproducibles);
      if (elegida) reproducirCancion(elegida);
    } else {
      pendienteEntrarRef.current = true;
      void reproducir();
    }
  }, [cancionesReproducibles, cancionActual, reproducir, reproducirCancion]);

  /* Misma funcion para el boton grande de Welcome y el boton Entrar del menu.
     reproducir() se llama de forma sincrona dentro del clic. */
  const entrar = useCallback(() => {
    iniciarCancionAleatoria();
    setEnPortada(false);
    setSeccion('musica');
    setTransicionVisible(true);
  }, [iniciarCancionAleatoria]);

  const completarTransicion = useCallback(() => {
    setTransicionVisible(false);
  }, []);

  /* Elegir cancion en la lista asigna fuente y llama play() en el mismo clic. */
  const manejarSeleccionarCancion = useCallback(
    (cancion: CancionActiva) => {
      reproducirCancion(cancion);
    },
    [reproducirCancion]
  );

  const cambiarCancionRelativa = useCallback(
    (delta: number) => {
      if (cancionesReproducibles.length === 0) return;
      const indice = cancionActual
        ? cancionesReproducibles.findIndex((c) => c.id === cancionActual.id)
        : -1;
      const siguiente =
        indice === -1
          ? cancionesReproducibles[delta > 0 ? 0 : cancionesReproducibles.length - 1]
          : cancionesReproducibles[
              (indice + delta + cancionesReproducibles.length) %
              cancionesReproducibles.length
            ];
      const activa: CancionActiva = {
        id: siguiente.id,
        titulo: siguiente.titulo,
        artista: siguiente.artista,
        portada: siguiente.portada_url ?? undefined,
        url: siguiente.audio_url ?? '',
        proveedor: 'nativo',
      };
      reproducirCancion(activa);
    },
    [cancionesReproducibles, cancionActual, reproducirCancion]
  );

  /* Auto-siguiente global: al terminar una cancion pasa a la siguiente
     aunque el usuario no este en la seccion de Musica. */
  useEffect(() => {
    setOnEnded(() => {
      if (cancionesReproducibles.length <= 1) return;
      cambiarCancionRelativa(1);
    });
  }, [setOnEnded, cancionesReproducibles.length, cambiarCancionRelativa]);

  /* Precarga la siguiente cancion solo cuando la actual ya esta sonando,
     para no competir por el ancho de banda en el arranque. */
  useEffect(() => {
    if (estado !== 'reproduciendo') return;
    if (cancionesReproducibles.length === 0) {
      precargar(null);
      return;
    }
    const indice = cancionActual
      ? cancionesReproducibles.findIndex((c) => c.id === cancionActual.id)
      : -1;
    const siguiente = indice >= 0
      ? cancionesReproducibles[(indice + 1) % cancionesReproducibles.length]
      : cancionesReproducibles[0];
    precargar({
      id: siguiente.id,
      titulo: siguiente.titulo,
      artista: siguiente.artista,
      portada: siguiente.portada_url ?? undefined,
      url: siguiente.audio_url ?? '',
      proveedor: 'nativo',
    });
  }, [cancionesReproducibles, cancionActual, precargar, estado]);

  /* Arranque rapido: si hay canciones en cache local, elige y empieza a cargar
     la cancion en cuanto monta la app, antes de que responda Supabase. */
  useEffect(() => {
    if (!enPortadaInicial || seleccionInicialRef.current || cancionActual) return;
    const cacheadas = leerCancionesCache();
    if (cacheadas.length === 0) return;
    const elegida = elegirCancionBienvenida(cacheadas);
    if (!elegida) return;
    seleccionInicialRef.current = true;
    reproducirCancion(elegida);
  }, [enPortadaInicial, cancionActual, reproducirCancion]);

  /* Con datos frescos: guarda cache y elige cancion si aun no hay una valida. */
  useEffect(() => {
    if ((!enPortadaInicial && !pendienteEntrarRef.current) || cancionesReproducibles.length === 0) return;
    guardarCancionesCache(
      cancionesReproducibles.map((c) => ({
        id: c.id,
        titulo: c.titulo,
        artista: c.artista,
        audio_url: c.audio_url,
        portada_url: c.portada_url,
        favorita: c.favorita,
        publicado: c.publicado,
      }))
    );
    const actualValida =
      !!cancionActual &&
      cancionesReproducibles.some(
        (c) => c.id === cancionActual.id && c.audio_url === cancionActual.url
      );
    if (actualValida) return;
    const elegida = elegirCancionBienvenida(cancionesReproducibles);
    if (!elegida) return;
    seleccionInicialRef.current = true;
    reproducirCancion(elegida);
  }, [enPortadaInicial, cancionesReproducibles, cancionActual, reproducirCancion]);

  /* Navegación desde Música hacia Cartas: abrir carta específica */
  const manejarAbrirCartaDesdeMusica = useCallback((cartaId: string) => {
    setCartaAAbriDesdeMusica(cartaId);
    cambiarSeccion('cartas');
  }, [cambiarSeccion]);

  /* Navegación desde Cartas hacia Música: seleccionar canción y opcionalmente navegar */
  const manejarEscucharCancionDesdeCarta = useCallback(
    (songId: string) => {
      const cancion = cancionesDb?.find((c) => c.id === songId);
      if (cancion) {
        const activa: CancionActiva = {
          id: cancion.id,
          titulo: cancion.titulo,
          artista: cancion.artista,
          portada: cancion.portada_url ?? undefined,
          url: cancion.audio_url ?? '',
          proveedor: 'nativo',
        };
        player.setCancion(activa);
        /* Opcional: navegar a música para ver el tocadiscos */
        cambiarSeccion('musica');
      }
    },
    [cancionesDb, player, cambiarSeccion]
  );

  /* Escuchar evento de vuelta al inicio desde la carta final */
  useEffect(() => {
    const manejarVolverInicio = () => {
      cambiarSeccion('inicio');
    };
    window.addEventListener('final-letter-volver-inicio', manejarVolverInicio);
    return () => window.removeEventListener('final-letter-volver-inicio', manejarVolverInicio);
  }, [cambiarSeccion]);

  /* Leer query param ?carta=UUID al montar y limpiar la URL */
  useEffect(() => {
    const cartaId = searchParams.get('carta');
    if (cartaId) {
      setCartaAAbriDesdeMusica(cartaId);
      navigate(window.location.pathname, { replace: true });
    }
  }, [searchParams, navigate]);

  /* Rutas de administración */
  if (esRutaAdmin) {
    return (
      <AdminErrorBoundary>
        <Suspense fallback={<div style={{ minHeight: '100dvh' }} />}>
          <Routes>
            <Route path="/admin/login" element={<Navigate to="/admin" replace />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="canciones" element={<Canciones />} />
              <Route path="importar" element={<Importar />} />
              <Route path="cartas" element={<Cartas />} />
              <Route path="albumes" element={<Albumes />} />
              <Route path="subir-album" element={<SubirAlbum />} />
              <Route path="recuerdos" element={<Recuerdos />} />
              <Route path="carta-final" element={<CartaFinal />} />
            </Route>
          </Routes>
        </Suspense>
      </AdminErrorBoundary>
    );
  }

  /* Rutas públicas (sistema existente basado en estado) */
  return (
    <div className="app" lang={APP.lang}>
      <WelcomeIntro
        key={introNonce}
        onStartAudio={iniciarCancionAleatoria}
        preloadImages={[
          cancionActual?.portada ?? cancionesReproducibles[0]?.portada_url ?? '',
          cancionesReproducibles[1]?.portada_url ?? '',
        ].filter(Boolean)}
      />

      <EntranceTransition
        visible={transicionVisible}
        onComplete={completarTransicion}
      />

      {/* Navegacion persistente (visible tambien en portada) */}
      <Nav
        seccionActiva={location.pathname === '/cartas' ? 'cartas' : seccion}
        enPortada={location.pathname === '/cartas' ? false : enPortada}
        onCambiarSeccion={cambiarSeccionDesdeNav}
        onEntrar={entrar}
      />

      <main className="app-main">
        {/* Portada nocturna */}
        {location.pathname !== '/cartas' && enPortada && (
          <Welcome onEntrar={entrar} player={player} />
        )}

        <Suspense fallback={<div style={{ minHeight: '40vh' }} aria-hidden="true" />}>
          {/* Seccion: Mi musica */}
        {location.pathname !== '/cartas' && !enPortada && seccion === 'musica' && (
          <Music
            cancion={player.cancion}
            estado={player.estado}
            esReproducible={player.esReproducible}
            onToggle={player.alternar}
            onSetCancion={manejarSeleccionarCancion}
            onAbrirCarta={manejarAbrirCartaDesdeMusica}
          />
        )}

        {/* Sección: Mis cartas */}
        {(location.pathname === '/cartas' || (!enPortada && seccion === 'cartas')) && (
          <Letters
            cartaInicialId={cartaAAbriDesdeMusica}
            onCartaAbierta={() => setCartaAAbriDesdeMusica(null)}
            onEscucharCancion={manejarEscucharCancionDesdeCarta}
          />
        )}

        {/* Sección: Nuestros recuerdos */}
        {location.pathname !== '/cartas' && !enPortada && seccion === 'recuerdos' && (
          <Memories />
        )}

        {/* Sección: Para ti (Carta final) */}
        {location.pathname !== '/cartas' && !enPortada && seccion === 'carta-final' && (
          <FinalLetter />
          )}
        </Suspense>

        {/* Lugar reservado para las secciones interiores (fases 7+) */}
        {!enPortada && seccion !== 'inicio' && seccion !== 'musica' && seccion !== 'cartas' && seccion !== 'recuerdos' && seccion !== 'carta-final' && (
          <section className="seccion-interior" aria-label={seccion}>
            <div className="seccion-contenido">
              <h2 className="seccion-titulo">{seccion}</h2>
              <p className="seccion-aviso">
                Seccion en desarrollo: {seccion}. Proxima fase de implementacion.
              </p>
              <button
                type="button"
                className="seccion-volver"
                onClick={() => cambiarSeccion('inicio')}
              >
                Volver al inicio
              </button>
            </div>
          </section>
        )}
      </main>

      {!enPortada && (
        <button type="button" className="wi-replay-link" onClick={reproducirBienvenida}>
          Ver bienvenida de nuevo
        </button>
      )}

      {/* Reproductor persistente compacto (parte inferior) */}
      <MusicPlayerBar
        cancion={player.cancion}
        estado={player.estado}
        esReproducible={player.esReproducible}
        progreso={player.progreso}
        duracion={player.duracion}
        volumen={player.volumen}
        onToggle={player.alternar}
        onSetVolumen={player.setVolumen}
        onAnterior={() => cambiarCancionRelativa(-1)}
        onSiguiente={() => cambiarCancionRelativa(1)}
        onBuscar={buscar}
        onRetroceder={() => saltar(-10)}
        onAdelantar={() => saltar(10)}
      />
    </div>
  );
}
