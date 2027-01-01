import { motion, useReducedMotion } from 'framer-motion';

export function Clouds() {
  const reduce = useReducedMotion();
  const anim = (delay: number, distance: number) =>
    reduce
      ? {}
      : {
          animate: { x: [0, distance, 0] },
          transition: { duration: 26, delay, repeat: Infinity, ease: 'easeInOut' as const },
        };

  return (
    <div className="wi-clouds" aria-hidden="true">
      <motion.svg className="wi-clouds__layer wi-clouds__layer--back" viewBox="0 0 1440 320" preserveAspectRatio="none" {...anim(0, 26)}>
        <g fill="#89769E" opacity="0.16">
          <ellipse cx="180" cy="170" rx="220" ry="48" />
          <ellipse cx="360" cy="150" rx="180" ry="40" />
          <ellipse cx="860" cy="140" rx="260" ry="52" />
          <ellipse cx="1120" cy="165" rx="210" ry="44" />
        </g>
      </motion.svg>
      <motion.svg className="wi-clouds__layer wi-clouds__layer--front" viewBox="0 0 1440 320" preserveAspectRatio="none" {...anim(1.5, -34)}>
        <g fill="#C5B2D3" opacity="0.12">
          <ellipse cx="120" cy="210" rx="260" ry="54" />
          <ellipse cx="430" cy="230" rx="220" ry="42" />
          <ellipse cx="760" cy="210" rx="280" ry="56" />
          <ellipse cx="1240" cy="225" rx="240" ry="46" />
        </g>
      </motion.svg>
    </div>
  );
}