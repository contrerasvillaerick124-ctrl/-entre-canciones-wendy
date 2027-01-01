import { motion, useReducedMotion } from 'framer-motion';
import { WI_TEXT } from '../welcomeConfig';

export function Postcard() {
  const reduce = useReducedMotion();
  const draw = (delay: number) =>
    reduce
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
      : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.8, delay } };

  return (
    <motion.div
      className="wi-postcard"
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 60, scale: 0.9, rotate: -4 }}
      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: reduce ? 0.01 : 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="wi-postcard__paper">
        <div className="wi-postcard__texture" aria-hidden="true" />
        <div className="wi-postcard__border" aria-hidden="true" />
        <svg className="wi-postcard__ornament wi-postcard__ornament--tl" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M8 72 C8 36 18 18 44 10 C24 18 16 34 16 60" fill="none" stroke="#D8BD91" strokeWidth="1" />
          <path d="M10 70 C28 64 42 48 50 26" fill="none" stroke="#89769E" strokeWidth="0.8" opacity="0.7" />
          <circle cx="44" cy="12" r="2.2" fill="#D8BD91" opacity="0.7" />
          <circle cx="16" cy="52" r="1.6" fill="#C5B2D3" opacity="0.8" />
        </svg>
        <svg className="wi-postcard__ornament wi-postcard__ornament--tr" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M8 72 C8 36 18 18 44 10 C24 18 16 34 16 60" fill="none" stroke="#D8BD91" strokeWidth="1" />
          <path d="M10 70 C28 64 42 48 50 26" fill="none" stroke="#89769E" strokeWidth="0.8" opacity="0.7" />
          <circle cx="44" cy="12" r="2.2" fill="#D8BD91" opacity="0.7" />
        </svg>
        <svg className="wi-postcard__ornament wi-postcard__ornament--bl" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M8 72 C8 36 18 18 44 10 C24 18 16 34 16 60" fill="none" stroke="#D8BD91" strokeWidth="1" />
          <circle cx="44" cy="12" r="2.2" fill="#D8BD91" opacity="0.7" />
        </svg>
        <svg className="wi-postcard__ornament wi-postcard__ornament--br" viewBox="0 0 80 80" aria-hidden="true">
          <path d="M8 72 C8 36 18 18 44 10 C24 18 16 34 16 60" fill="none" stroke="#D8BD91" strokeWidth="1" />
          <circle cx="44" cy="12" r="2.2" fill="#D8BD91" opacity="0.7" />
        </svg>

        <motion.div className="wi-postcard__top" {...draw(0.35)}>
          <svg className="wi-postcard__moon" viewBox="0 0 64 40" aria-hidden="true">
            <path d="M38 6 A14 14 0 1 0 38 34 A10 10 0 1 1 38 6 Z" fill="#DCC5CE" opacity="0.9" />
            <circle cx="14" cy="12" r="1.2" fill="#D8BD91" />
            <circle cx="50" cy="10" r="0.9" fill="#D8BD91" />
            <path d="M22 30 L23.2 27 L24.4 30 L27.4 31.2 L24.4 32.4 L23.2 35.4 L22 32.4 L19 31.2 Z" fill="#D8BD91" opacity="0.8" />
          </svg>
        </motion.div>

        <motion.p className="wi-postcard__title" {...draw(0.65)}>{WI_TEXT.postcardTitle}</motion.p>
        <motion.div className="wi-postcard__rule" aria-hidden="true" {...draw(0.9)}>
          <span /><i /><span />
        </motion.div>
        <motion.div className="wi-postcard__body" {...draw(1.1)}>
          {WI_TEXT.postcardBody.map((p) => <p key={p}>{p}</p>)}
        </motion.div>

        <motion.div className="wi-postcard__seal-wrap" {...draw(1.5)}>
          <div className="wi-seal" aria-hidden="true">
            <div className="wi-seal__inner">
              <svg viewBox="0 0 40 40" className="wi-seal__icon">
                <path d="M20 8 L22 14 L28 14 L23.2 18 L25 24 L20 20.2 L15 24 L16.8 18 L12 14 L18 14 Z" fill="#E8DDE8" opacity="0.9" />
                <circle cx="20" cy="20" r="13" fill="none" stroke="#E8DDE8" strokeWidth="0.7" opacity="0.45" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
