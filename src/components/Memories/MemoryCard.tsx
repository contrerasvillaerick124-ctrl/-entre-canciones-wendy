/* ==========================================================================
   ENTRE CANCIONES, WENDY - Componente MemoryCard

   Tarjeta estilo fotografia Polaroid: marco blanco, area de imagen 4/5,
   espacio inferior para titulo/fecha/anotacion. Rotacion determinista por id
   (-4 a 4 deg) y cinta washi variada en una esquina.
   ========================================================================== */

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import type { RecuerdoPublico } from '../../lib/adapters';

interface MemoryCardProps {
  recuerdo: RecuerdoPublico;
  onClick: () => void;
  indice: number;
  esPlaceholder?: boolean;
}

const WASHI_VARIANTES = ['washi-beige', 'washi-lila', 'washi-rosa'];

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return h;
}

function rotacionPorId(id: string): number {
  return ((Math.abs(hashString(id)) % 9) - 4); /* -4 .. 4 */
}

function washiPorId(id: string): string {
  return WASHI_VARIANTES[Math.abs(hashString(id)) % WASHI_VARIANTES.length];
}

export function MemoryCard({
  recuerdo,
  onClick,
  indice,
  esPlaceholder = false,
}: MemoryCardProps) {
  const reducirMovimiento = useReducedMotion();
  const [imagenLista, setImagenLista] = useState<string | null>(null);
  const [imagenFallida, setImagenFallida] = useState<string | null>(null);
  const urlImagen = recuerdo.imagen;
  const mostrarImagen = !esPlaceholder && Boolean(urlImagen) && imagenFallida !== urlImagen;
  const rotacion = rotacionPorId(recuerdo.id);
  const washi = washiPorId(recuerdo.id);

  return (
    <article
      className={`memory-card ${esPlaceholder ? 'placeholder' : ''}`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Ver fotografia: ${recuerdo.titulo}`}
      aria-haspopup="dialog"
    >
      <div className={`memory-washi ${washi}`} aria-hidden="true" />
      <motion.div
        initial={reducirMovimiento ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reducirMovimiento ? 0.01 : 0.6, delay: reducirMovimiento ? 0 : indice * 0.08 }}
        className="memory-card-inner"
        style={{ transform: `rotate(${rotacion}deg)` }}
      >
        {/* Marco Polaroid - area de imagen 4/5 */}
        <div className="memory-frame">
          {!mostrarImagen ? (
            <div className="memory-placeholder" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="placeholder-svg">
                <rect x="10" y="10" width="80" height="80" rx="4" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 4" />
                <circle cx="50" cy="40" r="8" fill="currentColor" opacity="0.3" />
                <path d="M30 75 Q50 60 70 75" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
              </svg>
              {!esPlaceholder && <span className="memory-image-unavailable">Imagen no disponible</span>}
            </div>
          ) : (
            <>
              {imagenLista !== urlImagen && <div className="memory-image-loading" role="status" aria-label="Cargando fotografía" />}
              <motion.img
                src={urlImagen}
                alt={recuerdo.alternativa ?? recuerdo.titulo ?? ''}
                className={`memory-image ${imagenLista === urlImagen ? 'cargada' : ''}`}
                loading="lazy"
                decoding="async"
                layoutId={reducirMovimiento ? undefined : `memory-image-${recuerdo.id}`}
                onLoad={() => setImagenLista(urlImagen)}
                onError={() => setImagenFallida(urlImagen)}
              />
            </>
          )}
        </div>

        {/* Area inferior estilo Polaroid */}
        <div className="memory-caption">
          <h3 className="memory-title">{recuerdo.titulo}</h3>
          {recuerdo.fecha && (
            <time className="memory-date" dateTime={recuerdo.fecha}>
              {new Date(recuerdo.fecha).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
          )}
          {recuerdo.anotacion && (
            <p className="memory-anotacion">{recuerdo.anotacion}</p>
          )}
        </div>

        {/* Detalle sutil: clip de papel */}
        <div className="memory-clip" aria-hidden="true" />
      </motion.div>
    </article>
  );
}
