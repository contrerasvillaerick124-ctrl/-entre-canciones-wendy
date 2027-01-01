import { motion, useReducedMotion } from 'framer-motion';
import { Sky } from '../components/Sky';
import { Stars } from '../components/Stars';
import { Moon } from '../components/Moon';
import { Clouds } from '../components/Clouds';
import { Postcard } from '../components/Postcard';
import { IntroButton } from '../components/IntroButton';
import { WI_TEXT } from '../welcomeConfig';

interface Props { onContinue: () => void; }

export function ScenePostcard({ onContinue }: Props) {
  const reduce = useReducedMotion();
  return (
    <div className="wi-scene wi-scene--postcard">
      <Sky phase={1} />
      <Stars />
      <Moon />
      <Clouds />
      <div className="wi-postcard-stage">
        <Postcard />
        <motion.div
          className="wi-postcard-actions"
          initial={reduce ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 1.8 }}
        >
          <IntroButton onClick={onContinue}>{WI_TEXT.continue}</IntroButton>
        </motion.div>
      </div>
    </div>
  );
}
