import { motion, useReducedMotion } from 'framer-motion';
import { Sky } from '../components/Sky';
import { Stars } from '../components/Stars';
import { WI_TEXT } from '../welcomeConfig';

export function SceneFinalMessage() {
  const reduce = useReducedMotion();
  const appear = (delay: number) =>
    reduce
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
      : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <motion.div
      className="wi-scene wi-scene--final"
      initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1.08 }}
      transition={{ duration: reduce ? 0.01 : 3.8, ease: 'easeInOut' }}
    >
      <Sky phase={4} />
      <Stars />
      <div className="wi-final__glow" aria-hidden="true" />
      <div className="wi-final">
        <motion.div className="wi-final__icon" aria-hidden="true" {...appear(0.1)}>
          <svg viewBox="0 0 64 64" width="56" height="56">
            <circle cx="32" cy="32" r="18" fill="none" stroke="#D8BD91" strokeWidth="0.8" opacity="0.6" />
            <path d="M32 16 L34 24 L42 24 L35.5 29 L38 37 L32 32 L26 37 L28.5 29 L22 24 L30 24 Z" fill="#F5EDF0" opacity="0.9" />
          </svg>
        </motion.div>
        <motion.p className="wi-final__title" {...appear(0.35)}>{WI_TEXT.finalTitle}</motion.p>
        <motion.p className="wi-final__body" {...appear(0.8)}>{WI_TEXT.finalBody}</motion.p>
        <motion.p className="wi-final__signature" {...appear(1.3)}>{WI_TEXT.finalSignature}</motion.p>
      </div>
    </motion.div>
  );
}
