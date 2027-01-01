import { useId } from 'react';

interface DecorProps {
  className?: string;
}

/* Rama de lirios lilas para las esquinas de la hoja interior. */
export function LirioRamaCarta({ className }: DecorProps) {
  const id = useId().replaceAll(':', '');
  const petalo = `${id}-petalo`;
  const hoja = `${id}-hoja`;
  const flor = (cx: number, cy: number, escala: number, rot: number, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      {[0, 60, 120, 180, 240, 300].map((angulo) => (
        <g key={angulo} transform={`rotate(${angulo})`}>
          <path
            d="M0 1 C-8 -3 -12 -12 -7.5 -21 C-5 -27 -1.5 -31 0 -33 C1.5 -31 5 -27 7.5 -21 C12 -12 8 -3 0 1 Z"
            fill={`url(#${petalo})`}
            stroke="#b7a3cc"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          <path d="M0 -4 C-1 -11 -1.5 -17 0 -27" fill="none" stroke="#9e84b9" strokeWidth="0.45" opacity="0.5" />
        </g>
      ))}
      <circle r="2.4" fill="#f4ecfa" stroke="#86709e" strokeWidth="0.45" />
      <path
        d="M0 0 C-4 -3 -8 -4 -10 -2 M0 0 C4 -3 8 -4 10 -2 M0 0 C-3 2 -6 5 -6 7 M0 0 C3 2 6 5 6 7 M0 0 C0 -5 1 -8 3 -10"
        fill="none"
        stroke="#8b73a3"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
    </g>
  );

  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={petalo} x1="0" y1="0" x2="0.3" y2="1">
          <stop stopColor="#FFFDFB" />
          <stop offset="0.5" stopColor="#EFE6F6" />
          <stop offset="1" stopColor="#CFBCE2" />
        </linearGradient>
        <linearGradient id={hoja} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#B4BDA6" />
          <stop offset="1" stopColor="#8e9a83" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#78846f" strokeWidth="1.5" strokeLinecap="round">
        <path d="M14 114 C30 96 42 76 46 54" />
        <path d="M22 114 C44 102 64 88 82 72" strokeWidth="1.2" />
      </g>
      <g>
        <path d="M30 99 C17 92 9 78 8 65 C21 70 30 82 30 99 Z" fill={`url(#${hoja})`} stroke="#6f7c67" strokeWidth="0.6" />
        <path d="M36 86 C49 81 62 69 67 56 C55 59 43 70 36 86 Z" fill={`url(#${hoja})`} stroke="#6f7c67" strokeWidth="0.6" />
        <path d="M52 108 C67 107 82 99 92 88 C79 86 64 94 52 108 Z" fill={`url(#${hoja})`} stroke="#6f7c67" strokeWidth="0.6" />
        <path d="M60 96 C66 82 78 73 91 69 C87 82 76 93 60 96 Z" fill={`url(#${hoja})`} stroke="#6f7c67" strokeWidth="0.55" />
      </g>
      {flor(46, 54, 0.6, -10, 'a')}
      {flor(82, 72, 0.44, 14, 'b')}
      <g transform="translate(59 91) rotate(-18)">
        <path
          d="M0 0 C-5 -6 -4 -15 0 -21 C4 -15 5 -6 0 0 Z"
          fill={`url(#${petalo})`}
          stroke="#b7a3cc"
          strokeWidth="0.5"
        />
        <path d="M0 -2 C-1 -8 -0.6 -15 0 -19 M-1 -1 C-4 -4 -4.6 -8 -3.6 -12 M1 -1 C4 -4 4.6 -8 3.6 -12" fill="none" stroke="#78846f" strokeWidth="0.65" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/* Ramo de rosas coral vintage para las esquinas de la hoja interior. */
export function RosaRamaCarta({ className }: DecorProps) {
  const id = useId().replaceAll(':', '');
  const ext = `${id}-ext`;
  const med = `${id}-med`;
  const int = `${id}-int`;
  const hoja = `${id}-hoja`;

  const rosa = (cx: number, cy: number, escala: number, rot: number, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      {[0, 51, 102, 154, 205, 257, 309].map((angulo, indice) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 -8.5) scale(${indice % 2 ? 0.96 : 1.02})`}>
          <path
            d="M0 8 C-13 7 -18 -3 -14 -12 C-11 -19 -4 -22 0 -20 C4 -22 11 -19 14 -12 C18 -3 13 7 0 8 Z"
            fill={`url(#${ext})`}
            stroke="#B94D61"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
          <path d="M-11 2 C-6 7 6 7 11 2 C8 8 2 10 0 10 C-3 10 -8 7 -11 2 Z" fill="#B94D61" opacity="0.14" />
        </g>
      ))}
      {[18, 90, 162, 234, 306].map((angulo) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 -4.5)`}>
          <path
            d="M0 6 C-10 5 -14 -3 -10.5 -10 C-8 -15 -3 -17 0 -15.5 C3 -17 8 -15 10.5 -10 C14 -3 10 5 0 6 Z"
            fill={`url(#${med})`}
            stroke="#B94D61"
            strokeWidth="0.52"
          />
        </g>
      ))}
      {[0, 90, 180, 270].map((angulo) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 -2) scale(0.62)`}>
          <path
            d="M0 5 C-8 4 -11 -2 -8 -8 C-6 -12 -2 -13 0 -12 C2 -13 6 -12 8 -8 C11 -2 8 4 0 5 Z"
            fill={`url(#${int})`}
            stroke="#B94D61"
            strokeWidth="0.5"
          />
        </g>
      ))}
      <circle r="4.6" fill={`url(#${int})`} stroke="#B94D61" strokeWidth="0.5" />
      <path d="M-2.6 0.4 C-2.7 -2.2 -0.2 -3.6 1.9 -2.9 C3.8 -2.3 4.5 0.3 3.1 2.1 C1.7 3.7 -1 3.6 -2.1 2.1" fill="none" stroke="#B94D61" strokeWidth="0.55" strokeLinecap="round" />
    </g>
  );

  const hojaRama = (x: number, y: number, rot: number, escala: number) => (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path d="M0 0 C7 -10 19 -13 30 -9 C25 3 12 10 0 0 Z" fill={`url(#${hoja})`} stroke="#6f7c57" strokeWidth="0.5" />
      <path d="M2 -1 C10 -4 18 -6 27 -8" fill="none" stroke="#6f7c57" strokeWidth="0.4" opacity="0.6" />
    </g>
  );

  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={ext} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#F7B5B9" />
          <stop offset="0.55" stopColor="#EE818C" />
          <stop offset="1" stopColor="#DE6474" />
        </linearGradient>
        <linearGradient id={med} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FBC9CA" />
          <stop offset="0.6" stopColor="#F19AA1" />
          <stop offset="1" stopColor="#E47884" />
        </linearGradient>
        <linearGradient id={int} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FDE0DC" />
          <stop offset="0.6" stopColor="#F5B0B2" />
          <stop offset="1" stopColor="#EC8E96" />
        </linearGradient>
        <linearGradient id={hoja} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#B3BF8B" />
          <stop offset="1" stopColor="#96A573" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#7f8d62" strokeWidth="1.4" strokeLinecap="round">
        <path d="M14 114 C26 96 34 78 36 58" />
        <path d="M22 114 C42 104 58 92 72 78" strokeWidth="1.1" />
      </g>
      {hojaRama(27, 94, -145, 0.62)}
      {hojaRama(38, 82, -55, 0.55)}
      {hojaRama(55, 99, -18, 0.5)}
      {hojaRama(36, 104, 160, 0.48)}
      {hojaRama(72, 78, -78, 0.42)}
      {rosa(46, 68, 0.82, -8, 'a')}
      {rosa(78, 92, 0.48, 24, 'b')}
      <g transform="translate(26 108) rotate(-12)">
        <path d="M0 4 C-5 0 -6 -6 -3 -11 C-1 -14 1 -14 2 -12 C4 -13 6 -10 6 -6 C6 -1 4 2 0 4 Z" fill={`url(#${med})`} stroke="#B94D61" strokeWidth="0.48" />
        <path d="M-1 5 C-6 5 -8 2 -8 -1 C-5 0 -2 2 0 4 Z M1 5 C5 5 8 3 9 0 C6 0 3 2 0 4 Z" fill="#89966A" stroke="#6f7c57" strokeWidth="0.4" />
      </g>
    </svg>
  );
}

