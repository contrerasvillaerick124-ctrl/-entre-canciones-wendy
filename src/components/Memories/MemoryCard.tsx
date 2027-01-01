/* ==========================================================================
   ENTRE CANCIONES, WENDY - MemoryCard

   Polaroid colgada del tendedero con pinza de madera. Rotación y balanceo
   deterministas por id, entrada escalonada al montar y shared layout con el
   visor a través de layoutId.
   ========================================================================== */

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import type { RecuerdoPublico } from '../../lib/adapters';
import { PhotoPin } from './PhotoPin';

interface MemoryCardProps {
  recuerdo: RecuerdoPublico;
  onClick: () => void;
  indice: number;
  esPlaceholder?: boolean;
}

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function formatearFecha(fecha: string | null): string | null {
  if (!fecha) return null;
  const parsed = new Date(fecha);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(parsed);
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
  const hash = hashString(recuerdo.id);
  const rotacion = (hash % 81) / 10 - 4; /* -4.0 .. 4.0 */
  const duracionBalanceo = 5 + (hash % 21) / 10; /* 5 .. 7 s */
  const retrasoBalanceo = -((hash % 60) / 10);
  const fecha = formatearFecha(recuerdo.fecha);
  const nota = recuerdo.titulo?.trim() || '';

  const estilo: Record<string, string | number> = {
    '--mem-rot': `${rotacion}deg`,
    '--mem-balanceo-dur': `${duracionBalanceo}s`,
    '--mem-balanceo-retraso': `${retrasoBalanceo}s`,
    '--mem-entrada-retraso': `${reducirMovimiento ? 0 : indice * 0.09}s`,
  };

  return (
    <motion.div
      className="mem-foto"
      style={estilo}
      initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducirMovimiento ? 0.2 : 0.8,
        delay: reducirMovimiento ? 0 : indice * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <PhotoPin className="mem-foto__pin" />
      <button
        type="button"
        className="mem-polaroid"
        onClick={onClick}
        aria-label={nota ? `Ver fotografía: ${nota}` : 'Ver fotografía'}
        aria-haspopup="dialog"
      >
        <span className="mem-polaroid__foto">
          {!mostrarImagen ? (
            <span className="mem-polaroid__error" role="img" aria-label="Fotografía no disponible">
              Foto no disponible
            </span>
          ) : (
            <>
              {imagenLista !== urlImagen && (
                <span className="mem-skeleton" role="status" aria-label="Cargando fotografía" />
              )}
              <motion.img
                src={urlImagen}
                alt={recuerdo.alternativa || ''}
                className={`mem-imagen ${imagenLista === urlImagen ? 'mem-imagen--lista' : ''}`}
                loading="lazy"
                decoding="async"
                layoutId={reducirMovimiento ? undefined : `memory-image-${recuerdo.id}`}
                onLoad={() => setImagenLista(urlImagen)}
                onError={() => setImagenFallida(urlImagen)}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              />
            </>
          )}
        </span>
        {(nota || fecha) && (
          <span className="mem-polaroid__pie">
            {nota && <span className="mem-polaroid__nota">{nota}</span>}
            {fecha && (
              <time className="mem-polaroid__fecha" dateTime={recuerdo.fecha ?? undefined}>
                {fecha}
              </time>
            )}
          </span>
        )}
      </button>
    </motion.div>
  );
}
