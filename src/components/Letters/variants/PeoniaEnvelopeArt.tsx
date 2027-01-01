import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

/* Sobre rosa pálido con peonías voluminosas en capas y sello con peonía. */
export function PeoniaEnvelopeArt({ abierta }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');

  const petalosCapa = (radio: number, rx: number, ry: number, cantidad: number, rot: number, relleno: string) => (
    <g>
      {Array.from({ length: cantidad }, (_, i) => {
        const a = (360 / cantidad) * i + rot;
        return <ellipse key={a} cx="0" cy={-radio} rx={rx} ry={ry} fill={relleno} transform={`rotate(${a})`} />;
      })}
    </g>
  );

  return (
    <svg className="envelope-art envelope-art--peonia" data-open={abierta} viewBox="0 0 280 190" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-papel`} x1="0" y1="0" x2="0.9" y2="1">
          <stop stopColor="#fcf1f1" />
          <stop offset="0.55" stopColor="#f6e6e7" />
          <stop offset="1" stopColor="#ecd6d8" />
        </linearGradient>
        <linearGradient id={`${id}-solapa`} x1="0" y1="0" x2="0.6" y2="1">
          <stop stopColor="#f9e9e9" />
          <stop offset="1" stopColor="#e6cdd0" />
        </linearGradient>
        <radialGradient id={`${id}-cera`} cx="35%" cy="26%" r="76%">
          <stop stopColor="#f0d5dc" />
          <stop offset="0.6" stopColor="#daaab8" />
          <stop offset="1" stopColor="#bb8699" />
        </radialGradient>
        <radialGradient id={`${id}-capa1`} cx="50%" cy="30%" r="80%">
          <stop stopColor="#f6e2e5" />
          <stop offset="1" stopColor="#e3bcc5" />
        </radialGradient>
        <radialGradient id={`${id}-capa2`} cx="50%" cy="30%" r="80%">
          <stop stopColor="#f0d2d8" />
          <stop offset="1" stopColor="#d6a4b3" />
        </radialGradient>
        <radialGradient id={`${id}-capa3`} cx="50%" cy="30%" r="80%">
          <stop stopColor="#f8e8ea" />
          <stop offset="1" stopColor="#e2bac3" />
        </radialGradient>
        <filter id={`${id}-relieve`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="1.2" stdDeviation="1.1" floodColor="#343044" floodOpacity="0.24" />
        </filter>
      </defs>

      <path className="env-sombra" d="M22 50 140 24l118 26v112H22Z" />
      <path className="env-cuerpo" d="M22 50 140 76l118-26v112H22Z" fill={`url(#${id}-papel)`} />

      {/* Peonías voluminosas en capas, esquina inferior izquierda */}
      <g filter={`url(#${id}-relieve)`}>
        <g transform="translate(52 140) scale(0.9)">
          <path d="M6 10q-10 10-18 20m24-16q10 8 14 18" fill="none" stroke="#93a086" strokeWidth="1.3" strokeLinecap="round" />
          <ellipse cx="-12" cy="26" rx="11" ry="4" fill="#a3ae96" transform="rotate(26 -12 26)" />
          <ellipse cx="16" cy="22" rx="10" ry="3.6" fill="#93a086" transform="rotate(-28 16 22)" />
          <g className="peonia-capa peonia-capa--1" style={{ transformOrigin: '0px 0px' }}>
            {petalosCapa(15, 9.5, 11.5, 7, 0, `url(#${id}-capa1)`)}
          </g>
          <g className="peonia-capa peonia-capa--2" style={{ transformOrigin: '0px 0px' }}>
            {petalosCapa(9, 7.5, 9, 6, 26, `url(#${id}-capa2)`)}
          </g>
          <g className="peonia-capa peonia-capa--3" style={{ transformOrigin: '0px 0px' }}>
            {petalosCapa(4.5, 5.5, 6.5, 5, 12, `url(#${id}-capa3)`)}
            <circle r="3.4" fill="#d8b48f" />
          </g>
        </g>
        <g transform="translate(84 154) scale(0.56)">
          <g className="peonia-capa peonia-capa--1" style={{ transformOrigin: '0px 0px' }}>
            {petalosCapa(15, 9.5, 11.5, 7, 18, `url(#${id}-capa1)`)}
          </g>
          <g className="peonia-capa peonia-capa--2" style={{ transformOrigin: '0px 0px' }}>
            {petalosCapa(9, 7.5, 9, 6, 44, `url(#${id}-capa2)`)}
          </g>
          <g className="peonia-capa peonia-capa--3" style={{ transformOrigin: '0px 0px' }}>
            {petalosCapa(4.5, 5.5, 6.5, 5, 30, `url(#${id}-capa3)`)}
            <circle r="3.4" fill="#d8b48f" />
          </g>
        </g>
      </g>

      <path className="env-lado env-lado--izq" d="M22 50 140 122 22 162Z" fill="#f4e3e5" />
      <path className="env-lado env-lado--der" d="M258 50 140 122 258 162Z" fill="#fbf0f0" />
      <path className="env-bolsillo" d="M24 162 140 87 256 162Z" fill="#ecd7da" />

      <path className="env-hoja" d="M58 54h164v82H58z" />
      <g className="env-solapa-grupo">
        <path className="env-solapa" d="M22 50 140 112 258 50 140 24Z" fill={`url(#${id}-solapa)`} />
        <path className="env-solapa-linea" d="m37 51 103 51L243 51" />
      </g>

      {/* Sello con peonía en relieve */}
      <g className="env-sello peonia-sello" transform="translate(140 83)" filter={`url(#${id}-relieve)`}>
        <circle r="19" fill={`url(#${id}-cera)`} stroke="#a87f8f" strokeWidth="0.9" />
        <g className="peonia-sello-capa peonia-sello-capa--1" style={{ transformOrigin: '0px 0px' }}>
          {petalosCapa(9, 5.4, 6.6, 7, 0, '#f9ecee')}
        </g>
        <g className="peonia-sello-capa peonia-sello-capa--2" style={{ transformOrigin: '0px 0px' }}>
          {petalosCapa(5, 4.4, 5.4, 6, 28, '#f1d7dc')}
        </g>
        <g className="peonia-sello-capa peonia-sello-capa--3" style={{ transformOrigin: '0px 0px' }}>
          {petalosCapa(2.2, 3.2, 4, 5, 14, '#fffdf8')}
          <circle r="1.5" fill="#d8b48f" />
        </g>
      </g>
    </svg>
  );
}
