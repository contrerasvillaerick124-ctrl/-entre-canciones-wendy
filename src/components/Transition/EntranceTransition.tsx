/* ==========================================================================
   ENTRE CANCIONES, WENDY - Transicion de entrada
   
   Capa de superposicion que cubre la pantalla al entrar desde la portada
   nocturna al interior de la aplicacion (fondos claros).
   Ejecuta una transicion suave, no excesivamente larga, y respeta
   prefers-reduced-motion.
   ========================================================================== */

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import '../../styles/anim/navigation.css';

interface EntranceTransitionProps {
  visible: boolean;
  onComplete: () => void;
  children?: ReactNode;
}

export const EntranceTransition = ({
  visible,
  onComplete,
  children,
}: EntranceTransitionProps) => {
  const reducirMovimiento = useReducedMotion();

  if (!visible) return null;

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.div
          key="entrada"
          initial={{ opacity: 1, backgroundColor: '#343044' }}
          animate={reducirMovimiento
            ? { opacity: 0, backgroundColor: '#f7f3ee' }
            : { opacity: [1, 1, 0], backgroundColor: ['#343044', '#f7f3ee', '#f7f3ee'] }}
          transition={reducirMovimiento
            ? { duration: 0.01 }
            : { duration: 1.3, times: [0, 0.72, 1], ease: 'easeInOut' }}
          onAnimationComplete={onComplete}
          className="entrada-overlay"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
