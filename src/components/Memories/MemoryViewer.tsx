/* ==========================================================================
   ENTRE CANCIONES, WENDY - Componente MemoryViewer

   Visor de fotografia ampliada con animacion compartida (layoutId), cierre con
   Escape / clic fuera / boton, flechas y swipe para navegar, y boton "Dar la
   vuelta" que muestra el reverso (caption en Caveat y fecha formateada).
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
}

export function MemoryViewer({
  recuerdo,
  onCerrar,
  onAnterior,
  onSiguiente,
  tieneAnterior = false,
  tieneSiguiente = false,
}: MemoryViewerProps) {
  const reducirMovimiento = useReducedMotion();
  const recuerdoId = recuerdo?.id;
  const botonCerrarRef = useRef<HTMLButtonElement>(null);
  const contenedorRef = useRef<HTMLDivElement>(null);
  const [imagenLista, setImagenLista] = useState<string | null>(null);
  const [imagenFallida, setImagenFallida] = useState<string | null>(null);
  const [girado, setGirado] = useState(false);
  const [touchX, setTouchX] = useState<number | null>(null);

  const fechaFormateada = (f: string | null) => {
    if (!f) return null;
    return new Date(f).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCerrar();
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
    return () => document.removeEventListener('keydown', handleKeyDown);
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

  const alternarReverso = () => setGirado((g) => !g);

  return (
    <AnimatePresence initial={false}>
      {recuerdo && (
        <motion.div
          key={recuerdo.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducirMovimiento ? 0.01 : 0.3 }}
          className="memory-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`Fotografia: ${recuerdo.titulo}`}
          tabIndex={-1}
        >
          <button type="button" className="memory-viewer-fondo" onClick={onCerrar} aria-label="Cerrar fotografia" />

          <motion.div
            ref={contenedorRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            initial={reducirMovimiento ? false : { scale: 0.94, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.97, y: 10, opacity: 0 }}
            transition={{ duration: reducirMovimiento ? 0.01 : 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="memory-viewer-contenedor"
          >
            <button ref={botonCerrarRef} type="button" className="memory-viewer-cerrar" onClick={onCerrar} aria-label="Cerrar visor">
              <X size={24} />
            </button>

            {tieneAnterior && (
              <button type="button" className="memory-viewer-nav anterior" onClick={onAnterior} aria-label="Fotografia anterior">
                <ChevronLeft size={28} />
              </button>
            )}
            {tieneSiguiente && (
              <button type="button" className="memory-viewer-nav siguiente" onClick={onSiguiente} aria-label="Fotografia siguiente">
                <ChevronRight size={28} />
              </button>
            )}

            {girado ? (
              /* Reverso: nota escrita atras */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducirMovimiento ? 0.01 : 0.4 }}
                className="memory-reverso"
              >
                <button type="button" className="memory-reverso-cerrar" onClick={alternarReverso} aria-label="Volver al frente">
                  <X size={20} />
                </button>
                <div className="memory-reverso-contenido">
                  <span className="memory-reverso-sello">&#10004;</span>
                  <h3 className="memory-reverso-titulo">{recuerdo.titulo}</h3>
                  {recuerdo.fecha && (
                    <time className="memory-reverso-fecha" dateTime={recuerdo.fecha}>
                      {fechaFormateada(recuerdo.fecha)}
                    </time>
                  )}
                  {recuerdo.anotacion && (
                    <p className="memory-reverso-nota">{recuerdo.anotacion}</p>
                  )}
                  <button type="button" className="memory-reverso-girar" onClick={alternarReverso}>
                    Volver al frente
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="memory-viewer-imagen-wrapper">
                {!recuerdo.imagen || imagenFallida === recuerdo.imagen ? (
                  <div className="memory-viewer-imagen-fallback" role="img" aria-label={`Imagen no disponible: ${recuerdo.titulo}`}>
                    <span aria-hidden="true">&#10004;</span>
                    <p>Este recuerdo no pudo cargarse.</p>
                  </div>
                ) : (
                  <>
                    {imagenLista !== recuerdo.imagen && <div className="memory-viewer-imagen-loading" role="status">Cargando recuerdo…</div>}
                    <motion.img
                      src={recuerdo.imagen}
                      alt={recuerdo.alternativa ?? recuerdo.titulo}
                      className={`memory-viewer-imagen ${imagenLista === recuerdo.imagen ? 'cargada' : ''}`}
                      layoutId={reducirMovimiento ? undefined : `memory-image-${recuerdo.id}`}
                      onLoad={() => setImagenLista(recuerdo.imagen)}
                      onError={() => setImagenFallida(recuerdo.imagen)}
                      transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                    />
                  </>
                )}
              </div>
            )}

            {!girado && (
              <div className="memory-viewer-info">
                <h2 className="memory-viewer-titulo">{recuerdo.titulo}</h2>
                {recuerdo.fecha && (
                  <time className="memory-viewer-fecha" dateTime={recuerdo.fecha}>
                    {fechaFormateada(recuerdo.fecha)}
                  </time>
                )}
                {recuerdo.descripcion && <p className="memory-viewer-descripcion">{recuerdo.descripcion}</p>}
                {recuerdo.anotacion && <p className="memory-viewer-anotacion">{recuerdo.anotacion}</p>}
                <button type="button" className="memory-viewer-girar" onClick={alternarReverso} aria-label="Dar la vuelta a la fotografia">
                  Dar la vuelta
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
