/* ==========================================================================
   ENTRE CANCIONES, WENDY - MemoryViewer

   Fotografía ampliada con layoutId compartido, reverso de papel con la nota en
   Caveat y la fecha en es-ES, navegación con flechas/swipe y foco atrapado.
   ========================================================================== */

import { useEffect, useCallback, useRef, useState } from 'react';
import type { TouchEvent as ReactTouchEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

import type { RecuerdoPublico } from '../../lib/adapters';
import '../../styles/anim/memories.css';

interface MemoryViewerProps {
  recuerdo: RecuerdoPublico | null;
  onCerrar: () => void;
  onAnterior?: () => void;
  onSiguiente?: () => void;
  tieneAnterior?: boolean;
  tieneSiguiente?: boolean;
  contador?: string;
}

function formatearFecha(fecha: string | null): string | null {
  if (!fecha) return null;
  const parsed = new Date(fecha);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }).format(parsed);
}

export function MemoryViewer({
  recuerdo,
  onCerrar,
  onAnterior,
  onSiguiente,
  tieneAnterior = false,
  tieneSiguiente = false,
  contador,
}: MemoryViewerProps) {
  const reducirMovimiento = useReducedMotion();
  const recuerdoId = recuerdo?.id;
  const botonCerrarRef = useRef<HTMLButtonElement>(null);
  const contenedorRef = useRef<HTMLDivElement>(null);
  const [imagenLista, setImagenLista] = useState<string | null>(null);
  const [imagenFallida, setImagenFallida] = useState<string | null>(null);
  const [giradoId, setGiradoId] = useState<string | null>(null);
  const [touchX, setTouchX] = useState<number | null>(null);

  const nota = recuerdo?.titulo?.trim() || '';
  const fecha = formatearFecha(recuerdo?.fecha ?? null);
  const tieneReverso = Boolean(nota || fecha);
  const girado = Boolean(recuerdoId) && giradoId === recuerdoId;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCerrar();
        return;
      }
      if (e.key === 'Tab' && contenedorRef.current) {
        const focusables = Array.from(
          contenedorRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.getClientRects().length > 0);
        if (focusables.length > 0) {
          const primero = focusables[0];
          const ultimo = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === primero) {
            e.preventDefault();
            ultimo.focus();
          } else if (!e.shiftKey && document.activeElement === ultimo) {
            e.preventDefault();
            primero.focus();
          }
        }
        return;
      }
      if (!girado) {
        if (e.key === 'ArrowLeft' && tieneAnterior) onAnterior?.();
        if (e.key === 'ArrowRight' && tieneSiguiente) onSiguiente?.();
      }
    },
    [onCerrar, onAnterior, onSiguiente, tieneAnterior, tieneSiguiente, girado]
  );

  const handleTouchStart = useCallback((e: ReactTouchEvent<HTMLDivElement>) => {
    setTouchX(e.touches[0].clientX);
  }, []);

  const handleTouchEnd = useCallback(
    (e: ReactTouchEvent<HTMLDivElement>) => {
      if (touchX === null || girado) return;
      const delta = e.changedTouches[0].clientX - touchX;
      setTouchX(null);
      if (delta > 40 && tieneAnterior) onAnterior?.();
      if (delta < -40 && tieneSiguiente) onSiguiente?.();
    },
    [touchX, tieneAnterior, tieneSiguiente, onAnterior, onSiguiente, girado]
  );

  useEffect(() => {
    if (!recuerdo) return;
    document.addEventListener('keydown', handleKeyDown);
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = overflowAnterior;
    };
  }, [handleKeyDown, recuerdo]);

  useEffect(() => {
    if (!recuerdoId) return;
    const focoAnterior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => botonCerrarRef.current?.focus(), 0);
    return () => {
      window.clearTimeout(timer);
      if (focoAnterior?.isConnected) focoAnterior.focus({ preventScroll: true });
    };
  }, [recuerdoId]);

  const alternarReverso = () => setGiradoId((actual) => (actual === recuerdoId ? null : recuerdoId ?? null));

  return (
    <AnimatePresence initial={false}>
      {recuerdo && (
        <motion.div
          key="mem-viewer-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducirMovimiento ? 0.15 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mem-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={nota ? `Fotografía: ${nota}` : 'Fotografía ampliada'}
          tabIndex={-1}
        >
          <button type="button" className="mem-viewer__fondo" onClick={onCerrar} aria-label="Cerrar fotografía" />

          <motion.div
            ref={contenedorRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: reducirMovimiento ? 0.15 : 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mem-viewer__contenedor"
          >
            <button ref={botonCerrarRef} type="button" className="mem-viewer__cerrar" onClick={onCerrar} aria-label="Cerrar visor">
              <X size={22} aria-hidden="true" />
            </button>

            {tieneAnterior && (
              <button type="button" className="mem-viewer__nav mem-viewer__nav--anterior" onClick={onAnterior} aria-label="Fotografía anterior">
                <ChevronLeft size={26} aria-hidden="true" />
              </button>
            )}
            {tieneSiguiente && (
              <button type="button" className="mem-viewer__nav mem-viewer__nav--siguiente" onClick={onSiguiente} aria-label="Fotografía siguiente">
                <ChevronRight size={26} aria-hidden="true" />
              </button>
            )}

            {girado && tieneReverso ? (
              <motion.div
                key={`reverso-${recuerdo.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducirMovimiento ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="mem-reverso"
              >
                <div className="mem-reverso__papel">
                  {nota && <p className="mem-reverso__nota">{nota}</p>}
                  {fecha && (
                    <time className="mem-reverso__fecha" dateTime={recuerdo.fecha ?? undefined}>
                      {fecha}
                    </time>
                  )}
                  <button type="button" className="mem-boton" onClick={alternarReverso}>
                    Volver al frente
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="mem-viewer__foto">
                {!recuerdo.imagen || imagenFallida === recuerdo.imagen ? (
                  <div className="mem-viewer__error" role="img" aria-label="Fotografía no disponible">
                    Foto no disponible
                  </div>
                ) : (
                  <>
                    {imagenLista !== recuerdo.imagen && <span className="mem-skeleton" role="status" aria-label="Cargando fotografía" />}
                    <motion.img
                      key={recuerdo.id}
                      src={recuerdo.imagen}
                      alt={recuerdo.alternativa || ''}
                      className={`mem-viewer__imagen ${imagenLista === recuerdo.imagen ? 'mem-imagen--lista' : ''}`}
                      layoutId={reducirMovimiento ? undefined : `memory-image-${recuerdo.id}`}
                      onLoad={() => setImagenLista(recuerdo.imagen)}
                      onError={() => setImagenFallida(recuerdo.imagen)}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </>
                )}
              </div>
            )}

            <div className="mem-viewer__pie">
              {tieneReverso && !girado && (
                <button type="button" className="mem-boton" onClick={alternarReverso}>
                  Dar la vuelta
                </button>
              )}
              {contador && <span className="mem-contador" aria-live="polite">{contador}</span>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
