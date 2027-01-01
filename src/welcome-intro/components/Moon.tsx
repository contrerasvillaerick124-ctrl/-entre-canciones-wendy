import { motion, useReducedMotion } from 'framer-motion';

export function Moon() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="wi-moon"
      aria-hidden="true"
      initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: reduce ? 0.01 : 1.8, delay: reduce ? 0 : 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <svg className="wi-moon__svg" viewBox="0 0 260 260" role="presentation">
        <defs>
          <radialGradient id="wi-moon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5EDF0" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#DCC5CE" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#89769E" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="wi-moon-body" cx="36%" cy="34%" r="72%">
            <stop offset="0%" stopColor="#FBF4EF" />
            <stop offset="45%" stopColor="#F1E5DD" />
            <stop offset="78%" stopColor="#E3D2D8" />
            <stop offset="100%" stopColor="#CFC0CF" />
          </radialGradient>
          <radialGradient id="wi-moon-shade" cx="72%" cy="68%" r="70%">
            <stop offset="0%" stopColor="#B9A5C5" stopOpacity="0" />
            <stop offset="100%" stopColor="#89769E" stopOpacity="0.24" />
          </radialGradient>
          <filter id="wi-moon-blur">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
        <circle className="wi-moon__halo" cx="130" cy="130" r="118" fill="url(#wi-moon-glow)" filter="url(#wi-moon-blur)" />
        <circle cx="130" cy="130" r="74" fill="url(#wi-moon-body)" />
        <circle cx="130" cy="130" r="74" fill="url(#wi-moon-shade)" />
        <g fill="#D6C8D2" opacity="0.48">
          <circle cx="108" cy="112" r="8" />
          <circle cx="150" cy="152" r="11" />
          <circle cx="158" cy="108" r="5.5" />
          <circle cx="118" cy="162" r="5" />
          <circle cx="146" cy="92" r="4" />
          <circle cx="96" cy="142" r="3.5" />
        </g>
        <g fill="#F5EDF0" opacity="0.35">
          <circle cx="104" cy="108" r="3" />
          <circle cx="154" cy="146" r="4" />
          <circle cx="156" cy="104" r="2.2" />
        </g>
      </svg>
    </motion.div>
  );
}