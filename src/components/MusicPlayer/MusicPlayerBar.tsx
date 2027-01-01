/* ==========================================================================
   ENTRE CANCIONES, WENDY - Barra compacta persistente
   
   Comparte el mismo estado que el VinylPlayer principal. No es un
   reproductor independiente.
   ========================================================================== */

import { Play, Pause, SkipBack, SkipForward, RotateCcw, RotateCw } from 'lucide-react';

import type { CancionActiva, EstadoReproduccion } from '../../hooks/useAudioPlayer';

interface MusicPlayerBarProps {
  cancion: CancionActiva | null;
  estado: EstadoReproduccion;
  esReproducible: boolean;
  progreso: number;
  duracion: number;
  volumen: number;
  onToggle: () => void;
  onSetVolumen: (v: number) => void;
  onAnterior: () => void;
  onSiguiente: () => void;
  onBuscar: (segundos: number) => void;
  onRetroceder: () => void;
  onAdelantar: () => void;
}

export function MusicPlayerBar({
  cancion,
  estado,
  esReproducible,
  progreso,
  duracion,
  volumen,
  onToggle,
  onSetVolumen,
  onAnterior,
  onSiguiente,
  onBuscar,
  onRetroceder,
  onAdelantar,
}: MusicPlayerBarProps) {
  const girando = estado === 'reproduciendo';
  const cargando = estado === 'cargando';

  return (
    <div className="player-bar">
      <div className="player-bar-contenido">
        {/* Portada */}
        {cancion?.portada && esReproducible ? (
          <img
            src={cancion.portada}
            alt={`Portada de ${cancion.titulo}`}
            className="player-bar-portada"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <div className="player-bar-portada-placeholder" />
        )}

        {/* Informacion */}
        <div className="player-bar-info">
          {cancion ? (
            <>
              <div className="player-bar-titulo">{cancion.titulo}</div>
              <div className="player-bar-artista" aria-live="polite">
                {cargando ? 'Cargando…' : cancion.artista}
              </div>
            </>
          ) : (
            <div className="player-bar-vacio">Sin cancion seleccionada</div>
          )}
        </div>

        {/* Controles */}
        <div className="player-bar-controles">
          <button
            type="button"
            aria-label="Anterior"
            className="player-btn"
            onClick={onAnterior}
          >
            <SkipBack size={16} />
          </button>
          <button
            type="button"
            aria-label="Retroceder 10 segundos"
            title="Retroceder 10 segundos"
            className="player-btn"
            disabled={!esReproducible}
            onClick={onRetroceder}
          >
            <RotateCcw size={14} />
          </button>
          <button
            type="button"
            aria-label={cargando ? 'Cargando cancion' : girando ? 'Pausar' : 'Reproducir'}
            className={`player-btn player-btn-toggle ${girando ? 'activo' : ''}`}
            disabled={!esReproducible}
            onClick={onToggle}
          >
            {girando ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            type="button"
            aria-label="Adelantar 10 segundos"
            title="Adelantar 10 segundos"
            className="player-btn"
            disabled={!esReproducible}
            onClick={onAdelantar}
          >
            <RotateCw size={14} />
          </button>
          <button
            type="button"
            aria-label="Siguiente"
            className="player-btn"
            onClick={onSiguiente}
          >
            <SkipForward size={16} />
          </button>
        </div>

        {/* Volumen */}
        <div className="player-bar-volumen">
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volumen}
            onChange={(e) => onSetVolumen(parseFloat(e.target.value))}
            aria-label="Volumen"
            className="volumen-slider"
          />
        </div>
      </div>

      {/* Barra de progreso (solo cuando hay duracion conocida) */}
      {duracion > 0 && (
        <div
          className="player-bar-progreso"
          style={{ position: 'relative', overflow: 'visible', cursor: 'pointer' }}
        >
          <div
            className="progreso-pista"
            style={{ width: `${Math.min(progreso * 100, 100)}%` }}
          />
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={Math.min(100, Math.max(0, progreso * 100))}
            onChange={(e) => onBuscar((parseFloat(e.target.value) / 100) * duracion)}
            aria-label="Tiempo de la cancion"
            title="Arrastra para adelantar o regresar"
            disabled={!esReproducible}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: '-8px',
              bottom: '-8px',
              width: '100%',
              height: '20px',
              margin: 0,
              opacity: 0,
              cursor: 'pointer',
            }}
          />
        </div>
      )}
    </div>
  );
}