/* Rama de tulipanes azules con hojas de eucalipto para la hoja interior. */
export function TulipanRamaCarta({ className }: DecorProps) {
  const id = useId().replaceAll(':', '');
  const petalo = `${id}-petalo`;
  const petaloClaro = `${id}-petalo-claro`;
  const petaloHondo = `${id}-petalo-hondo`;
  const hoja = `${id}-hoja`;
  const hojaOscura = `${id}-hoja-oscura`;

  const tulipan = (cx: number, cy: number, escala: number, rot: number, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      <path
        d="M0 3 C-8 2 -15 -6 -16 -18 C-17 -26 -13 -33 -8 -32 C-4 -29 -1 -18 -1 -5 Z"
        fill={`url(#${petaloClaro})`}
        stroke="#486788"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path
        d="M0 3 C8 2 15 -6 16 -18 C17 -26 13 -33 8 -32 C4 -29 1 -18 1 -5 Z"
        fill={`url(#${petaloHondo})`}
        stroke="#3c5878"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path
        d="M0 4 C-6 -3 -8 -17 -4 -28 C-2 -34 1 -37 3 -33 C7 -24 6 -10 0 4 Z"
        fill={`url(#${petalo})`}
        stroke="#486788"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path d="M0 0 C-1 -9 -1 -20 1 -28" fill="none" stroke="#39587b" strokeWidth="0.4" opacity="0.5" />
      <path
        d="M0 3 C-5 4 -8 8 -7 12 C-4 10 -1 7 0 4 Z M0 3 C5 4 8 8 7 12 C4 10 1 7 0 4 Z"
        fill={`url(#${hojaOscura})`}
        stroke="#5f7769"
        strokeWidth="0.35"
      />
    </g>
  );

  const eucalipto = (cx: number, cy: number, rot: number, escala: number, fill: string, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      <ellipse rx="6.2" ry="10.2" fill={fill} stroke="#6C857A" strokeWidth="0.45" />
      <path d="M0 -8 L0 8" fill="none" stroke="#6C857A" strokeWidth="0.38" opacity="0.55" />
    </g>
  );

  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={petalo} x1="0" y1="0" x2="0.4" y2="1">
          <stop stopColor="#A9C3DD" />
          <stop offset="0.55" stopColor="#7596BA" />
          <stop offset="1" stopColor="#4F7097" />
        </linearGradient>
        <linearGradient id={petaloClaro} x1="0" y1="0" x2="0.4" y2="1">
          <stop stopColor="#D6E3F0" />
          <stop offset="0.55" stopColor="#A8C1DB" />
          <stop offset="1" stopColor="#7E9DBF" />
        </linearGradient>
        <linearGradient id={petaloHondo} x1="0" y1="0" x2="0.4" y2="1">
          <stop stopColor="#8BAACB" />
          <stop offset="0.55" stopColor="#5E80A8" />
          <stop offset="1" stopColor="#3F5F85" />
        </linearGradient>
        <linearGradient id={hoja} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#A7B8A9" />
          <stop offset="1" stopColor="#8A9F92" />
        </linearGradient>
        <linearGradient id={hojaOscura} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#82998C" />
          <stop offset="1" stopColor="#6C857A" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#78877b" strokeWidth="1.4" strokeLinecap="round">
        <path d="M14 114 C24 96 34 78 40 64" />
        <path d="M22 114 C42 102 58 91 72 80" strokeWidth="1.15" />
        <path d="M54 98 C66 98 76 96 84 93" strokeWidth="0.9" />
      </g>
      {eucalipto(25, 94, -46, 0.92, `url(#${hoja})`, 'e1')}
      {eucalipto(29, 81, 26, 0.84, `url(#${hojaOscura})`, 'e2')}
      {eucalipto(47, 101, 58, 0.88, `url(#${hoja})`, 'e3')}
      {eucalipto(60, 88, -34, 0.8, `url(#${hojaOscura})`, 'e4')}
      {eucalipto(82, 104, 28, 0.72, `url(#${hoja})`, 'e5')}
      {eucalipto(70, 82, 64, 0.64, `url(#${hojaOscura})`, 'e6')}
      {tulipan(40, 60, 0.74, -7, 't1')}
      {tulipan(74, 78, 0.46, 13, 't2')}
      <g transform="translate(89 92) rotate(28) scale(0.56)">
        <path d="M0 3 C-6 -2 -8 -13 -4 -23 C-2 -27 2 -27 4 -23 C8 -13 6 -2 0 3 Z" fill={`url(#${petaloClaro})`} stroke="#486788" strokeWidth="0.45" />
        <path d="M0 3 C-3 -4 -3 -15 0 -24 C3 -15 3 -4 0 3 Z" fill={`url(#${petalo})`} stroke="#486788" strokeWidth="0.35" />
        <path d="M0 3 C-4 2 -7 4 -7 8 C-4 7 -1 5 0 4 Z M0 3 C4 2 7 4 7 8 C4 7 1 5 0 4 Z" fill={`url(#${hojaOscura})`} stroke="#5f7769" strokeWidth="0.3" />
      </g>
    </svg>
  );
}

