import { motion, useReducedMotion } from 'framer-motion';

export function Portal() {
  const reduce = useReducedMotion();
  const draw = (delay: number, duration = 1.4) =>
    reduce
      ? { initial: { pathLength: 1, opacity: 1 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration: 0.01 } }
      : { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 }, transition: { duration, delay, ease: 'easeInOut' as const } };

  return (
    <motion.svg className="wi-portal__svg" viewBox="0 0 320 420" role="presentation" aria-hidden="true">
      <defs>
        <linearGradient id="wi-portal-glow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5EDF0" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#DCC5CE" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#89769E" stopOpacity="0.25" />
        </linearGradient>
        <radialGradient id="wi-portal-inner" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#F5EDF0" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#DCC5CE" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#89769E" stopOpacity="0.05" />
        </radialGradient>
        <filter id="wi-portal-blur"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>

      <motion.ellipse cx="160" cy="220" rx="92" ry="140" fill="url(#wi-portal-inner)"
        initial={reduce ? { opacity: 0.9 } : { opacity: 0, scale: 0.7 }}
        animate={{ opacity: 0.95, scale: 1 }}
        transition={{ duration: reduce ? 0.01 : 1.2, delay: reduce ? 0 : 1.1 }}
        style={{ transformOrigin: '160px 220px' }}
      />
      <motion.ellipse cx="160" cy="220" rx="110" ry="160" fill="url(#wi-portal-glow)" filter="url(#wi-portal-blur)"
        initial={reduce ? { opacity: 0.35 } : { opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ duration: reduce ? 0.01 : 1.4, delay: reduce ? 0 : 1.0 }}
      />

      <motion.path d="M70 360 L70 170 A90 90 0 0 1 250 170 L250 360" fill="none" stroke="#D8BD91" strokeWidth="1.6" {...draw(0.1, 1.6)} />
      <motion.path d="M86 350 L86 175 A74 74 0 0 1 234 175 L234 350" fill="none" stroke="#C5B2D3" strokeWidth="0.9" opacity="0.8" {...draw(0.35, 1.4)} />
      <motion.path d="M70 360 L250 360" fill="none" stroke="#D8BD91" strokeWidth="1.2" {...draw(0.7, 0.6)} />

      <motion.g initial={reduce ? { opacity: 1 } : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0.01 : 0.8, delay: reduce ? 0 : 1.2 }}>
        <path d="M160 88 L163 95 L170 95 L164.5 99.5 L166.5 106.5 L160 102 L153.5 106.5 L155.5 99.5 L150 95 L157 95 Z" fill="#D8BD91" opacity="0.9" />
        <circle cx="110" cy="128" r="2" fill="#F5EDF0" opacity="0.9" />
        <circle cx="210" cy="128" r="2" fill="#F5EDF0" opacity="0.9" />
        <circle cx="92" cy="200" r="1.6" fill="#F5EDF0" opacity="0.7" />
        <circle cx="228" cy="200" r="1.6" fill="#F5EDF0" opacity="0.7" />
        <path d="M98 300 L102 296 L106 300 L102 304 Z" fill="#D8BD91" opacity="0.6" />
        <path d="M214 300 L218 296 L222 300 L218 304 Z" fill="#D8BD91" opacity="0.6" />
      </motion.g>
    </motion.svg>
  );
}
