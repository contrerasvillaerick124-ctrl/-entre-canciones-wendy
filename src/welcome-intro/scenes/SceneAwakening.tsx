import { motion, useReducedMotion } from 'framer-motion';
import { Sky } from '../components/Sky';
import { Stars } from '../components/Stars';
import { Moon } from '../components/Moon';
import { Clouds } from '../components/Clouds';
import { Mountains } from '../components/Mountains';
import { Constellation } from '../components/Constellation';
import { IntroButton } from '../components/IntroButton';
import { WI_TEXT } from '../welcomeConfig';

interface SceneAwakeningProps {
  onContinue: () => void;
}

export function SceneAwakening({ onContinue }: SceneAwakeningProps) {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduce
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.0, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="wi-scene wi-scene--awakening">
      <Sky phase={1} />
      <Stars />
      <Moon />
      <Clouds />
      <Mountains />
      <Constellation />

      <div className="wi-awakening__content">
        <motion.p className="wi-awakening__eyebrow" {...fadeUp(2.2)}>
          Un pequeño universo
        </motion.p>

        <motion.h1 className="wi-awakening__title" {...fadeUp(2.6)}>
          {WI_TEXT.title}
        </motion.h1>

        <motion.div className="wi-awakening__ornament" aria-hidden="true" {...fadeUp(3.0)}>
          <span className="wi-awakening__line" />
          <span className="wi-awakening__diamond" />
          <span className="wi-awakening__line" />
        </motion.div>

        <motion.p className="wi-awakening__subtitle" {...fadeUp(3.2)}>
          {WI_TEXT.subtitle}
        </motion.p>

        <motion.div className="wi-awakening__actions" {...fadeUp(3.8)}>
          <IntroButton onClick={onContinue} className="wi-awakening__continue">
            {WI_TEXT.continue}
          </IntroButton>
        </motion.div>
      </div>
    </div>
  );
}