/* Flor de iris morado para la hoja interior. */
export function IrisRamaCarta({ className }: DecorProps) {
  const id = useId().replaceAll(':', '');
  const estandar = `${id}-estandar`;
  const caida = `${id}-caida`;
  const caidaOscura = `${id}-caida-oscura`;
  const hoja = `${id}-hoja`;

  const flor = (cx: number, cy: number, escala: number, rot: number, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      {[-32, 32, 0].map((angulo, indice) => (
        <g key={angulo} transform={`rotate(${angulo}) scale(${indice === 2 ? 1.06 : 0.9})`}>
          <path
            d="M0 2 C-7 -6 -10 -19 -4 -29 C-1 -34 3 -34 6 -29 C11 -20 8 -6 0 2 Z"
            fill={`url(#${estandar})`}
            stroke="#2f1b46"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          <path d="M0 -4 C-1 -12 -1 -21 1 -28" fill="none" stroke="#e3d8ee" strokeWidth="0.45" opacity="0.5" />
        </g>
      ))}
      {[44, 0, -44].map((angulo, indice) => (
        <g key={angulo} transform={`rotate(${angulo})${indice === 1 ? ' scale(1.08)' : ''}`}>
          <path
            d="M0 1 C-8 1 -19 7 -22 17 C-24 25 -18 31 -11 28 C-5 25 -3 13 0 3 Z"
            fill={`url(#${indice === 1 ? caidaOscura : caida})`}
            stroke="#2a173f"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          <path d="M0 4 C-3 7 -6 12 -7 18 C-3 14 -1 8 0 4 Z" fill="#c6a057" opacity="0.88" />
        </g>
      ))}
      <circle r="1.6" fill="#c6a057" stroke="#2a173f" strokeWidth="0.4" />
    </g>
  );

  const hojaRama = (cx: number, cy: number, rot: number, escala: number, fill: string, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      <path d="M0 0 C-4 -14 -2 -34 4 -48 C8 -34 7 -12 0 0 Z" fill={fill} stroke="#3f5040" strokeWidth="0.45" strokeLinejoin="round" />
      <path d="M1 -4 C0 -16 1 -30 4 -43" fill="none" stroke="#3f5040" strokeWidth="0.4" opacity="0.6" />
    </g>
  );

  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={estandar} x1="0.2" y1="1" x2="0.8" y2="0">
          <stop stopColor="#4A2870" />
          <stop offset="0.55" stopColor="#7B4CA0" />
          <stop offset="1" stopColor="#B79AD2" />
        </linearGradient>
        <linearGradient id={caida} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#7A4A9F" />
          <stop offset="0.55" stopColor="#59327E" />
          <stop offset="1" stopColor="#3A1E5B" />
        </linearGradient>
        <linearGradient id={caidaOscura} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#63398A" />
          <stop offset="0.55" stopColor="#452466" />
          <stop offset="1" stopColor="#2B1647" />
        </linearGradient>
        <linearGradient id={hoja} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#4f624c" />
          <stop offset="1" stopColor="#7b8d72" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#58684f" strokeWidth="1.4" strokeLinecap="round">
        <path d="M14 114 C24 96 34 78 42 62" />
        <path d="M22 114 C42 103 60 92 76 80" strokeWidth="1.15" />
        <path d="M58 98 C70 97 82 95 90 92" strokeWidth="0.9" />
      </g>
      {hojaRama(22, 104, -38, 0.72, `url(#${hoja})`, 'h1')}
      {hojaRama(30, 94, 30, 0.66, `url(#${hoja})`, 'h2')}
      {hojaRama(48, 102, 42, 0.68, `url(#${hoja})`, 'h3')}
      {hojaRama(62, 92, -30, 0.58, `url(#${hoja})`, 'h4')}
      {hojaRama(84, 100, 32, 0.56, `url(#${hoja})`, 'h5')}
      {flor(42, 58, 0.78, -8, 'f1')}
      {flor(78, 77, 0.46, 14, 'f2')}
      <g transform="translate(93 94) rotate(32) scale(0.56)">
        <path d="M0 4 C-5 -2 -6 -13 0 -22 C6 -13 5 -2 0 4 Z" fill={`url(#${estandar})`} stroke="#2f1b46" strokeWidth="0.45" />
        <path d="M0 4 C-3 -3 -2 -12 0 -19 C2 -12 3 -3 0 4 Z" fill={`url(#${caida})`} stroke="#2a173f" strokeWidth="0.38" />
        <path d="M0 5 C-5 3 -7 5 -7 9 C-3 8 -1 6 0 5 Z M0 5 C5 3 7 5 7 9 C3 8 1 6 0 5 Z" fill="#5c7058" stroke="#3f5040" strokeWidth="0.35" />
      </g>
    </svg>
  );
}

