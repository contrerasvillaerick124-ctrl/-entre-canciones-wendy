import { motion, useReducedMotion } from 'framer-motion';

const POINTS = [
  { x: 180, y: 210 },
  { x: 260, y: 160 },
  { x: 350, y: 185 },
  { x: 430, y: 130 },
  { x: 520, y: 165 },
];

export function Constellation() {
  const reduce = useReducedMotion();
  const path = POINTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <motion.svg
      className="wi-constellation"
      viewBox="0 0 700 320"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduce ? 0.01 : 1.2, delay: reduce ? 0 : 2.6 }}
    >
      <motion.path
        d={path}
        fill="none"
        stroke="#D8BD91"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduce ? 0.01 : 2.2, delay: reduce ? 0 : 2.8, ease: 'easeInOut' }}
      />
      {POINTS.map((p, i) => (
        <motion.g key={`${p.x}-${p.y}`}>
          <motion.circle
            cx={p.x}
            cy={p.y}
            r="8"
            fill="#D8BD91"
            opacity="0.12"
            initial={reduce ? { opacity: 0.12 } : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 0.12, scale: 1 }}
            transition={{ duration: reduce ? 0.01 : 0.5, delay: reduce ? 0 : 2.8 + i * 0.18 }}
          />
          <motion.circle
            cx={p.x}
            cy={p.y}
            r="2.2"
            fill="#F5EDF0"
            initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduce ? 0.01 : 0.45, delay: reduce ? 0 : 2.8 + i * 0.18 }}
          />
        </motion.g>
      ))}
    </motion.svg>
  );
}