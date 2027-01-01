import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

interface PaletaIris {
  estandar: string;
  caida: string;
  caidaOscura: string;
  hoja: string;
  hojaOscura: string;
}

/* Flor de iris: tres petalos erguidos (estandartes) y tres caidos con barba dorada. */
function FlorIris({
  x,
  y,
  escala,
  rot,
  paleta,
}: {
  x: number;
  y: number;
  escala: number;
  rot: number;
  paleta: PaletaIris;
}) {
  const { estandar, caida, caidaOscura, hojaOscura } = paleta;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      {[-32, 32, 0].map((angulo, indice) => (
        <g key={angulo} transform={`rotate(${angulo}) scale(${indice === 2 ? 1.06 : 0.9})`}>
          <path
            d="M0 2 C-7 -6 -10 -19 -4 -29 C-1 -34 3 -34 6 -29 C11 -20 8 -6 0 2 Z"
            fill={`url(#${estandar})`}
            stroke="#2f1b46"
            strokeWidth="0.42"
            strokeLinejoin="round"
          />
          <path d="M0 -4 C-1 -12 -1 -21 1 -28" fill="none" stroke="#e3d8ee" strokeWidth="0.4" opacity="0.5" />
        </g>
      ))}
      {[44, 0, -44].map((angulo, indice) => (
        <g key={angulo} transform={`rotate(${angulo})${indice === 1 ? ' scale(1.08)' : ''}`}>
          <path
            d="M0 1 C-8 1 -19 7 -22 17 C-24 25 -18 31 -11 28 C-5 25 -3 13 0 3 Z"
            fill={`url(#${indice === 1 ? caidaOscura : caida})`}
            stroke="#2a173f"
            strokeWidth="0.42"
            strokeLinejoin="round"
          />
          <path d="M0 4 C-3 7 -6 12 -7 18 C-3 14 -1 8 0 4 Z" fill="#c6a057" opacity="0.9" />
          <path
            d="M-2 8 C-4 13 -6 18 -9 22 M2 8 C4 13 6 18 8 22 M0 9 V20"
            fill="none"
            stroke="#e6d9ef"
            strokeWidth="0.35"
            opacity="0.5"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle r="1.5" fill="#c6a057" stroke="#2a173f" strokeWidth="0.35" />
      <path
        d="M0 2 C-2 6 -3 10 -3 14 M0 2 C2 6 3 10 3 14"
        fill="none"
        stroke={`url(#${hojaOscura})`}
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </g>
  );
}

/* Capullo de iris envuelto por dos hojitas. */
function CapullIris({
  x,
  y,
  escala,
  rot,
  paleta,
}: {
  x: number;
  y: number;
  escala: number;
  rot: number;
  paleta: PaletaIris;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path
        d="M0 4 C-5 -2 -6 -13 0 -22 C6 -13 5 -2 0 4 Z"
        fill={`url(#${paleta.estandar})`}
        stroke="#2f1b46"
        strokeWidth="0.42"
      />
      <path
        d="M0 4 C-3 -3 -2 -12 0 -19 C2 -12 3 -3 0 4 Z"
        fill={`url(#${paleta.caida})`}
        stroke="#2a173f"
        strokeWidth="0.35"
        strokeOpacity="0.75"
      />
      <path
        d="M0 5 C-5 3 -7 5 -7 9 C-3 8 -1 6 0 5 Z M0 5 C5 3 7 5 7 9 C3 8 1 6 0 5 Z"
        fill={`url(#${paleta.hojaOscura})`}
        stroke="#3f4c3d"
        strokeWidth="0.35"
      />
    </g>
  );
}

/* Hoja en espada, propia del iris. */
function HojaIris({
  x,
  y,
  rot,
  escala,
  fill,
  borde,
}: {
  x: number;
  y: number;
  rot: number;
  escala: number;
  fill: string;
  borde: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path
        d="M0 0 C-4 -14 -2 -34 4 -48 C8 -34 7 -12 0 0 Z"
        fill={fill}
        stroke={borde}
        strokeWidth="0.42"
        strokeLinejoin="round"
      />
      <path d="M1 -4 C0 -16 1 -30 4 -43" fill="none" stroke={borde} strokeWidth="0.35" opacity="0.6" />
    </g>
  );
}

/* Sobre alargado de papel antiguo con solapa violeta profunda, iris morados y sello de lacre oscuro. */
export function IrisEnvelopeArt({ abierta, titulo }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  const papelId = `${id}-ir-papel`;
  const solapaId = `${id}-ir-solapa`;
  const bolsilloId = `${id}-ir-bolsillo`;
  const estandarId = `${id}-ir-estandar`;
  const caidaId = `${id}-ir-caida`;
  const caidaOscuraId = `${id}-ir-caida-oscura`;
  const hojaId = `${id}-ir-hoja`;
  const hojaOscuraId = `${id}-ir-hoja-oscura`;
  const ceraId = `${id}-ir-cera`;
  const relieveId = `${id}-ir-relieve`;
  const cintaId = `${id}-ir-cinta`;
  const granoId = `${id}-ir-grano`;
  const sombraSelloId = `${id}-ir-sombra-sello`;
  const relieveSombraId = `${id}-ir-relieve-sombra`;

  const paleta: PaletaIris = {
    estandar: estandarId,
    caida: caidaId,
    caidaOscura: caidaOscuraId,
    hoja: hojaId,
    hojaOscura: hojaOscuraId,
  };

  const hojas = [
    { x: -8, y: -18, rot: -36, escala: 0.95, fill: '#73866c', borde: '#4d5f49' },
    { x: -14, y: -32, rot: 32, escala: 0.86, fill: '#61745c', borde: '#42533f' },
    { x: -18, y: -44, rot: -28, escala: 0.72, fill: '#7d8f75', borde: '#4d5f49' },
    { x: 2, y: -2, rot: 42, escala: 0.9, fill: '#61745c', borde: '#42533f' },
    { x: -28, y: -40, rot: 64, escala: 0.64, fill: '#73866c', borde: '#4d5f49' },
  ];

  return (
    <svg
      className="envelope-art envelope-art--iris"
      data-open={abierta}
      viewBox="0 0 280 190"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={papelId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FBF8F1" />
          <stop offset="0.55" stopColor="#F4EEE3" />
          <stop offset="1" stopColor="#EAE1D2" />
        </linearGradient>
        <linearGradient id={solapaId} x1="0.12" y1="0" x2="0.88" y2="1">
          <stop stopColor="#6C418D" />
          <stop offset="0.48" stopColor="#4B2870" />
          <stop offset="1" stopColor="#311A50" />
        </linearGradient>
        <linearGradient id={bolsilloId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#F3EDF6" />
          <stop offset="1" stopColor="#E4DBEB" />
        </linearGradient>
        <linearGradient id={estandarId} x1="0.2" y1="1" x2="0.8" y2="0">
          <stop stopColor="#4A2870" />
          <stop offset="0.55" stopColor="#7B4CA0" />
          <stop offset="1" stopColor="#B79AD2" />
        </linearGradient>
        <linearGradient id={caidaId} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#7A4A9F" />
          <stop offset="0.55" stopColor="#59327E" />
          <stop offset="1" stopColor="#3A1E5B" />
        </linearGradient>
        <linearGradient id={caidaOscuraId} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#63398A" />
          <stop offset="0.55" stopColor="#452466" />
          <stop offset="1" stopColor="#2B1647" />
        </linearGradient>
        <linearGradient id={hojaId} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#52654f" />
          <stop offset="1" stopColor="#7C8D72" />
        </linearGradient>
        <linearGradient id={hojaOscuraId} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#3E5040" />
          <stop offset="1" stopColor="#66795f" />
        </linearGradient>
        <radialGradient id={ceraId} cx="34%" cy="26%" r="78%">
          <stop stopColor="#744796" />
          <stop offset="0.5" stopColor="#4A266C" />
          <stop offset="0.86" stopColor="#341850" />
          <stop offset="1" stopColor="#25103B" />
        </radialGradient>
        <linearGradient id={relieveId} x1="0" y1="0" x2="0.8" y2="1">
          <stop stopColor="#E6DAF2" />
          <stop offset="0.55" stopColor="#B79ED3" />
          <stop offset="1" stopColor="#8B6EAE" />
        </linearGradient>
        <linearGradient id={cintaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#7D52A2" />
          <stop offset="0.5" stopColor="#552F7A" />
          <stop offset="1" stopColor="#321A50" />
        </linearGradient>
        <filter id={granoId} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="23" result="ruido" />
          <feColorMatrix
            in="ruido"
            type="matrix"
            values="0 0 0 0 0.42  0 0 0 0 0.36  0 0 0 0 0.48  0 0 0 0 0.2 0"
          />
        </filter>
        <filter id={sombraSelloId} x="-35%" y="-40%" width="170%" height="190%">
          <feDropShadow dx="0" dy="1.7" stdDeviation="1.5" floodColor="#1b0d2c" floodOpacity="0.42" />
        </filter>
        <filter id={relieveSombraId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0.8" stdDeviation="0.45" floodColor="#190b2a" floodOpacity="0.5" />
        </filter>
      </defs>

      {titulo && <title>{titulo}</title>}

      {/* Sombra del sobre */}
      <rect x="19" y="60" width="252" height="112" rx="4" fill="#1d1230" opacity="0.11" />

      {/* Cuerpo de papel blanco antiguo */}
      <rect x="14" y="52" width="252" height="110" rx="3.5" fill={`url(#${papelId})`} />
      <rect x="14" y="52" width="252" height="110" rx="3.5" fill="#7d6b82" filter={`url(#${granoId})`} opacity="0.4" />

      {/* Bordes ornamentales en lavanda y violeta, con leves toques de dorado envejecido */}
      <rect x="19.5" y="57.5" width="241" height="99" rx="2" fill="none" stroke="#3F245C" strokeWidth="0.5" opacity="0.68" />
      <rect
        x="23"
        y="61"
        width="234"
        height="92"
        rx="1.6"
        fill="none"
        stroke="#D9CCE6"
        strokeWidth="0.45"
        strokeDasharray="0.5 2.3"
        strokeLinecap="round"
        opacity="0.95"
      />
      <g fill="none" stroke="#C7B6DA" strokeWidth="0.45" strokeLinecap="round" opacity="0.85">
        <path d="M29 69 C29 64 33 61 38 61" />
        <path d="M29 69 C26.5 67 25.5 64 26.5 62" strokeWidth="0.35" />
        <path d="M251 69 C251 64 247 61 242 61" />
        <path d="M251 69 C253.5 67 254.5 64 253.5 62" strokeWidth="0.35" />
        <path d="M29 145 C29 150 33 153 38 153" />
        <path d="M251 145 C251 150 247 153 242 153" />
      </g>
      <g fill="#B08A45" opacity="0.85">
        <circle cx="140" cy="157.5" r="0.8" />
        <circle cx="135.6" cy="157.5" r="0.5" />
        <circle cx="144.4" cy="157.5" r="0.5" />
        <circle cx="246.5" cy="61.5" r="0.65" />
        <circle cx="241" cy="59" r="0.45" />
      </g>
      <path d="M82 157.5 H120 M160 157.5 H198" fill="none" stroke="#B08A45" strokeWidth="0.35" strokeLinecap="round" opacity="0.55" />

      {/* Solapas laterales */}
      <g className="ir-lado ir-lado--izq">
        <path d="M14 58 L132 108 L14 159 Z" fill="#E7DDF0" stroke="#A992C4" strokeWidth="0.5" />
      </g>
      <g className="ir-lado ir-lado--der">
        <path d="M266 58 L148 108 L266 159 Z" fill="#F3EDF7" stroke="#B7A3CC" strokeWidth="0.5" />
      </g>

      {/* Hoja interior */}
      <g className="ir-hoja-grupo">
        <rect
          className="ir-hoja"
          x="64"
          y="53"
          width="152"
          height="99"
          rx="2"
          fill="#FCF8EF"
          stroke="#B9A6CE"
          strokeWidth="0.6"
        />
        <path d="M72 64 V140" fill="none" stroke="#8A6BA6" strokeWidth="0.55" opacity="0.65" />
        <path d="M72 60 l2 3 -2 3 -2 -3 Z M72 141 l2 3 -2 3 -2 -3 Z" fill="#8A6BA6" opacity="0.7" />
        <path
          className="ir-hoja-linea"
          d="M84 64 H194 M84 68 H166 M84 80 H198 M84 85 H190 M84 90 H196"
          fill="none"
          stroke="#9D84B8"
          strokeWidth="0.45"
          strokeLinecap="round"
        />
        <g transform="translate(195 66) scale(0.26)" fill="#6B3A8C" opacity="0.85">
          <path d="M0 9 C-5 1 -7 -8 -2 -14 C0 -16 2 -14 2 -10 Z" />
          <path d="M0 9 C5 1 7 -8 2 -14 C0 -16 -2 -14 -2 -10 Z" />
          <path d="M0 9 C-8 8 -12 13 -10 18 C-5 17 -2 13 0 9 Z" />
          <path d="M0 9 C8 8 12 13 10 18 C5 17 2 13 0 9 Z" />
          <path d="M0 9 C-3 15 -2 21 0 25 C2 21 3 15 0 9 Z" />
        </g>
      </g>

      {/* Bolsillo inferior */}
      <path
        className="ir-bolsillo"
        d="M14 162 L140 92 L266 162 Z"
        fill={`url(#${bolsilloId})`}
        stroke="#B6A3CC"
        strokeWidth="0.55"
      />
      <path d="M24 159 L140 97.5 L256 159" fill="none" stroke="#C9BADB" strokeWidth="0.4" opacity="0.75" />

      {/* Rama principal en la parte inferior derecha: iris abierto y capullo */}
      <g className="ir-ramo ir-ramo--der" transform="translate(246 160)">
        <g className="ir-ramo-mover">
          <path d="M0 0 C-5 -18 -12 -36 -22 -54" fill="none" stroke="#55674f" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M-11 -24 C-4 -32 4 -39 14 -43" fill="none" stroke="#687b61" strokeWidth="1.05" strokeLinecap="round" />
          {hojas.map((hoja, indice) => (
            <HojaIris key={indice} {...hoja} />
          ))}
          <CapullIris x={13} y={-43} escala={0.8} rot={42} paleta={paleta} />
          <FlorIris x={-22} y={-52} escala={1.22} rot={7} paleta={paleta} />
        </g>
      </g>

      {/* Solapa principal en violeta profundo */}
      <g className="ir-solapa-grupo">
        <path
          className="ir-solapa"
          d="M14 52 L140 112 L266 52 Z"
          fill={`url(#${solapaId})`}
          stroke="#2C1749"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <path d="M14 52 L140 112 L266 52 Z" fill="#2b1747" filter={`url(#${granoId})`} opacity="0.28" />
        <path d="M27 54.5 L140 101 L253 54.5" fill="none" stroke="#CBB6E2" strokeWidth="0.5" opacity="0.62" />
        <path
          d="M35 55.5 L140 94.5 L245 55.5"
          fill="none"
          stroke="#24113e"
          strokeWidth="0.35"
          strokeDasharray="0.4 2.2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <g className="ir-ornamento" fill="none" stroke="#C7A968" strokeWidth="0.4" strokeLinecap="round" opacity="0.82">
          <path d="M117 76 C124 72 132 70 140 70 C148 70 156 72 163 76" />
          <path d="M124 79 C130 77 135 76 140 76 C145 76 150 77 156 79" strokeWidth="0.32" />
          <path d="M110 72.5 l2.2 1.8 -2.2 1.8 -2.2 -1.8 Z M170 72.5 l2.2 1.8 -2.2 1.8 -2.2 -1.8 Z" fill="#C7A968" stroke="none" />
          <circle cx="140" cy="70" r="0.8" fill="#E2C88D" stroke="none" />
        </g>
      </g>

      {/* Rama pequena en el extremo superior izquierdo, sobre la solapa */}
      <g className="ir-ramo ir-ramo--izq" transform="translate(66 88)">
        <g className="ir-ramo-mover ir-ramo-mover--izq">
          <path d="M0 0 C-3 -8 -8 -16 -16 -24" fill="none" stroke="#4f624c" strokeWidth="1.05" strokeLinecap="round" />
          <path d="M-6 -10 C-1 -15 5 -19 10 -21" fill="none" stroke="#65785f" strokeWidth="0.85" strokeLinecap="round" />
          <HojaIris x={-5} y={-8} rot={-40} escala={0.62} fill="#73866c" borde="#4d5f49" />
          <HojaIris x={-10} y={-16} rot={40} escala={0.56} fill="#61745c" borde="#42533f" />
          <HojaIris x={-16} y={-24} rot={-20} escala={0.48} fill="#7d8f75" borde="#4d5f49" />
          <CapullIris x={11} y={-22} escala={0.6} rot={38} paleta={paleta} />
          <FlorIris x={-16} y={-24} escala={0.64} rot={-10} paleta={paleta} />
        </g>
      </g>

      {/* Cinta de terciopelo violeta que cae desde detrás del sello */}
      <g className="ir-cinta">
        <path
          d="M135 102 C128 114 120 123 109 129 L115 138 C128 131 136 120 142 109 Z"
          fill={`url(#${cintaId})`}
          stroke="#2b1646"
          strokeWidth="0.4"
          strokeLinejoin="round"
        />
        <path
          d="M138 102 C144 116 151 126 163 136 C169 141 173 147 175 155 L186 152 C184 143 179 135 171 128 C159 118 151 108 146 97 Z"
          fill={`url(#${cintaId})`}
          stroke="#2b1646"
          strokeWidth="0.4"
          strokeLinejoin="round"
        />
        <path d="M143 104 C150 115 158 124 168 132" fill="none" stroke="#B596D3" strokeWidth="0.5" opacity="0.55" strokeLinecap="round" />
        <path d="M134 108 C128 116 122 122 114 127" fill="none" stroke="#B596D3" strokeWidth="0.45" opacity="0.42" strokeLinecap="round" />
        <path d="M174 150 l4 -1 M176 155 l4 -1" fill="none" stroke="#D9CCE6" strokeWidth="0.4" opacity="0.45" />
      </g>

      {/* Sello de lacre morado oscuro, circular e irregular, con iris en relieve */}
      <g transform="translate(140 95)">
        <g className="ir-sello" filter={`url(#${sombraSelloId})`}>
          <path
            d="M-21.8 -3.2 C-22.4 -12.6 -14.8 -21.2 -5.2 -21.8 C3.6 -22.6 13.4 -19.8 18.6 -12.2 C23.2 -5.4 22.2 3.8 17.6 10.6 C12.4 18.2 3.2 21.4 -5.8 20.6 C-14.8 19.8 -21.4 12.2 -21.9 3.4 C-22.1 1.6 -21.8 -1.2 -21.8 -3.2 Z"
            fill={`url(#${ceraId})`}
            stroke="#1f0d34"
            strokeWidth="0.7"
          />
          <circle r="18.2" fill="none" stroke="#D9CCE6" strokeWidth="0.55" opacity="0.42" />
          <circle r="16.7" fill="none" stroke="#1c0b30" strokeWidth="0.4" opacity="0.55" />
          <g className="ir-sello-flor" transform="translate(0 2) scale(0.6)" filter={`url(#${relieveSombraId})`}>
            {[-32, 32, 0].map((angulo, indice) => (
              <g key={angulo} transform={`rotate(${angulo}) scale(${indice === 2 ? 1.04 : 0.9})`}>
                <path
                  d="M0 2 C-7 -6 -10 -19 -4 -29 C-1 -34 3 -34 6 -29 C11 -20 8 -6 0 2 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#24103c"
                  strokeWidth="0.55"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            {[44, 0, -44].map((angulo, indice) => (
              <g key={angulo} transform={`rotate(${angulo})${indice === 1 ? ' scale(1.06)' : ''}`}>
                <path
                  d="M0 1 C-8 1 -19 7 -22 17 C-24 25 -18 31 -11 28 C-5 25 -3 13 0 3 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#24103c"
                  strokeWidth="0.55"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            <circle r="2.2" fill="#E2C88D" stroke="#24103c" strokeWidth="0.5" />
          </g>
          <path
            d="M-14.6 -10.6 C-11.6 -15.4 -6.6 -17.8 -2.6 -18.2"
            fill="none"
            stroke="#E6DAF2"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity="0.5"
          />
          <circle cx="15.2" cy="-11.4" r="0.7" fill="#1f0d34" opacity="0.55" />
          <circle cx="-15.6" cy="8.8" r="0.55" fill="#1f0d34" opacity="0.5" />
        </g>
      </g>
    </svg>
  );
}