/* Girasol dorado con hojas de olivo para el centro inferior de la hoja interior. */
export function GirasolRamaCarta({ className }: DecorProps) {
  const id = useId().replaceAll(':', '');
  const petalo = `${id}-petalo`;
  const petaloInt = `${id}-petalo-int`;
  const centro = `${id}-centro`;
  const hoja = `${id}-hoja`;
  const hojaOscura = `${id}-hoja-oscura`;

  const semillas = [
    [-4.8, -2.8], [-1, -5.2], [3, -3.8], [5.1, -0.3], [3.6, 3.2],
    [0.2, 4.9], [-3.5, 3.3], [-5.3, 0.3], [-2.4, -1.5], [0.8, -2.5],
    [2.5, -0.1], [1.4, 2.1], [-1.3, 2], [-2.5, 0.4],
  ];

  return (
    <svg className={className} viewBox="0 0 160 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={petalo} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#F7D76C" />
          <stop offset="0.55" stopColor="#EAB73E" />
          <stop offset="1" stopColor="#CC9126" />
        </linearGradient>
        <linearGradient id={petaloInt} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#FCEBA8" />
          <stop offset="0.55" stopColor="#F3CB59" />
          <stop offset="1" stopColor="#DCA133" />
        </linearGradient>
        <radialGradient id={centro} cx="42%" cy="38%" r="68%">
          <stop stopColor="#9A6A33" />
          <stop offset="0.6" stopColor="#6F4724" />
          <stop offset="1" stopColor="#442811" />
        </radialGradient>
        <linearGradient id={hoja} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8A9A58" />
          <stop offset="1" stopColor="#5E6D3B" />
        </linearGradient>
        <linearGradient id={hojaOscura} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#707F47" />
          <stop offset="1" stopColor="#48562F" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#5b6a3d" strokeWidth="1.8" strokeLinecap="round">
        <path d="M80 70 C79 88 78 102 74 116" />
        <path d="M82 88 C92 92 102 96 110 100" strokeWidth="1.2" />
      </g>
      {Array.from({ length: 16 }, (_, i) => i * 22.5).map((angulo) => (
        <g key={angulo} transform={`translate(80 50) rotate(${angulo}) translate(0 -20) scale(0.64)`}>
          <path d="M0 7 C-7 4 -9 -6 -3.8 -17 C-1.8 -21 1.4 -21.2 3.6 -17.5 C9.4 -7 7.4 4 0 7 Z" fill={`url(#${petalo})`} stroke="#966a1d" strokeWidth="0.5" strokeLinejoin="round" />
        </g>
      ))}
      {Array.from({ length: 12 }, (_, i) => i * 30 + 15).map((angulo) => (
        <g key={angulo} transform={`translate(80 50) rotate(${angulo}) translate(0 -13.5) scale(0.52)`}>
          <path d="M0 7 C-6.6 4 -8.4 -6 -3.4 -16 C-1.6 -19.6 1.4 -19.8 3.2 -16.4 C8.4 -6.6 6.6 3.6 0 7 Z" fill={`url(#${petaloInt})`} stroke="#A87620" strokeWidth="0.5" strokeLinejoin="round" />
        </g>
      ))}
      <circle cx="80" cy="50" r="9.4" fill={`url(#${centro})`} stroke="#4A2B13" strokeWidth="0.7" />
      <circle cx="80" cy="50" r="7" fill="none" stroke="#C6964A" strokeWidth="0.45" opacity="0.6" />
      {semillas.map(([cx, cy], indice) => (
        <circle key={indice} cx={80 + cx} cy={50 + cy} r="0.85" fill={indice % 2 ? '#C9975A' : '#3a2210'} opacity="0.9" />
      ))}
      <g transform="translate(72 96) rotate(-152) scale(0.7)">
        <path d="M0 0 C8 -12 24 -16 38 -8 C32 5 15 12 0 0 Z" fill={`url(#${hoja})`} stroke="#3f4a26" strokeWidth="0.5" />
        <path d="M2 -1 C14 -5 24 -7 35 -8 M10 -4 C13 -1 17 1 22 3 M18 -6 C22 -4 26 -2 30 1" fill="none" stroke="#3f4a26" strokeWidth="0.4" opacity="0.6" strokeLinecap="round" />
      </g>
      <g transform="translate(82 92) rotate(-26) scale(0.66)">
        <path d="M0 0 C8 -12 24 -16 38 -8 C32 5 15 12 0 0 Z" fill={`url(#${hojaOscura})`} stroke="#3f4a26" strokeWidth="0.5" />
        <path d="M2 -1 C14 -5 24 -7 35 -8 M10 -4 C13 -1 17 1 22 3 M18 -6 C22 -4 26 -2 30 1" fill="none" stroke="#3f4a26" strokeWidth="0.4" opacity="0.6" strokeLinecap="round" />
      </g>
      <g transform="translate(106 100) rotate(28) scale(0.52)">
        <path d="M0 4 C-6 0 -7 -9 -3 -16 C-1 -19.5 2 -19.5 4 -16 C8 -9 6 0 0 4 Z" fill={`url(#${petaloInt})`} stroke="#966a1d" strokeWidth="0.45" />
        <path d="M0 4 C-4 2 -6 4 -6 8 C-3 7 -1 5 0 4 Z M0 4 C4 2 6 4 6 8 C3 7 1 5 0 4 Z" fill={`url(#${hojaOscura})`} stroke="#3f4a26" strokeWidth="0.38" />
      </g>
    </svg>
  );
}

