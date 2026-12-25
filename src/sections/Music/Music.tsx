import { useEffect, useRef } from 'react';
import { Mail } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

import { useCanciones } from '../../hooks/useCanciones';
import { toCancionPublica, toCancionActiva, type CancionPublica } from '../../lib/adapters';
import { VinylPlayer } from '../../components/MusicPlayer/VinylPlayer';
import { PublicState } from '../../components/public/PublicState';
import type { CancionActiva, EstadoReproduccion } from '../../hooks/useAudioPlayer';

interface MusicProps {
  cancion: CancionActiva | null;
  estado: EstadoReproduccion;
  esReproducible: boolean;
  onToggle: () => void;
  onSetCancion: (c: CancionActiva) => void;
  onSetOnEnded?: (cb: () => void) => void;
  onAbrirCarta: (cartaId: string) => void;
}

export function Music({
  cancion,
  estado,
  esReproducible,
  onToggle,
  onSetCancion,
  onSetOnEnded,
  onAbrirCarta,
}: MusicProps) {
  const [searchParams] = useSearchParams();
  const { data: canciones, loading, error, refetch } = useCanciones();
  const lista = (canciones ?? []).map(toCancionPublica);
  const reproduccionPendienteIdRef = useRef<string | null>(null);

  const cancionActivaId = cancion?.id ?? null;
  const estaReproduciendo = estado === 'reproduciendo';
  const cancionRef = useRef<CancionActiva | null>(cancion ?? null);

  useEffect(() => {
    cancionRef.current = cancion ?? null;
  }, [cancion]);

  useEffect(() => {
    const pendienteId = reproduccionPendienteIdRef.current;
    if (!pendienteId || cancion?.id !== pendienteId) return;
    if (estado !== 'idle' && estado !== 'pausado') return;
    reproduccionPendienteIdRef.current = null;
    void onToggle();
  }, [cancion?.id, estado, onToggle]);

  useEffect(() => {
    const id = searchParams.get('cancion');
    if (id && id !== cancionActivaId) {
      const c = lista.find((x) => x.id === id);
      if (c) onSetCancion(toCancionActiva(c));
    }
  }, [searchParams, cancionActivaId, lista, onSetCancion]);

  /* Auto-siguiente al terminar la canción (cíclico, sin bucle si solo hay una). */
  useEffect(() => {
    if (!onSetOnEnded) return;
    const handler = () => {
      const c = cancionRef.current;
      if (!c) return;
      const rep = lista.filter((x) => Boolean(x.publicado) && Boolean(x.audio_url));
      if (rep.length <= 1) return;
      const i = rep.findIndex((x) => x.id === c.id);
      const siguiente = rep[(i + 1) % rep.length];
      onSetCancion(toCancionActiva(siguiente));
      reproduccionPendienteIdRef.current = siguiente.id;
    };
    onSetOnEnded(handler);
  }, [onSetCancion, onToggle, onSetOnEnded, lista]);

  const cancionData = cancion ? lista.find((x) => x.id === cancion.id) : null;
  const cartaRelacionada = cancionData?.carta_id
    ? { id: cancionData.carta_id, titulo: cancionData.carta_titulo ?? '' }
    : null;
  const enlaceExterno = cancionData?.enlace_spotify ?? cancionData?.enlace_youtube ?? null;

  const inicial = (t: string) => t.trim().charAt(0).toUpperCase();

  const seleccionarCancion = (c: typeof lista[0]) => {
    if (cancionActivaId === c.id && estado === 'reproduciendo') return;
    onSetCancion(toCancionActiva(c));
    reproduccionPendienteIdRef.current = c.id;
  };

  /* Agrupado por artista, manteniendo el orden de primera aparición. */
  const grupos = new Map<string, CancionPublica[]>();
  for (const c of lista) {
    const clave = c.artista?.trim() || 'Sin artista';
    const grupo = grupos.get(clave) ?? [];
    grupo.push(c);
    grupos.set(clave, grupo);
  }

  return (
    <section className="seccion-musica" aria-label="Mi musica">
      <div className="contenedor">
        <header className="musica-header">
          <h1 className="musica-titulo">Mi musica</h1>
          <p className="musica-subtitulo">Tocadiscos y coleccion de canciones para Wendy.</p>
        </header>

        <PublicState loading={loading} error={error} empty={lista.length === 0} onRetry={refetch}>
          <div className="musica-contenido">
            <div className="musica-vinilo">
              <VinylPlayer
                cancion={cancion}
                estado={estado}
                esReproducible={esReproducible}
                onToggle={onToggle}
                tamano="grande"
                enlaceExterno={enlaceExterno ?? undefined}
              />
              {cartaRelacionada && (
                <button
                  type="button"
                  className="btn-ir-a-carta"
                  onClick={() => onAbrirCarta(cartaRelacionada.id)}
                >
                  Esta canción tiene algo que contarte. <span>Leer su carta</span> &rarr;
                </button>
              )}
            </div>

            <div className="musica-coleccion">
              <h2 className="coleccion-titulo">Coleccion</h2>
              {Array.from(grupos.entries()).map(([artista, cancionesDelArtista]) => (
                <section key={artista} className="grupo-artista">
                  <h3 className="grupo-artista__titulo">{artista}</h3>
                  <ul className="coleccion-lista">
                    {cancionesDelArtista.map((c) => {
                      const estaSeleccionada = cancionActivaId === c.id;
                      const estaSonando = estaSeleccionada && estaReproduciendo;
                      const cartaDeEstaCancion = c.carta_id ? { id: c.carta_id, titulo: c.carta_titulo ?? '' } : null;
                      const enlaceItem = c.enlace_spotify ?? c.enlace_youtube ?? null;

                      return (
                        <li
                          key={c.id}
                          className={`cancion-item${estaSeleccionada ? ' activa' : ''}`}
                          role="button"
                          tabIndex={0}
                          aria-pressed={estaSeleccionada}
                          aria-label={`Seleccionar ${c.titulo} de ${c.artista}`}
                          onClick={() => seleccionarCancion(c)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              seleccionarCancion(c);
                            }
                          }}
                        >
                          <div className="cancion-portada">
                            {c.portada ? (
                              <img src={c.portada} alt={`Portada de ${c.titulo}`} className="portada-img" />
                            ) : (
                              <div className="portada-placeholder" aria-hidden="true">
                                {inicial(c.titulo)}
                              </div>
                            )}
                          </div>
                          <div className="cancion-info">
                            <div className="cancion-titulo">{c.titulo}</div>
                            <div className="cancion-artista">{c.artista}</div>
                            {c.dedicatoria && <div className="cancion-dedicatoria">{c.dedicatoria}</div>}
                          </div>
                          <div className="cancion-estado">
                            {!c.audio_url ? (
                              <span className="estado-demo">Sin audio local</span>
                            ) : estaSeleccionada ? (
                              <span className={`estado-reproduciendo ${estaSonando ? 'sonando' : ''}`}>
                                {!esReproducible ? 'Sin audio' : estaSonando ? 'Reproduciendo' : 'Seleccionada'}
                              </span>
                            ) : (
                              <span className="estado-disponible">Disponible</span>
                            )}
                          </div>
                          <div className="cancion-acciones">
                            {cartaDeEstaCancion && (
                              <button
                                type="button"
                                className="btn-carta-relacionada"
                                aria-label={`Abrir carta: ${cartaDeEstaCancion.titulo}`}
                                title={`Abrir carta: ${cartaDeEstaCancion.titulo}`}
                                onClick={(ev) => {
                                  ev.stopPropagation();
                                  onAbrirCarta(cartaDeEstaCancion.id);
                                }}
                              >
                                <Mail size={14} />
                              </button>
                            )}
                            {enlaceItem && (
                              <button
                                type="button"
                                className="btn-escuchar-item"
                                onClick={(ev) => {
                                  ev.stopPropagation();
                                  window.open(enlaceItem, '_blank', 'noopener,noreferrer');
                                }}
                                aria-label={`Escuchar ${c.titulo} en ${c.enlace_spotify ? 'Spotify' : 'YouTube'}`}
                              >
                                {c.enlace_spotify ? 'Spotify' : 'YouTube'}
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </PublicState>
      </div>
    </section>
  );
}
