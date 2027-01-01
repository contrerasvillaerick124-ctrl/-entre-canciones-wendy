import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

interface LirioFlorProps {
  x: number;
  y: number;
  escala: number;
  rot: number;
  petaloId: string;
  rama?: boolean;
}

/* Flor de lirio lilas: seis tepalos con venas y estambres. */
function LirioFlor({ x, y, escala, rot, petaloId, rama = true }: LirioFlorProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <g className={rama ? 'lr-flor-mover' : 'lr-flor-mover lr-flor-mover--sello'}>
        {[0, 60, 120, 180, 240, 300].map((angulo, indice) => (
          <g key={angulo} transform={`rotate(${angulo})`}>
            <path
              className={indice % 2 === 0 ? 'lr-tepalo lr-tepalo--ext' : 'lr-tepalo lr-tepalo--int'}
              d="M0 1 C-8 -3 -12 -12 -7.5 -21 C-5 -27 -1.5 -31 0 -33 C1.5 -31 5 -27 7.5 -21 C12 -12 8 -3 0 1 Z"
              fill={`url(#${petaloId})`}
              stroke="#b7a3cc"
              strokeWidth="0.45"
              strokeLinejoin="round"
            />
            <path
              d="M0 -3 C-1.2 -10 -1.8 -16 0 -27"
              fill="none"
              stroke="#9e84b9"
              strokeWidth="0.4"
              strokeLinecap="round"
              opacity="0.5"
            />
            {indice % 2 === 0 && (
              <path
                d="M-3.6 -12 q1.6 -1.2 2.8 0 M2.2 -16 q1.2 -1 2.2 0 M-2.4 -20 q1.2 -0.9 2.2 0"
                fill="none"
                stroke="#8a72a2"
                strokeWidth="0.5"
                strokeLinecap="round"
                opacity="0.5"
              />
            )}
          </g>
        ))}
        <circle r="2.3" fill="#f4ecfa" stroke="#86709e" strokeWidth="0.4" />
        <path
          d="M0 0 C-4 -3 -8 -4 -10 -2 M0 0 C4 -3 8 -4 10 -2 M0 0 C-3 2 -6 5 -6 7 M0 0 C3 2 6 5 6 7 M0 0 C0 -5 1 -8 3 -10"
          fill="none"
          stroke="#8b73a3"
          strokeWidth="0.55"
          strokeLinecap="round"
        />
        <circle cx="-10" cy="-2" r="0.9" fill="#a58cbd" />
        <circle cx="10" cy="-2" r="0.9" fill="#a58cbd" />
        <circle cx="3" cy="-10" r="0.8" fill="#a58cbd" />
        <circle cx="-6" cy="7" r="0.8" fill="#a58cbd" />
        <circle cx="6" cy="7" r="0.8" fill="#a58cbd" />
      </g>
    </g>
  );
}

