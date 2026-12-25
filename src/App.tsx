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

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Routes, Route, Navigate, useLocation, useSearchParams, useNavigate } from 'react-router-dom';

import { Nav } from './components/Navigation/Nav';
import { EntranceTransition } from './components/Transition/EntranceTransition';
import { MusicPlayerBar } from './components/MusicPlayer/MusicPlayerBar';
import { Welcome } from './sections/Welcome/Welcome';
import { Music } from './sections/Music/Music';
import { Letters } from './sections/Letters/Letters';
import { Memories } from './sections/Memories/Memories';
import { FinalLetter } from './sections/FinalLetter/FinalLetter';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminErrorBoundary } from './components/AdminErrorBoundary';
import { Dashboard } from './pages/admin/Dashboard';
import { Canciones } from './pages/admin/Canciones';
import { Cartas } from './pages/admin/Cartas';
import { Recuerdos } from './pages/admin/Recuerdos';
import { CartaFinal } from './pages/admin/CartaFinal';
import { Importar } from './pages/admin/Importar';
import { ImportarPoemas } from './pages/admin/ImportarPoemas';
import { APP } from './data/settings';
import { useCanciones } from './hooks/useCanciones';
import { useAudioPlayer, type CancionActiva } from './hooks/useAudioPlayer';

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
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  /* Reproductor persistente: el estado vive aqui y se comparte entre secciones. */
  const player = useAudioPlayer();
  const { data: cancionesDb } = useCanciones({ incluirNoPublicados: true });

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

  const entrar = useCallback(() => {
    setEnPortada(false);
    setSeccion('musica');
    setTransicionVisible(true);
  }, []);

  const completarTransicion = useCallback(() => {
    setTransicionVisible(false);
  }, []);

  const manejarSeleccionarCancion = useCallback(
    (cancion: {
      id: string;
      titulo: string;
      artista: string;
      portada?: string;
      url: string;
      proveedor: 'nativo' | 'spotify' | 'youtube';
    }) => {
      player.setCancion(cancion);
    },
    [player]
  );

  const cancionesReproducibles = useMemo(
    () => cancionesDb.filter((c) => c.publicado && Boolean(c.audio_url)),
    [cancionesDb]
  );

  const cambiarCancionRelativa = useCallback(
    (delta: number) => {
      if (cancionesReproducibles.length === 0) return;
      const actual = player.cancion;
      const indice = actual
        ? cancionesReproducibles.findIndex((c) => c.id === actual.id)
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
      player.setCancion(activa);
      void player.reproducir();
    },
    [cancionesReproducibles, player]
  );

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
        <Routes>
          <Route path="/admin/login" element={<Navigate to="/admin" replace />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="canciones" element={<Canciones />} />
            <Route path="importar" element={<Importar />} />
            <Route path="importar-poemas" element={<ImportarPoemas />} />
            <Route path="cartas" element={<Cartas />} />
            <Route path="recuerdos" element={<Recuerdos />} />
            <Route path="carta-final" element={<CartaFinal />} />
          </Route>
        </Routes>
      </AdminErrorBoundary>
    );
  }

  /* Rutas públicas (sistema existente basado en estado) */
  return (
    <div className="app" lang={APP.lang}>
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

        {/* Seccion: Mi musica */}
        {location.pathname !== '/cartas' && !enPortada && seccion === 'musica' && (
          <Music
            cancion={player.cancion}
            estado={player.estado}
            esReproducible={player.esReproducible}
            onToggle={player.alternar}
            onSetCancion={manejarSeleccionarCancion}
            onSetOnEnded={player.setOnEnded}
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
      />
    </div>
  );
}
