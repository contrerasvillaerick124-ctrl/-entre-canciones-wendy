import { motion, useReducedMotion } from 'framer-motion';
import { Sky } from '../components/Sky';
import { Stars } from '../components/Stars';
import { Moon } from '../components/Moon';
import { Portal } from '../components/Portal';

interface Props { onDone: () => void; }

const PARTICLES = [
  { x: '20%', y: '70%', d: 0 }, { x: '30%', y: '60%', d: 0.2 }, { x: '45%', y: '75%', d: 0.35 },
  { x: '55%', y: '62%', d: 0.15 }, { x: '70%', y: '72%', d: 0.4 }, { x: '78%', y: '58%', d: 0.25 },
  { x: '35%', y: '45%', d: 0.5 }, { x: '62%', y: '42%', d: 0.3 }, { x: '50%', y: '52%', d: 0.1 },
  { x: '25%', y: '35%', d: 0.6 },
];

export function ScenePortal({ onDone }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="wi-scene wi-scene--portal"
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      transition={{ duration: reduce ? 0.01 : 0.8 }}
      onAnimationComplete={() => { /* entrance only */ }}
    >
      <motion.div
        className="wi-portal__bg"
        initial={reduce ? { opacity: 1 } : { opacity: 0.2 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reduce ? 0.01 : 1.6 }}
        aria-hidden="true"
      />
      <Sky phase={3} />
      <Stars />
      <motion.div className="wi-portal__moon-wrap" aria-hidden="true"
        animate={reduce ? {} : { scale: [1, 1.04, 1], filter: ['brightness(1)', 'brightness(1.15)', 'brightness(1.05)'] }}
        transition={{ duration: 2.4, ease: 'easeInOut' }}
      >
        <Moon />
      </motion.div>

      <div className="wi-portal__stage">
        <motion.div className="wi-portal__pathline" aria-hidden="true"
          initial={reduce ? { scaleY: 1, opacity: 0.7 } : { scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 0.8 }}
          transition={{ duration: reduce ? 0.01 : 1.2, delay: reduce ? 0 : 0.2, ease: 'easeOut' }}
        />

        {PARTICLES.map((p, i) => (
          <motion.span key={i} className="wi-portal__particle" style={{ left: p.x, top: p.y }} aria-hidden="true"
            initial={reduce ? { opacity: 0.5 } : { opacity: 0, scale: 0.4, y: 0 }}
            animate={reduce ? { opacity: 0.5 } : { opacity: [0, 0.9, 0], scale: [0.4, 1, 0.6], y: -40 }}
            transition={{ duration: 1.8, delay: 0.4 + p.d, ease: 'easeOut' }}
          />
        ))}

        <motion.div className="wi-portal__frame"
          initial={reduce ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0.01 : 1.1, delay: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portal />
        </motion.div>

        <motion.p className="wi-portal__label"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.9, delay: reduce ? 0 : 1.4 }}
        >
          Un pequeño universo te espera
        </motion.p>

        <motion.div
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0.01 : 0.6, delay: reduce ? 0 : 2.0 }}
        >
          <button type="button" className="wi-btn wi-btn--primary wi-portal__enter" onClick={onDone}>
            Entrar
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
