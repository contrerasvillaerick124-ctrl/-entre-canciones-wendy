import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

/* Sobre blanco rosado con ramas de cerezo y pétalos; sello de flor de cerezo de 5 pétalos. */
export function CerezoEnvelopeArt({ abierta }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');

  const flor = (cx: number, cy: number, escala: number, rot: number) => (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 0Q-6-7 0-13 6-7 0 0Z" fill="#fbe7ea" stroke="#e8c3cb" strokeWidth="0.6" />
          <path d="M0-6.2V-10" stroke="#e2b6c0" strokeWidth="0.8" strokeLinecap="round" />
        </g>
      ))}
      <circle r="2" fill="#f3d6dc" />
      <circle r="0.9" fill="#d9a7b3" />
    </g>
  );

  const petalosCaen = [
    { cx: 96, cy: 124, rot: 24 },
    { cx: 118, cy: 142, rot: -36 },
    { cx: 210, cy: 132, rot: 48 },
    { cx: 236, cy: 118, rot: -14 },
    { cx: 74, cy: 106, rot: 68 },
    { cx: 196, cy: 150, rot: -58 },
  ];

  return (
    <svg className="envelope-art envelope-art--cerezo" data-open={abierta} viewBox="0 0 280 190" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-papel`} x1="0" y1="0" x2="0.9" y2="1">
          <stop stopColor="#fff7f8" />
          <stop offset="0.55" stopColor="#fbeef0" />
          <stop offset="1" stopColor="#f4dfe3" />
        </linearGradient>
        <linearGradient id={`${id}-solapa`} x1="0" y1="0" x2="0.6" y2="1">
          <stop stopColor="#fdf1f2" />
          <stop offset="1" stopColor="#efd5da" />
        </linearGradient>
        <radialGradient id={`${id}-cera`} cx="35%" cy="26%" r="76%">
          <stop stopColor="#f5dde2" />
          <stop offset="0.6" stopColor="#e2b7c2" />
          <stop offset="1" stopColor="#c2929f" />
        </radialGradient>
        <filter id={`${id}-relieve`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="1.1" stdDeviation="1" floodColor="#343044" floodOpacity="0.24" />
        </filter>
      </defs>

      <path className="env-sombra" d="M22 50 140 24l118 26v112H22Z" />
      <path className="env-cuerpo" d="M22 50 140 76l118-26v112H22Z" fill={`url(#${id}-papel)`} />

      {/* Ramas de cerezo y flores */}
      <g filter={`url(#${id}-relieve)`}>
        <path d="M28 158q22-16 42-38m-22 22q4-18 2-30m16 14q18-2 30-12" fill="none" stroke="#a48d86" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M252 160q-20-18-38-42m16 22q-2-16 4-30" fill="none" stroke="#a48d86" strokeWidth="1.5" strokeLinecap="round" />
        {flor(62, 122, 1.05, -18)}
        {flor(42, 146, 0.8, 12)}
        {flor(84, 138, 0.68, 32)}
        {flor(228, 132, 0.95, 8)}
        {flor(204, 152, 0.72, -22)}
        {flor(242, 112, 0.6, 18)}
      </g>

      {/* Pétalos que caen al abrir */}
      <g className="cerezo-petalos">
        {petalosCaen.map((p, i) => (
          <path
            key={i}
            className={`cerezo-petalo cerezo-petalo--${i + 1}`}
            d="M0 0Q4-4 7-2 5 3 0 0Z"
            fill="#f3d6dc"
            stroke="#e3bcc6"
            strokeWidth="0.5"
            transform={`translate(${p.cx} ${p.cy}) rotate(${p.rot})`}
          />
        ))}
      </g>

      <path className="env-lado env-lado--izq" d="M22 50 140 122 22 162Z" fill="#f7e6e9" />
      <path className="env-lado env-lado--der" d="M258 50 140 122 258 162Z" fill="#fdf2f3" />
      <path className="env-bolsillo" d="M24 162 140 87 256 162Z" fill="#f2dce0" />

      <path className="env-hoja" d="M58 54h164v82H58z" />
      <g className="env-solapa-grupo">
        <path className="env-solapa" d="M22 50 140 112 258 50 140 24Z" fill={`url(#${id}-solapa)`} />
        <path className="env-solapa-linea" d="m37 51 103 51L243 51" />
      </g>

      {/* Sello con flor de cerezo de 5 pétalos */}
      <g className="env-sello cerezo-sello" transform="translate(140 83)" filter={`url(#${id}-relieve)`}>
        <circle r="19" fill={`url(#${id}-cera)`} stroke="#b18b96" strokeWidth="0.9" />
        <g className="cerezo-sello-flor">
          {[0, 72, 144, 216, 288].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M0 0Q-5.6-6.6 0-11.8 5.6-6.6 0 0Z" fill="#fffdf8" stroke="#e8cdd3" strokeWidth="0.6" />
              <path d="M0-5.6V-9" stroke="#e2b6c0" strokeWidth="0.8" strokeLinecap="round" />
            </g>
          ))}
          <circle r="2.4" fill="#f1d3d9" />
          <circle r="1" fill="#c79aa6" />
        </g>
      </g>
    </svg>
  );
}
