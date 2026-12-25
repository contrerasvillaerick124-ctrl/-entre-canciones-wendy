/* ==========================================================================
   ENTRE CANCIONES, WENDY - FinalLetterViewer
   
   Visualización de la carta final. Experiencia de lectura elegante:
   - Hoja con proporciones editoriales cómodas
   - Márgenes generosos, tipografía legible
   - Párrafos respetados con espaciado natural
   - Despedida diferenciada
   - Firma opcional en tipografía manuscrita
   - Sin referencia musical (es el cierre, no una carta más)
   - Funciona en móvil sin desbordamiento
   ========================================================================== */

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { CartaFinalPublica } from '../../lib/adapters';
import '../../styles/anim/final-letter.css';

interface FinalLetterViewerProps {
  carta: CartaFinalPublica;
  onCerrar: () => void;
  onVolverInicio?: () => void;
}

export function FinalLetterViewer({ carta, onCerrar, onVolverInicio }: FinalLetterViewerProps) {
  const prefersReducedMotion = useReducedMotion();
  const botonCerrarRef = useRef<HTMLButtonElement>(null);

  const parrafos = carta.contenido.split('\n');

  useEffect(() => {
    const focoAnterior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => botonCerrarRef.current?.focus(), 0);
    const manejarEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCerrar();
    };
    document.addEventListener('keydown', manejarEscape);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', manejarEscape);
      if (focoAnterior?.isConnected) focoAnterior.focus({ preventScroll: true });
    };
  }, [onCerrar]);

  return (
    <motion.section
      className="final-letter-viewer"
      aria-label={`Carta final: ${carta.titulo}`}
      role="dialog"
      aria-modal="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.9 }}
    >
      <div className="final-letter-viewer-contenedor">
        {/* Capa de fondo suave */}
        <motion.div
          className="final-letter-viewer-fondo"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.02 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 1.15, ease: 'easeInOut' }}
        />

        {/* Hoja de carta final - elegante y espaciosa */}
        <AnimatePresence mode="wait">
          <motion.article
            key="final-letter-sheet"
            className="final-hoja-carta"
            initial={prefersReducedMotion
              ? { opacity: 0, y: 8 }
              : { opacity: 0, y: 54, scale: 0.96, rotateX: '7deg' }}
            animate={prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: 0, scale: 1, rotateX: '0deg' }}
            exit={prefersReducedMotion
              ? { opacity: 0, y: -8 }
              : { opacity: 0, y: -30, scale: 0.98, rotateX: '-4deg' }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 1.35, delay: prefersReducedMotion ? 0 : 0.28, ease: [0.2, 0.75, 0.25, 1] }}
            style={{ transformOrigin: '50% 100%', transformPerspective: 1400 }}
          >
            {/* Cabecera con botón cerrar y fecha opcional */}
            <header className="final-hoja-cabecera">
              <button
                ref={botonCerrarRef}
                type="button"
                className="btn-cerrar-final-hoja"
                aria-label={`Cerrar carta final: ${carta.titulo}`}
                onClick={onCerrar}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                <span className="sr-only">Cerrar</span>
              </button>
              {carta.fecha && (
                <time className="final-hoja-fecha" dateTime={carta.fecha}>
                  {carta.fecha}
                </time>
              )}
            </header>

            {/* Título principal */}
            <h1 className="final-hoja-titulo">{carta.titulo}</h1>

            {/* Subtítulo opcional */}
            {carta.subtitulo && (
              <p className="final-hoja-subtitulo">{carta.subtitulo}</p>
            )}

            {/* Divisor sutil después del título */}
            <div className="final-hoja-divisor-titulo" aria-hidden="true" />

            {/* Contenido principal - párrafos respetados */}
            <div className="final-hoja-contenido">
              {parrafos.map((parrafo, i) => (
                <p key={i} className="final-hoja-parrafo">
                  {parrafo}
                </p>
              ))}
            </div>

            {/* Divisor antes de la despedida */}
            <div className="final-hoja-divisor" aria-hidden="true" />

            {/* Despedida diferenciada */}
            {carta.despedida && (
              <p className="final-hoja-despedida">
                {carta.despedida}
              </p>
            )}

            {/* Firma opcional en tipografía manuscrita */}
            {carta.firma && (
              <p className="final-hoja-firma">
                {carta.firma}
              </p>
            )}

            {/* Espacio final para respirar */}
            <div className="final-hoja-espacio-final" />
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Botón de cerrar en el fondo (accesible) */}
      <button
        type="button"
        className="final-letter-viewer-fondo-cerrar"
        aria-label="Cerrar carta final"
        onClick={onCerrar}
      />

      {/* Despedida visual sutil después de cerrar - opcional, solo si se proporciona callback */}
      {onVolverInicio && (
        <AnimatePresence mode="wait">
          <motion.div
            key="final-farewell"
            className="final-despedida"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.4, ease: 'easeOut', delay: 0.2 }}
          >
            <button
              type="button"
              className="btn-volver-inicio"
              onClick={onVolverInicio}
              aria-label="Volver al inicio"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
              <span>Volver al inicio</span>
            </button>
            <p className="final-despedida-texto">
              Gracias por recorrer este pequeño universo.
            </p>
          </motion.div>
        </AnimatePresence>
      )}
    </motion.section>
  );
}