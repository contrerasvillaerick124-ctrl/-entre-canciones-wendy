import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

/* Sobre lavanda con rama de lavanda detallada y sello con espiga. */
export function LavandaEnvelopeArt({ abierta, titulo = '' }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');

  const espiga = (cx: number, cy: number, escala: number, rot: number) => (
    <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${escala})`}>
      <path d="M0 26Q3 10 1-20" fill="none" stroke="#87947f" strokeWidth="1.2" strokeLinecap="round" />
      {Array.from({ length: 9 }).map((_, i) => {
        const y = -18 + i * 4.4;
        const x = i % 2 === 0 ? -2.6 : 3.2;
        return (
          <ellipse key={i} cx={x} cy={y} rx="2.2" ry="3.6" fill={i % 3 === 0 ? '#c5b0d4' : '#a78dbd'} transform={`rotate(${x < 0 ? -24 : 24} ${x} ${y})`} />
        );
      })}
      <ellipse cx="0" cy="-23" rx="2" ry="3.2" fill="#b7a0c9" />
    </g>
  );

  return (
    <svg className="envelope-art envelope-art--lavanda" data-open={abierta} viewBox="0 0 280 190" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-papel`} x1="0" y1="0" x2="0.9" y2="1">
          <stop stopColor="#f4eef8" />
          <stop offset="0.55" stopColor="#e9dff0" />
          <stop offset="1" stopColor="#dacbe5" />
        </linearGradient>
        <linearGradient id={`${id}-solapa`} x1="0" y1="0" x2="0.6" y2="1">
          <stop stopColor="#efe6f5" />
          <stop offset="1" stopColor="#d9c8e4" />
        </linearGradient>
        <radialGradient id={`${id}-cera`} cx="34%" cy="26%" r="76%">
          <stop stopColor="#dcc8e6" />
          <stop offset="0.62" stopColor="#c2a8d1" />
          <stop offset="1" stopColor="#a288b6" />
        </radialGradient>
        <filter id={`${id}-relieve`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="1.1" stdDeviation="1" floodColor="#343044" floodOpacity="0.26" />
        </filter>
      </defs>

      <path className="env-sombra" d="M22 50 140 24l118 26v112H22Z" />
      <path className="env-cuerpo" d="M22 50 140 76l118-26v112H22Z" fill={`url(#${id}-papel)`} />

      {/* Rama de lavanda detallada en la esquina inferior derecha */}
      <g className="lavanda-rama" filter={`url(#${id}-relieve)`}>
        <path d="M244 156q-20-24-36-58m18 32q-12-4-19-12m22 20q10-7 13-16m-18 2q-10-6-14-14" fill="none" stroke="#87947f" strokeOpacity="0.85" strokeWidth="1.3" strokeLinecap="round" />
        <ellipse cx="229" cy="142" rx="9" ry="3.4" fill="#a7b09b" transform="rotate(-40 229 142)" />
        <ellipse cx="241" cy="129" rx="8" ry="3.2" fill="#93a086" transform="rotate(18 241 129)" />
        {espiga(214, 102, 1.05, -22)}
        {espiga(230, 112, 0.85, -4)}
        {espiga(242, 124, 0.72, 18)}
      </g>

      <path className="env-lado env-lado--izq" d="M22 50 140 122 22 162Z" fill="#eae0f2" />
      <path className="env-lado env-lado--der" d="M258 50 140 122 258 162Z" fill="#f1e9f7" />
      <path className="env-bolsillo" d="M24 162 140 87 256 162Z" fill="#dccde8" />

      <path className="env-hoja" d="M58 54h164v82H58z" />
      <g className="env-solapa-grupo">
        <path className="env-solapa" d="M22 50 140 112 258 50 140 24Z" fill={`url(#${id}-solapa)`} />
        <path className="env-solapa-linea" d="m37 51 103 51L243 51" />
      </g>

      {/* Sello con espiga de lavanda */}
      <g className="env-sello lavanda-sello" transform="translate(140 83)" filter={`url(#${id}-relieve)`}>
        <circle r="19" fill={`url(#${id}-cera)`} stroke="#9a84ae" strokeWidth="0.9" />
        <g className="lavanda-sello-espiga">{espiga(0, 3, 0.62, 0)}</g>
        <g className="lavanda-sello-espiga lavanda-sello-espiga--b">{espiga(-6, 4, 0.5, -26)}</g>
        <g className="lavanda-sello-espiga lavanda-sello-espiga--c">{espiga(6, 4, 0.5, 26)}</g>
      </g>
      {titulo && <title>{titulo}</title>}
    </svg>
  );
}
