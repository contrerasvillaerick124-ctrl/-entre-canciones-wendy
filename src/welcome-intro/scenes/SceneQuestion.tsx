import { motion, useReducedMotion } from 'framer-motion';
import { Sky } from '../components/Sky';
import { Stars } from '../components/Stars';
import { Moon } from '../components/Moon';
import { WI_TEXT } from '../welcomeConfig';

interface Props { onAccept: () => void; }

export function SceneQuestion({ onAccept }: Props) {
  const reduce = useReducedMotion();
  const appear = (delay: number, y = 16) =>
    reduce
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
      : { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <div className="wi-scene wi-scene--question">
      <Sky phase={2} />
      <Stars />
      <Moon />
      <div className="wi-question">
        <motion.div className="wi-question__glow" aria-hidden="true" {...appear(0.1, 0)} />
        <motion.div
          className="wi-question__postcard-ghost"
          aria-hidden="true"
          initial={reduce ? { opacity: 0.55 } : { opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 0.55, y: 0, scale: 1 }}
          transition={{ duration: reduce ? 0.01 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="wi-question__postcard-ghost-inner">
            <span>{WI_TEXT.postcardTitle}</span>
          </div>
        </motion.div>
        <motion.p className="wi-question__eyebrow" {...appear(0.2)}>Un momento</motion.p>
        <motion.h2 className="wi-question__title" {...appear(0.35)}>{WI_TEXT.question}</motion.h2>
        <motion.p className="wi-question__hint" {...appear(0.6)}>{WI_TEXT.questionHint}</motion.p>

        <motion.div className="wi-question__ornaments" aria-hidden="true" {...appear(0.75)}>
          <span className="wi-question__line" />
          <svg viewBox="0 0 24 24" className="wi-question__mini-moon"><path d="M15 3 A8 8 0 1 0 15 21 A5.5 5.5 0 1 1 15 3 Z" fill="#DCC5CE" opacity="0.8"/></svg>
          <span className="wi-question__dot" />
          <span className="wi-question__line" />
        </motion.div>

        <motion.div className="wi-question__action" {...appear(0.9)}>
          <button type="button" className="wi-gift-btn" onClick={onAccept}>
            <span className="wi-gift-btn__star" aria-hidden="true">✦</span>
            <span className="wi-gift-btn__label">{WI_TEXT.questionButton}</span>
          </button>
        </motion.div>

        <motion.div className="wi-question__sparkles" aria-hidden="true" {...appear(1.1, 0)}>
          <span style={{ left: '12%', top: '18%' }} />
          <span style={{ right: '10%', top: '30%' }} />
          <span style={{ left: '18%', bottom: '18%' }} />
          <span style={{ right: '16%', bottom: '14%' }} />
        </motion.div>
      </div>
    </div>
  );
}
