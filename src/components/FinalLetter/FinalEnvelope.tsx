/* ==========================================================================
   ENTRE CANCIONES, WENDY - FinalEnvelope
   
   Sobre especial para la carta final. Diferente a los sobres normales:
   - Detalles únicos (sello especial, textura, acabado)
   - Animación de apertura cinematográfica y lenta
   - Invita a la interacción con una pequeña pista
   - Respeta prefers-reduced-motion
   ========================================================================== */

import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

interface FinalEnvelopeProps {
  onAbrir: () => void;
  onCerrar?: () => void;
}

export function FinalEnvelope({ onAbrir, onCerrar }: FinalEnvelopeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [abierta, setAbierta] = useState(false);
  const manejarAbrir = () => {
    if (abierta) return;
    setAbierta(true);
    onAbrir();
  };
  const manejarCerrar = () => {
    setAbierta(false);
    onCerrar?.();
  };
  const transicionApertura = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 1.35, ease: [0.2, 0.75, 0.25, 1] as [number, number, number, number] };

  return (
    <article className={`final-envelope ${abierta ? 'abierta' : ''}`}>
      {/* Frente del sobre especial */}
      <div
        className="final-envelope-frente"
        onClick={manejarAbrir}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); manejarAbrir(); }}}
        role="button"
        tabIndex={0}
        aria-expanded={abierta}
        aria-label="Abrir la carta final: Para ti"
      >
        <svg
          viewBox="0 0 220 160"
          className="final-envelope-svg"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="final-envelope-body"
              x1="0" y1="0" x2="0" y2="1"
            >
              <stop offset="0%" stopColor="#FDFBF7" />
              <stop offset="100%" stopColor="#F5F0E8" />
            </linearGradient>
            <linearGradient
              id="final-envelope-flap"
              x1="0" y1="0" x2="0" y2="1"
            >
              <stop offset="0%" stopColor="#FDFBF7" />
              <stop offset="100%" stopColor="#EDE5DB" />
            </linearGradient>
            <linearGradient
              id="final-envelope-shadow"
              x1="0" y1="0" x2="0" y2="1"
            >
              <stop offset="0%" stopColor="#000000" stopOpacity="0" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.06" />
            </linearGradient>
            <radialGradient
              id="final-seal-glow"
              cx="50%" cy="50%" r="50%"
            >
              <stop offset="0%" stopColor="#D4B8C8" />
              <stop offset="100%" stopColor="#B898A8" />
            </radialGradient>
          </defs>

          {/* Cuerpo del sobre - papel marfil cálido */}
          <path
            d="M 15 50 L 15 140 L 205 140 L 205 50 Z"
            fill="url(#final-envelope-body)"
            stroke="#E8E0D4"
            strokeWidth="1"
            className="final-envelope-body"
          />

          <motion.g
            className="final-envelope-flap-group"
            initial={false}
            animate={{ rotateX: abierta ? -176 : 0 }}
            transition={transicionApertura}
            style={{ transformOrigin: '110px 50px', transformPerspective: 900 }}
          >
            <path d="M15 50 110 95 205 50Z" fill="url(#final-envelope-flap)" stroke="#e0d8cc" strokeWidth="1" className="final-envelope-flap" />
            <path d="M25 58 110 88 195 58Z" fill="none" stroke="#f5f0e8" strokeWidth="1.5" strokeLinecap="round" />
            <g className="final-envelope-seal">
              <circle cx="110" cy="95" r="14" fill="none" stroke="url(#final-seal-glow)" strokeWidth="1.5" />
              <circle cx="110" cy="95" r="10" fill="url(#final-seal-glow)" />
              <circle cx="110" cy="95" r="5" fill="#9a7a8a" />
              <ellipse cx="106" cy="91" rx="3" ry="2" fill="#e8c8d8" opacity="0.6" />
            </g>
          </motion.g>

          {/* Marca de "Para ti" en el sobre - pequeña y discreta */}
          <text
            x="110"
            y="125"
            textAnchor="middle"
            fontFamily="var(--font-handwritten)"
            fontSize="11"
            fill="#B8A898"
            className="final-envelope-label"
            aria-hidden="true"
          >
            Para ti
          </text>
        </svg>

        {/* Etiqueta del sobre - título elegante */}
        <div className="final-envelope-etiqueta">
          <span className="final-envelope-titulo">Para ti</span>
          <span className="final-envelope-subtitulo" aria-hidden="true">···</span>
        </div>

        {/* Pista de interacción - sutil y elegante */}
        {!abierta && <span className="final-envelope-pista" aria-hidden="true">Toca para abrir</span>}
      </div>

      {/* Hoja de carta emergente (animación de salida del sobre) */}
      <AnimatePresence initial={false}>
        {abierta && (
          <motion.div
            key="final-letter-sheet"
            initial={{ opacity: 0, y: 34, scale: 0.94, rotateX: 8 }}
            animate={{ opacity: 1, y: -24, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: 30, scale: 0.96, rotateX: -6 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 1.15, delay: prefersReducedMotion ? 0 : 0.35, ease: [0.2, 0.75, 0.25, 1] }}
            className="final-envelope-hoja"
            onClick={(e) => e.stopPropagation()}
          >
            {onCerrar && (
              <button type="button" className="btn-cerrar-final" aria-label="Cerrar la carta final" onClick={manejarCerrar}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
            <div className="final-hoja-contenido-preview"><p className="final-hoja-preview-text">Una carta especial te espera...</p></div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}