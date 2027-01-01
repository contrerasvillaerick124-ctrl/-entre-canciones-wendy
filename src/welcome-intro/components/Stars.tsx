import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WI_TEXT, WI_TIMINGS } from '../welcomeConfig';

type StarKind = 'tiny' | 'mid' | 'main' | 'cross';

interface StarDef {
  id: string;
  x: number;
  y: number;
  r: number;
  delay: number;
  kind: StarKind;
  word?: string;
}

const BASE_STARS: StarDef[] = [
  { id: 's1', x: 8, y: 12, r: 0.9, delay: 0.2, kind: 'tiny' },
  { id: 's2', x: 14, y: 24, r: 1.2, delay: 0.5, kind: 'mid' },
  { id: 's3', x: 22, y: 10, r: 1.8, delay: 0.8, kind: 'main', word: WI_TEXT.starWords[0] },
  { id: 's4', x: 30, y: 30, r: 0.8, delay: 0.3, kind: 'tiny' },
  { id: 's5', x: 38, y: 16, r: 1.3, delay: 1.1, kind: 'mid' },
  { id: 's6', x: 46, y: 8, r: 0.9, delay: 0.7, kind: 'tiny' },
  { id: 's7', x: 54, y: 22, r: 2.1, delay: 1.3, kind: 'cross', word: WI_TEXT.starWords[1] },
  { id: 's8', x: 61, y: 12, r: 1.1, delay: 0.4, kind: 'tiny' },
  { id: 's9', x: 69, y: 28, r: 1.4, delay: 1.0, kind: 'mid' },
  { id: 's10', x: 76, y: 9, r: 0.8, delay: 0.6, kind: 'tiny' },
  { id: 's11', x: 83, y: 20, r: 1.9, delay: 1.5, kind: 'main', word: WI_TEXT.starWords[2] },
  { id: 's12', x: 90, y: 11, r: 1.0, delay: 0.9, kind: 'tiny' },
  { id: 's13', x: 94, y: 32, r: 1.2, delay: 1.2, kind: 'mid' },
  { id: 's14', x: 11, y: 38, r: 0.7, delay: 0.45, kind: 'tiny' },
  { id: 's15', x: 18, y: 46, r: 1.3, delay: 1.4, kind: 'mid' },
  { id: 's16', x: 27, y: 42, r: 0.9, delay: 0.65, kind: 'tiny' },
  { id: 's17', x: 35, y: 52, r: 1.7, delay: 1.7, kind: 'cross' },
  { id: 's18', x: 44, y: 40, r: 0.8, delay: 0.35, kind: 'tiny' },
  { id: 's19', x: 58, y: 38, r: 1.1, delay: 1.0, kind: 'mid' },
  { id: 's20', x: 66, y: 48, r: 0.7, delay: 0.55, kind: 'tiny' },
  { id: 's21', x: 73, y: 40, r: 2.0, delay: 1.6, kind: 'main', word: WI_TEXT.starWords[3] },
  { id: 's22', x: 81, y: 50, r: 0.9, delay: 0.75, kind: 'tiny' },
  { id: 's23', x: 88, y: 42, r: 1.2, delay: 1.25, kind: 'mid' },
  { id: 's24', x: 6, y: 56, r: 0.8, delay: 0.5, kind: 'tiny' },
  { id: 's25', x: 49, y: 56, r: 0.9, delay: 0.85, kind: 'tiny' },
  { id: 's26', x: 92, y: 58, r: 1.4, delay: 1.35, kind: 'mid' },
  { id: 's27', x: 25, y: 20, r: 0.7, delay: 0.25, kind: 'tiny' },
  { id: 's28', x: 63, y: 32, r: 0.8, delay: 0.95, kind: 'tiny' },
  { id: 's29', x: 79, y: 34, r: 0.7, delay: 1.05, kind: 'tiny' },
  { id: 's30', x: 41, y: 26, r: 1.5, delay: 1.45, kind: 'cross' },
];

function StarGlyph({ star }: { star: StarDef }) {
  if (star.kind === 'cross') {
    const s = star.r * 2.2;
    return (
      <g>
        <circle cx={star.x} cy={star.y} r={star.r} fill="currentColor" />
        <path
          d={`M ${star.x} ${star.y - s} L ${star.x} ${star.y + s} M ${star.x - s} ${star.y} L ${star.x + s} ${star.y}`}
          stroke="currentColor"
          strokeWidth="0.35"
          strokeLinecap="round"
        />
      </g>
    );
  }
  return <circle cx={star.x} cy={star.y} r={star.r} fill="currentColor" />;
}

export function Stars() {
  const reduce = useReducedMotion();
  const [activeWord, setActiveWord] = useState<{ id: string; text: string } | null>(null);
  const stars = useMemo(() => BASE_STARS, []);

  const handleStarTap = (star: StarDef) => {
    if (!star.word) return;
    setActiveWord({ id: star.id, text: star.word });
    window.setTimeout(() => {
      setActiveWord((current) => (current?.id === star.id ? null : current));
    }, WI_TIMINGS.scene1StarWordsMs);
  };

  return (
    <div className="wi-stars" aria-hidden="true">
      <svg className="wi-stars__svg" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid slice" role="presentation">
        {stars.map((star) => (
          <motion.g
            key={star.id}
            className={`wi-star wi-star--${star.kind} ${star.word ? 'wi-star--interactive' : ''}`}
            initial={reduce ? { opacity: 0.8 } : { opacity: 0, scale: 0.4 }}
            animate={reduce ? { opacity: 0.85 } : { opacity: [0, 0.95, 0.75], scale: [0.4, 1, 1] }}
            transition={{ duration: reduce ? 0.01 : 1.1, delay: reduce ? 0 : 0.8 + star.delay * 0.25, ease: 'easeOut' }}
            style={{ transformOrigin: `${star.x}px ${star.y}px` }}
            onClick={() => handleStarTap(star)}
            onMouseEnter={() => handleStarTap(star)}
          >
            {star.kind === 'main' || star.kind === 'cross' ? (
              <circle cx={star.x} cy={star.y} r={star.r * 3.2} fill="currentColor" className="wi-star__halo" />
            ) : null}
            <StarGlyph star={star} />
          </motion.g>
        ))}
      </svg>
      {activeWord ? <span className="wi-star-word">{activeWord.text}</span> : null}
    </div>
  );
}