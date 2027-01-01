/* Pinza de madera dibujada en SVG para sujetar cada Polaroid al hilo. */

import { useId } from 'react';

interface PhotoPinProps {
  className?: string;
}

export function PhotoPin({ className = '' }: PhotoPinProps) {
  const id = useId().replace(/:/g, '');
  const madera = `mem-madera-${id}`;

  return (
    <svg
      className={`mem-pin ${className}`}
      viewBox="0 0 28 46"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={madera} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e5cfae" />
          <stop offset="55%" stopColor="#d6b995" />
          <stop offset="100%" stopColor="#c4a37d" />
        </linearGradient>
      </defs>
      {/* Brazo posterior */}
      <path
        d="M14 6 Q14 2 18 2 L20 2 Q23 2 23 6 L22 39 Q22 44 18 44 L16 44 Q13 44 13 39 Z"
        fill="#c5a480"
        stroke="#a88765"
        strokeWidth="0.6"
      />
      {/* Brazo frontal */}
      <path
        d="M5 6 Q5 2 9 2 L11 2 Q14 2 14 6 L15 39 Q15 44 11 44 L9 44 Q6 44 6 39 Z"
        fill={`url(#${madera})`}
        stroke="#a88765"
        strokeWidth="0.6"
      />
      {/* Muelle metálico */}
      <path d="M5 21 H23" stroke="#8e857c" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M9 21 C11 18 17 24 19 21" fill="none" stroke="#6f6760" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}
