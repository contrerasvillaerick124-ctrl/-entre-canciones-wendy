/* ==========================================================================
   ENTRE CANCIONES, WENDY - Barra compacta persistente
   
   Comparte el mismo estado que el VinylPlayer principal. No es un
   reproductor independiente.
   ========================================================================== */

import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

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
}: MusicPlayerBarProps) {
  const girando = estado === 'reproduciendo';

  return (
    <div className="player-bar">
      <div className="player-bar-contenido">
        {/* Portada */}
        {cancion?.portada && esReproducible ? (
          <img
            src={cancion.portada}
            alt={`Portada de ${cancion.titulo}`}
            className="player-bar-portada"
          />
        ) : (
          <div className="player-bar-portada-placeholder" />
        )}

        {/* Informacion */}
        <div className="player-bar-info">
          {cancion ? (
            <>
              <div className="player-bar-titulo">{cancion.titulo}</div>
              <div className="player-bar-artista">{cancion.artista}</div>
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
            aria-label={girando ? 'Pausar' : 'Reproducir'}
            className={`player-btn player-btn-toggle ${girando ? 'activo' : ''}`}
            disabled={!esReproducible}
            onClick={onToggle}
          >
            {girando ? <Pause size={18} /> : <Play size={18} />}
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
        <div className="player-bar-progreso">
          <div
            className="progreso-pista"
            style={{ width: `${Math.min(progreso * 100, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}
