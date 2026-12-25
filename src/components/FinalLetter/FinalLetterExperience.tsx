import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

import { FinalEnvelope } from './FinalEnvelope';
import { FinalLetterViewer } from './FinalLetterViewer';
import type { CartaFinalPublica } from '../../lib/adapters';
import '../../styles/anim/final-letter.css';

type EstadoExperiencia = 'envelope' | 'opening' | 'letter' | 'farewell';

export function FinalLetterExperience({ carta }: { carta: CartaFinalPublica }) {
  const prefersReducedMotion = useReducedMotion();
  const [estado, setEstado] = useState<EstadoExperiencia>('envelope');
  const temporizadorApertura = useRef<number | null>(null);

  const manejarAbrir = useCallback(() => {
    if (estado === 'envelope') {
      setEstado('opening');
      const duracion = prefersReducedMotion ? 100 : 1700;
      if (temporizadorApertura.current !== null) window.clearTimeout(temporizadorApertura.current);
      temporizadorApertura.current = window.setTimeout(() => {
        temporizadorApertura.current = null;
        setEstado('letter');
      }, duracion);
    }
  }, [estado, prefersReducedMotion]);

  const manejarCerrar = useCallback(() => {
    if (temporizadorApertura.current !== null) {
      window.clearTimeout(temporizadorApertura.current);
      temporizadorApertura.current = null;
    }
    if (estado === 'letter') {
      setEstado('farewell');
    } else if (estado === 'envelope' || estado === 'opening') {
      setEstado('envelope');
    }
  }, [estado]);

  const manejarVolverInicio = useCallback(() => {
    window.dispatchEvent(new CustomEvent('final-letter-volver-inicio'));
  }, []);

  useEffect(() => () => {
    if (temporizadorApertura.current !== null) window.clearTimeout(temporizadorApertura.current);
  }, []);

  return (
    <section className="final-letter-experience" aria-label={`Experiencia final: ${carta.titulo}`}>
      <AnimatePresence mode="wait">
        {(estado === 'envelope' || estado === 'opening') && (
          <motion.div
            key="envelope-phase"
            className="final-experience-envelope-phase"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 30 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -30 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.6, ease: 'easeOut' }}
          >
            <div className="final-experience-centrado">
              <FinalEnvelope onAbrir={manejarAbrir} onCerrar={manejarCerrar} />

              <motion.p
                className="final-experience-invitacion"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.8, delay: 0.6, ease: 'easeOut' }}
              >
                Hay algo preparado para ti.
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {estado === 'letter' && (
          <motion.div
            key="letter-phase"
            className="final-experience-letter-phase"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.5, ease: 'easeOut' }}
          >
            <FinalLetterViewer
              carta={carta as never}
              onCerrar={manejarCerrar}
              onVolverInicio={manejarVolverInicio}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {estado === 'farewell' && (
          <motion.div
            key="farewell-phase"
            className="final-experience-farewell-phase"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.4, ease: 'easeOut' }}
          >
            <div className="final-despedida-completa">
              <motion.div
                className="final-despedida-contenido"
                initial={prefersReducedMotion ? { opacity: 0, y: 20 } : { opacity: 0, y: 30 }}
                animate={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.6, ease: 'easeOut' }}
              >
                <div className="final-despedida-simbolo" aria-hidden="true">
                  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <ellipse cx="24" cy="24" rx="20" ry="16" />
                    <path d="M16 24 L22 30 L32 18" />
                  </svg>
                </div>
                <p className="final-despedida-titulo">Gracias por llegar hasta aquí.</p>
                <p className="final-despedida-texto">Este pequeño universo se cierra, pero la música sigue sonando.</p>
                <button type="button" className="btn-volver-inicio-final" onClick={manejarVolverInicio}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  Volver al inicio
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