/* Ramo botanico de lirios con hojas verde salvia. Se usa espejado en ambos lados. */
function RamoLirio({ petaloId, hojaId, hojaOscuraId }: { petaloId: string; hojaId: string; hojaOscuraId: string }) {
  return (
    <g>
      <g className="lr-tallos" fill="none" stroke="#78846f" strokeWidth="1.05" strokeLinecap="round">
        <path d="M0 0 C-4 -20 -10 -33 -20 -46" />
        <path d="M4 -2 C8 -19 11 -34 15 -50" />
        <path d="M-1 -12 C-6 -24 -8 -33 -8 -42" />
        <path d="M2 -5 C14 -13 25 -23 31 -35" strokeWidth="0.8" />
        <path d="M-3 -7 C-16 -13 -26 -22 -32 -33" strokeWidth="0.8" />
      </g>

      <g className="lr-hojas">
        <path
          d="M-2 -12 C-18 -16 -30 -30 -32 -41 C-22 -39 -10 -27 -2 -12 Z"
          fill={`url(#${hojaOscuraId})`}
          stroke="#6f7c67"
          strokeWidth="0.4"
        />
        <path d="M-3 -13 C-14 -22 -23 -32 -30 -39" fill="none" stroke="#6f7c67" strokeWidth="0.35" opacity="0.6" />

        <path
          d="M6 -22 C20 -24 34 -36 38 -49 C26 -47 12 -35 6 -22 Z"
          fill={`url(#${hojaId})`}
          stroke="#78846f"
          strokeWidth="0.4"
        />
        <path d="M7 -23 C18 -31 28 -40 36 -47" fill="none" stroke="#78846f" strokeWidth="0.35" opacity="0.6" />

        <path
          d="M-4 -6 C-20 -5 -34 -10 -42 -18 C-30 -19 -16 -15 -4 -6 Z"
          fill={`url(#${hojaId})`}
          stroke="#78846f"
          strokeWidth="0.4"
        />
        <path d="M-5 -7 C-18 -10 -30 -14 -40 -17" fill="none" stroke="#78846f" strokeWidth="0.35" opacity="0.55" />

        <path
          d="M5 -4 C18 -1 30 3 39 1 C32 -5 20 -8 5 -4 Z"
          fill={`url(#${hojaOscuraId})`}
          stroke="#6f7c67"
          strokeWidth="0.4"
        />
        <path d="M6 -4 C18 -3 29 -2 37 0" fill="none" stroke="#6f7c67" strokeWidth="0.35" opacity="0.55" />

        <path
          d="M11 -33 C19 -38 27 -44 31 -52 C23 -50 15 -43 11 -33 Z"
          fill={`url(#${hojaId})`}
          stroke="#78846f"
          strokeWidth="0.35"
        />
      </g>

      <LirioFlor x={-20} y={-46} escala={0.62} rot={-12} petaloId={petaloId} />
      <LirioFlor x={15} y={-50} escala={0.48} rot={12} petaloId={petaloId} />

      {/* Capullo de lirio aun cerrado */}
      <g transform="translate(-8 -43) rotate(-18)">
        <g className="lr-capullo-mover">
          <path
            d="M0 0 C-4.5 -6 -3.5 -14 0 -20 C3.5 -14 4.5 -6 0 0 Z"
            fill={`url(#${petaloId})`}
            stroke="#b7a3cc"
            strokeWidth="0.45"
          />
          <path
            d="M0 -2 C-1 -8 -0.6 -14 0 -18 M-1 -1 C-3.5 -4 -4.2 -8 -3.2 -12 M1 -1 C3.5 -4 4.2 -8 3.2 -12"
            fill="none"
            stroke="#78846f"
            strokeWidth="0.55"
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
}

/* Sobre de papel marfil con lirios lilas, solapa lavanda y sello de lacre con lirio. */
export function LirioEnvelopeArt({ abierta }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  const petaloId = `${id}-lr-petalo`;
  const hojaId = `${id}-lr-hoja`;
  const hojaOscuraId = `${id}-lr-hoja-oscura`;
  const papelId = `${id}-lr-papel`;
  const solapaId = `${id}-lr-solapa`;
  const bolsilloId = `${id}-lr-bolsillo`;
  const ceraId = `${id}-lr-cera`;
  const relieveId = `${id}-lr-relieve`;
  const granoId = `${id}-lr-grano`;
  const sombraId = `${id}-lr-sombra`;

  return (
    <svg
      className="envelope-art envelope-art--lirio"
      data-open={abierta}
      viewBox="0 0 280 190"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={papelId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FFFDFB" />
          <stop offset="0.55" stopColor="#FAF8F5" />
          <stop offset="1" stopColor="#F1ECE8" />
        </linearGradient>
        <linearGradient id={solapaId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#E7DCF2" />
          <stop offset="0.55" stopColor="#DCCFEA" />
          <stop offset="1" stopColor="#C7B4DC" />
        </linearGradient>
        <linearGradient id={bolsilloId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#F6F2EE" />
          <stop offset="1" stopColor="#EAE3E8" />
        </linearGradient>
        <linearGradient id={petaloId} x1="0" y1="0" x2="0.3" y2="1">
          <stop stopColor="#FFFDFB" />
          <stop offset="0.5" stopColor="#EFE6F6" />
          <stop offset="1" stopColor="#CFBCE2" />
        </linearGradient>
        <linearGradient id={hojaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#B4BDA6" />
          <stop offset="1" stopColor="#A1AA91" />
        </linearGradient>
        <linearGradient id={hojaOscuraId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#929E84" />
          <stop offset="1" stopColor="#78846F" />
        </linearGradient>
        <radialGradient id={ceraId} cx="34%" cy="26%" r="78%">
          <stop stopColor="#B49ACB" />
          <stop offset="0.48" stopColor="#88709F" />
          <stop offset="0.86" stopColor="#6F5A86" />
          <stop offset="1" stopColor="#5E4A73" />
        </radialGradient>
        <linearGradient id={relieveId} x1="0" y1="0" x2="0.8" y2="1">
          <stop stopColor="#F4ECFA" />
          <stop offset="0.55" stopColor="#D7C4E8" />
          <stop offset="1" stopColor="#B9A1D0" />
        </linearGradient>
        <filter id={granoId} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="ruido" />
          <feColorMatrix
            in="ruido"
            type="matrix"
            values="0 0 0 0 0.48  0 0 0 0 0.43  0 0 0 0 0.38  0 0 0 0.22 0"
          />
        </filter>
        <filter id={sombraId} x="-35%" y="-40%" width="170%" height="190%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.5" floodColor="#3c324c" floodOpacity="0.32" />
        </filter>
        <filter id={`${id}-lr-sombra-suave`} x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="1" stdDeviation="0.9" floodColor="#3d3446" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Sombra del sobre */}
      <rect x="24" y="55" width="240" height="116" rx="5" fill="#3c3446" opacity="0.1" />

      {/* Cuerpo de papel marfil con textura muy sutil */}
      <rect x="20" y="46" width="240" height="122" rx="4" fill={`url(#${papelId})`} />
      <rect x="20" y="46" width="240" height="122" rx="4" fill="#8d8276" filter={`url(#${granoId})`} opacity="0.5" />
      <rect
        x="26.5"
        y="52.5"
        width="227"
        height="109"
        rx="2.2"
        fill="none"
        stroke="#C9B7DA"
        strokeWidth="0.55"
        opacity="0.65"
      />
      <rect
        x="29.5"
        y="55.5"
        width="221"
        height="103"
        rx="1.5"
        fill="none"
        stroke="#B7A3CC"
        strokeWidth="0.35"
        strokeDasharray="0.4 2.4"
        strokeLinecap="round"
        opacity="0.6"
      />

      {/* Solapas laterales que se despliegan al abrir */}
      <g className="lr-lado lr-lado--izq">
        <path d="M20 50 L132 104 L20 168 Z" fill="#F4EFF7" stroke="#D3C3E2" strokeWidth="0.55" />
      </g>
      <g className="lr-lado lr-lado--der">
        <path d="M260 50 L148 104 L260 168 Z" fill="#FBF8F6" stroke="#D9CCE4" strokeWidth="0.55" />
      </g>

      {/* Hoja interior que asoma desde dentro del bolsillo */}
      <g className="lr-hoja-grupo">
        <rect
          className="lr-hoja"
          x="56"
          y="48"
          width="168"
          height="108"
          rx="2"
          fill="#FFFDFB"
          stroke="#D6C7E0"
          strokeWidth="0.6"
        />
        <path
          className="lr-hoja-linea"
          d="M70 62 H210 M70 66 H176"
          fill="none"
          stroke="#C9B7DA"
          strokeWidth="0.5"
          strokeLinecap="round"
        />
      </g>

      {/* Bolsillo inferior */}
      <path
        className="lr-bolsillo"
        d="M20 168 L140 89 L260 168 Z"
        fill={`url(#${bolsilloId})`}
        stroke="#D1C4D8"
        strokeWidth="0.55"
      />
      <path d="M28 165 L140 94 L252 165" fill="none" stroke="#BCA9CF" strokeWidth="0.4" opacity="0.5" />

      {/* Ilustraciones botanicas de lirio a cada lado */}
      <g className="lr-ramo lr-ramo--izq" transform="translate(49 164) scale(0.96)">
        <g className="lr-ramo-mover">
          <RamoLirio petaloId={petaloId} hojaId={hojaId} hojaOscuraId={hojaOscuraId} />
        </g>
      </g>
      <g className="lr-ramo lr-ramo--der" transform="translate(231 163) scale(-0.8 0.8)">
        <g className="lr-ramo-mover lr-ramo-mover--der">
          <RamoLirio petaloId={petaloId} hojaId={hojaId} hojaOscuraId={hojaOscuraId} />
        </g>
      </g>

      {/* Solapa superior lavanda con rotacion 3D */}
      <g className="lr-solapa-grupo">
        <path
          className="lr-solapa"
          d="M20 46 L140 116 L260 46 Z"
          fill={`url(#${solapaId})`}
          stroke="#B39BC9"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <path
          d="M33 48.5 L140 104.5 L247 48.5"
          fill="none"
          stroke="#FFFDFB"
          strokeWidth="0.55"
          opacity="0.8"
        />
        <path
          d="M41 49.5 L140 98 L239 49.5"
          fill="none"
          stroke="#8E77A7"
          strokeWidth="0.35"
          strokeDasharray="0.4 2.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        {/* Ornamento lineal discreto en la punta de la solapa */}
        <g className="lr-ornamento" fill="none" stroke="#7C6595" strokeWidth="0.45" opacity="0.55">
          <path d="M126 80 Q140 88 154 80" strokeLinecap="round" />
          <path d="M133 84 Q140 89 147 84" strokeLinecap="round" />
          <circle cx="140" cy="90.5" r="0.9" fill="#7C6595" stroke="none" />
          <circle cx="120" cy="74" r="0.55" fill="#7C6595" stroke="none" />
          <circle cx="160" cy="74" r="0.55" fill="#7C6595" stroke="none" />
        </g>
      </g>

      {/* Sello de lacre lila oscuro con lirio en relieve */}
      <g transform="translate(140 94)">
        <g className="lr-sello" filter={`url(#${id}-lr-sombra-suave)`}>
          <path
            d="M-21.5 -2.2 C-21.8 -11.5 -15 -19.8 -5.2 -21.3 C3.2 -22.7 12.6 -20.6 18.2 -13.2 C23.2 -6.6 22.8 2.6 18.4 9.8 C13.4 17.9 4.2 22 -4.6 21.2 C-14.2 20.4 -21.2 12.6 -21.9 3.2 C-22.1 1.4 -21.6 -0.4 -21.5 -2.2 Z"
            fill={`url(#${ceraId})`}
            stroke="#5C4870"
            strokeWidth="0.7"
          />
          <circle r="18.2" fill="none" stroke="#D7C5E7" strokeWidth="0.55" opacity="0.5" />
          <circle r="16.8" fill="none" stroke="#5B476F" strokeWidth="0.4" opacity="0.45" />
          <g className="lr-sello-flor" filter={`url(#${id}-lr-relieve)`}>
            {[0, 60, 120, 180, 240, 300].map((angulo, indice) => (
              <g key={angulo} transform={`rotate(${angulo})`}>
                <path
                  className={`lr-sello-petalo lr-sello-petalo--${indice + 1}`}
                  d="M0 -0.5 C-4.6 -4.6 -5 -11.2 0 -16.2 C5 -11.2 4.6 -4.6 0 -0.5 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#5E4A73"
                  strokeWidth="0.38"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            <circle r="3.1" fill="#C9B4DD" stroke="#5E4A73" strokeWidth="0.4" />
            <path
              d="M-1.6 0.2 Q0 -2 1.6 0.2"
              fill="none"
              stroke="#5E4A73"
              strokeWidth="0.45"
              strokeLinecap="round"
            />
          </g>
          <path
            d="M-14.5 -10.5 C-11.5 -15.5 -6.5 -17.8 -2.5 -18.2"
            fill="none"
            stroke="#DCCBE9"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
      </g>

      {/* Petalos que se desprenden del lirio al abrir */}
      <g className="lr-petalos-libres" aria-hidden="true">
        <path
          className="lr-petalo-libre lr-petalo-libre--1"
          d="M0 0 C-4 -2 -5 -7 -2 -11 C0 -13 2 -13 4 -10 C6 -6 4 -1 0 0 Z"
          fill={`url(#${petaloId})`}
          stroke="#b7a3cc"
          strokeWidth="0.35"
          transform="translate(36 104) rotate(-32)"
        />
        <path
          className="lr-petalo-libre lr-petalo-libre--2"
          d="M0 0 C-4 -2 -5 -7 -2 -11 C0 -13 2 -13 4 -10 C6 -6 4 -1 0 0 Z"
          fill={`url(#${petaloId})`}
          stroke="#b7a3cc"
          strokeWidth="0.35"
          transform="translate(66 118) rotate(58)"
        />
        <path
          className="lr-petalo-libre lr-petalo-libre--3"
          d="M0 0 C-4 -2 -5 -7 -2 -11 C0 -13 2 -13 4 -10 C6 -6 4 -1 0 0 Z"
          fill={`url(#${petaloId})`}
          stroke="#b7a3cc"
          strokeWidth="0.35"
          transform="translate(246 112) rotate(128)"
        />
        <path
          className="lr-petalo-libre lr-petalo-libre--4"
          d="M0 0 C-4 -2 -5 -7 -2 -11 C0 -13 2 -13 4 -10 C6 -6 4 -1 0 0 Z"
          fill={`url(#${petaloId})`}
          stroke="#b7a3cc"
          strokeWidth="0.35"
          transform="translate(212 102) rotate(-76)"
        />
      </g>
    </svg>
  );
}
