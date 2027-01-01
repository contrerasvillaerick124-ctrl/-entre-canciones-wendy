import { motion, useReducedMotion } from 'framer-motion';

export function Mountains() {
  const reduce = useReducedMotion();
  const appear = (delay: number, y = 24) =>
    reduce
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="wi-mountains" aria-hidden="true">
      <motion.svg className="wi-mountains__svg wi-mountains__svg--far" viewBox="0 0 1440 320" preserveAspectRatio="none" {...appear(1.6, 18)}>
        <path d="M0 320 L0 190 L90 145 L180 175 L320 108 L430 160 L560 92 L700 148 L840 86 L980 150 L1120 100 L1240 156 L1360 120 L1440 145 L1440 320 Z" fill="#4A3F62" opacity="0.78" />
      </motion.svg>

      <motion.svg className="wi-mountains__svg wi-mountains__svg--mid" viewBox="0 0 1440 320" preserveAspectRatio="none" {...appear(1.9, 22)}>
        <path d="M0 320 L0 235 L120 188 L260 220 L390 140 L540 198 L660 126 L800 190 L940 130 L1080 196 L1200 148 L1330 200 L1440 176 L1440 320 Z" fill="#372D4B" opacity="0.92" />
      </motion.svg>

      <motion.svg className="wi-mountains__svg wi-mountains__svg--near" viewBox="0 0 1440 320" preserveAspectRatio="none" {...appear(2.2, 26)}>
        <path d="M0 320 L0 272 L90 242 L180 262 L300 214 L420 252 L560 206 L680 246 L820 202 L960 246 L1100 214 L1220 254 L1340 228 L1440 248 L1440 320 Z" fill="#252038" />
        <g fill="#1E1A2E">
          <path d="M40 320 L55 276 L70 320 Z M82 320 L104 258 L126 320 Z M150 320 L170 272 L190 320 Z" />
          <path d="M1180 320 L1202 266 L1224 320 Z M1250 320 L1270 280 L1290 320 Z M1320 320 L1342 262 L1364 320 Z" />
        </g>
        <g fill="#89769E" opacity="0.75">
          <circle cx="104" cy="292" r="2.2" />
          <circle cx="112" cy="286" r="1.8" />
          <circle cx="120" cy="294" r="2" />
          <circle cx="1270" cy="292" r="2.1" />
          <circle cx="1278" cy="286" r="1.7" />
          <circle cx="1286" cy="294" r="2" />
        </g>
        <g fill="#D8BD91" opacity="0.8">
          <circle className="wi-firefly" cx="220" cy="250" r="1.6" />
          <circle className="wi-firefly wi-firefly--b" cx="640" cy="236" r="1.4" />
          <circle className="wi-firefly wi-firefly--c" cx="1080" cy="248" r="1.5" />
          <circle className="wi-firefly" cx="1260" cy="232" r="1.2" />
        </g>
      </motion.svg>
    </div>
  );
}