/* Rosa roja carmesi con hojas verde bosque para la esquina de la hoja interior. */
export function CarmesiRamaCarta({ className }: DecorProps) {
  const id = useId().replaceAll(':', '');
  const ext = `${id}-ext`;
  const med = `${id}-med`;
  const int = `${id}-int`;
  const core = `${id}-core`;
  const hoja = `${id}-hoja`;
  const hojaOscura = `${id}-hoja-oscura`;

  const rosa = (cx: number, cy: number, escala: number, rot: number, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angulo, indice) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 ${indice % 2 ? -11.6 : -10.8})`}>
          <path
            d="M0 10 C-14 9 -19.5 -2 -16 -12 C-12 -20.5 -4 -24 0 -21.5 C4 -24 12 -20.5 16 -12 C19.5 -2 14 9 0 10 Z"
            fill={`url(#${ext})`}
            stroke="#4f0916"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
        </g>
      ))}
      {[22, 82, 142, 202, 262, 322].map((angulo) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 -6.5)`}>
          <path
            d="M0 8 C-12 7 -17 -2.5 -13 -11 C-9 -18 -3 -20 0 -17.5 C3 -20 9 -18 13 -11 C17 -2.5 12 7 0 8 Z"
            fill={`url(#${med})`}
            stroke="#5c0b19"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />
        </g>
      ))}
      {[54, 126, 198, 270, 342].map((angulo) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 -3.4) scale(0.74)`}>
          <path
            d="M0 8 C-10.5 7 -14.8 -2 -11 -10 C-7.6 -15.4 -2.2 -16.8 0 -14.8 C2.2 -16.8 7.6 -15.4 11 -10 C14.8 -2 10.5 7 0 8 Z"
            fill={`url(#${int})`}
            stroke="#690d1d"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />
        </g>
      ))}
      <circle r="5.4" fill={`url(#${core})`} stroke="#470813" strokeWidth="0.6" />
      <path
        d="M-3 0.4 C-3.1 -2.6 -0.2 -4.2 2.2 -3.3 C4.4 -2.6 5.2 0.4 3.6 2.5 C2 4.3 -1.3 4.1 -2.5 2.4"
        fill="none"
        stroke="#E87B86"
        strokeWidth="0.6"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );

  const hojaRama = (cx: number, cy: number, rot: number, escala: number, fill: string, key: string) => (
    <g key={key} transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      <path d="M0 0 C10 -11 24 -15 36 -10 C30 4 15 13 0 0 Z" fill={`url(#${fill})`} stroke="#223522" strokeWidth="0.5" strokeLinejoin="round" />
      <path d="M3 -1 C14 -5 24 -8 33 -10 M10 -4 C14 -1 18 1 22 3 M17 -6 C21 -4 25 -2 28 1" fill="none" stroke="#223522" strokeWidth="0.4" opacity="0.65" strokeLinecap="round" />
    </g>
  );

  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={ext} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#CE2440" />
          <stop offset="0.55" stopColor="#A5112A" />
          <stop offset="1" stopColor="#7C0B1E" />
        </linearGradient>
        <linearGradient id={med} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#E03E56" />
          <stop offset="0.55" stopColor="#BD1733" />
          <stop offset="1" stopColor="#961027" />
        </linearGradient>
        <linearGradient id={int} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#ED6777" />
          <stop offset="0.55" stopColor="#D32C48" />
          <stop offset="1" stopColor="#A8122B" />
        </linearGradient>
        <linearGradient id={core} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#A8142D" />
          <stop offset="1" stopColor="#5A0817" />
        </linearGradient>
        <linearGradient id={hoja} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#5A7554" />
          <stop offset="1" stopColor="#2F4A34" />
        </linearGradient>
        <linearGradient id={hojaOscura} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#486343" />
          <stop offset="1" stopColor="#243A29" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#33492f" strokeWidth="1.5" strokeLinecap="round">
        <path d="M14 114 C24 96 34 78 44 64" />
        <path d="M22 114 C42 103 62 92 80 78" strokeWidth="1.2" />
      </g>
      {hojaRama(26, 96, -142, 0.64, hoja, 'h1')}
      {hojaRama(36, 86, -38, 0.58, hoja, 'h2')}
      {hojaRama(52, 98, -18, 0.6, hojaOscura, 'h3')}
      {hojaRama(74, 84, -76, 0.52, hojaOscura, 'h4')}
      {hojaRama(62, 104, 156, 0.5, hoja, 'h5')}
      {rosa(47, 67, 0.68, -8, 'r1')}
      <g transform="translate(86 88) rotate(26) scale(0.62)">
        <path d="M0 5 C-7 0 -9 -10 -4 -18 C-2 -22 2 -22 4 -18 C9 -10 7 0 0 5 Z" fill={`url(#${med})`} stroke="#5c0b19" strokeWidth="0.5" />
        <path d="M0 5 C-4 -1 -4 -10 -1 -17 C2 -10 2 -1 0 5 Z" fill={`url(#${ext})`} stroke="#4f0916" strokeWidth="0.4" />
        <path d="M0 5 C-6 3 -9 5 -9 10 C-4 9 -1 7 0 6 Z M0 5 C6 3 9 5 9 10 C4 9 1 7 0 6 Z" fill={`url(#${hojaOscura})`} stroke="#223522" strokeWidth="0.4" />
      </g>
    </svg>
  );
}
