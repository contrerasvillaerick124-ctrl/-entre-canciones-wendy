import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

interface PaletaRosa {
  exterior: string;
  media: string;
  interior: string;
  trazo: string;
  hoja: string;
  hojaOscura: string;
}

interface RosaFlorProps {
  x: number;
  y: number;
  escala: number;
  rot: number;
  paleta: PaletaRosa;
  sello?: boolean;
}

/* Rosa de petalos redondeados y superpuestos, con apariencia de ilustracion botanica. */
function RosaFlor({ x, y, escala, rot, paleta, sello = false }: RosaFlorProps) {
  const angulosExteriores = [0, 51, 102, 154, 205, 257, 309];
  const escalasExteriores = [1, 0.95, 1.03, 0.97, 1.02, 0.94, 1.01];
  const angulosMedios = [18, 90, 162, 234, 306];
  const escalasMedias = [1, 0.96, 1.03, 0.95, 1];

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <g className={sello ? 'rs-flor-mover rs-flor-mover--sello' : 'rs-flor-mover'}>
        {/* Pétalos exteriores voluminosos */}
        {angulosExteriores.map((angulo, indice) => (
          <g
            key={angulo}
            transform={`rotate(${angulo}) translate(0 -8.5) scale(${escalasExteriores[indice]})`}
          >
            <path
              d="M0 8 C-13 7 -18 -3 -14 -12 C-11 -19 -4 -22 0 -20 C4 -22 11 -19 14 -12 C18 -3 13 7 0 8 Z"
              fill={`url(#${paleta.exterior})`}
              stroke={paleta.trazo}
              strokeWidth={sello ? 0.45 : 0.55}
              strokeLinejoin="round"
            />
            <path
              d="M-11 2 C-6 7 6 7 11 2 C8 8 2 10 0 10 C-3 10 -8 7 -11 2 Z"
              fill={paleta.trazo}
              opacity={sello ? 0.18 : 0.14}
            />
            <path
              d="M-9 -12 C-6 -18 -1 -19 3 -18"
              fill="none"
              stroke="#FFEDE8"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity={sello ? 0.55 : 0.62}
            />
          </g>
        ))}

        {/* Pétalos medios */}
        {angulosMedios.map((angulo, indice) => (
          <g
            key={angulo}
            transform={`rotate(${angulo}) translate(0 -4.5) scale(${escalasMedias[indice]})`}
          >
            <path
              d="M0 6 C-10 5 -14 -3 -10.5 -10 C-8 -15 -3 -17 0 -15.5 C3 -17 8 -15 10.5 -10 C14 -3 10 5 0 6 Z"
              fill={`url(#${paleta.media})`}
              stroke={paleta.trazo}
              strokeWidth="0.5"
              strokeLinejoin="round"
            />
            <path
              d="M-7 1 C-4 5 4 5 7 1 C5 6 1 7 0 7 C-2 7 -5 5 -7 1 Z"
              fill={paleta.trazo}
              opacity="0.12"
            />
          </g>
        ))}

        {/* Pétalos interiores y centro en espiral */}
        {[0, 90, 180, 270].map((angulo) => (
          <g key={angulo} transform={`rotate(${angulo}) translate(0 -2) scale(0.62)`}>
            <path
              d="M0 5 C-8 4 -11 -2 -8 -8 C-6 -12 -2 -13 0 -12 C2 -13 6 -12 8 -8 C11 -2 8 4 0 5 Z"
              fill={`url(#${paleta.interior})`}
              stroke={paleta.trazo}
              strokeWidth="0.45"
              strokeLinejoin="round"
            />
          </g>
        ))}
        <circle r="4.6" fill={`url(#${paleta.interior})`} stroke={paleta.trazo} strokeWidth="0.45" />
        <path
          d="M-2.7 0.4 C-2.8 -2.3 -0.2 -3.7 2 -3 C4 -2.4 4.7 0.3 3.2 2.2 C1.8 3.9 -1 3.8 -2.2 2.2 C-3 1.1 -2.7 -0.6 -1.4 -1.4"
          fill="none"
          stroke={paleta.trazo}
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.82"
        />
      </g>
    </g>
  );
}

function HojaRosa({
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
        d="M0 0 C7 -10 19 -13 30 -9 C25 3 12 10 0 0 Z"
        fill={`url(#${fill})`}
        stroke={borde}
        strokeWidth="0.45"
        strokeLinejoin="round"
      />
      <path d="M2 -1 C10 -4 18 -6 27 -8" fill="none" stroke={borde} strokeWidth="0.4" opacity="0.6" />
      <path d="M11 -4 C13 -1 13 2 11 4 M18 -6 C20 -3 20 0 18 2" fill="none" stroke={borde} strokeWidth="0.3" opacity="0.4" />
    </g>
  );
}

function CapulloRosa({ x, y, escala, rot, paleta }: { x: number; y: number; escala: number; rot: number; paleta: PaletaRosa }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path d="M0 6 C-1 13 -2 19 -4 26" fill="none" stroke="#7c8a5f" strokeWidth="0.9" strokeLinecap="round" />
      <path
        d="M0 7 C-7 2 -9 -6 -5 -13 C-3 -17 0 -19 1 -20 C3 -17 6 -14 7 -9 C9 -3 6 3 0 7 Z"
        fill={`url(#${paleta.media})`}
        stroke={paleta.trazo}
        strokeWidth="0.45"
      />
      <path
        d="M-1 9 C-8 8 -11 4 -11 -1 C-7 0 -3 3 0 7 Z M1 9 C7 8 11 5 12 0 C8 1 4 4 0 7 Z"
        fill="#89966A"
        stroke="#6f7c57"
        strokeWidth="0.4"
      />
      <path d="M-1 -2 C0 -8 1 -12 1 -16" fill="none" stroke={paleta.trazo} strokeWidth="0.35" opacity="0.5" />
    </g>
  );
}

/* Ramo de rosas coral con hojas de oliva y capullos. */
function RamoRosa({ paleta, hoja }: { paleta: PaletaRosa; hoja: string }) {
  return (
    <g>
      {/* Tallos */}
      <g fill="none" stroke="#7f8d62" strokeWidth="1.05" strokeLinecap="round">
        <path d="M0 4 C4 -6 7 -14 9 -24" />
        <path d="M10 2 C18 -2 25 -5 31 -9" strokeWidth="0.85" />
        <path d="M17 -6 C22 -14 25 -21 27 -29" strokeWidth="0.8" />
      </g>

      {/* Hojas de distintos tamanos */}
      <HojaRosa x={4} y={-7} rot={-142} escala={0.7} fill={hoja} borde="#6f7c57" />
      <HojaRosa x={15} y={-17} rot={-56} escala={0.62} fill={hoja} borde="#6f7c57" />
      <HojaRosa x={33} y={-13} rot={-18} escala={0.55} fill={hoja} borde="#6f7c57" />
      <HojaRosa x={18} y={0} rot={152} escala={0.52} fill={hoja} borde="#6f7c57" />
      <HojaRosa x={4} y={0} rot={-168} escala={0.48} fill={hoja} borde="#6f7c57" />
      <HojaRosa x={43} y={-27} rot={-72} escala={0.42} fill={hoja} borde="#6f7c57" />

      <CapulloRosa x={27} y={-30} escala={0.82} rot={12} paleta={paleta} />

      <RosaFlor x={9} y={-21} escala={0.98} rot={-8} paleta={paleta} />
      <RosaFlor x={29} y={-7} escala={0.56} rot={24} paleta={paleta} />
    </g>
  );
}

/* Sobre crema con rosas coral, cinta fina y sello de lacre frambuesa. */
export function RosaEnvelopeArt({ abierta }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  const papelId = `${id}-rs-papel`;
  const solapaId = `${id}-rs-solapa`;
  const bolsilloId = `${id}-rs-bolsillo`;
  const ceraId = `${id}-rs-cera`;
  const relieveId = `${id}-rs-relieve`;
  const cintaId = `${id}-rs-cinta`;
  const granoId = `${id}-rs-grano`;
  const sombraId = `${id}-rs-sombra-suave`;
  const florId = `${id}-rs-flor`;

  const paleta: PaletaRosa = {
    exterior: `${florId}-ext`,
    media: `${florId}-med`,
    interior: `${florId}-int`,
    trazo: '#B94D61',
    hoja: `${id}-rs-hoja`,
    hojaOscura: `${id}-rs-hoja-oscura`,
  };

  return (
    <svg
      className="envelope-art envelope-art--rosa"
      data-open={abierta}
      viewBox="0 0 280 190"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={papelId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FBF6EE" />
          <stop offset="0.55" stopColor="#F8F3EA" />
          <stop offset="1" stopColor="#EFE5D7" />
        </linearGradient>
        <linearGradient id={solapaId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#F3A6AC" />
          <stop offset="0.5" stopColor="#E96B79" />
          <stop offset="1" stopColor="#D95E6D" />
        </linearGradient>
        <linearGradient id={bolsilloId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#F9EFE3" />
          <stop offset="1" stopColor="#EFE0D0" />
        </linearGradient>
        <linearGradient id={cintaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#F6B4B8" />
          <stop offset="0.55" stopColor="#E58B95" />
          <stop offset="1" stopColor="#D98C94" />
        </linearGradient>
        <radialGradient id={ceraId} cx="34%" cy="26%" r="78%">
          <stop stopColor="#CF6476" />
          <stop offset="0.5" stopColor="#B94D61" />
          <stop offset="0.86" stopColor="#9D3B4F" />
          <stop offset="1" stopColor="#842F41" />
        </radialGradient>
        <linearGradient id={relieveId} x1="0" y1="0" x2="0.8" y2="1">
          <stop stopColor="#FCE0DA" />
          <stop offset="0.55" stopColor="#F2B4B3" />
          <stop offset="1" stopColor="#E29196" />
        </linearGradient>
        <linearGradient id={paleta.exterior} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#F7B5B9" />
          <stop offset="0.55" stopColor="#EE818C" />
          <stop offset="1" stopColor="#DE6474" />
        </linearGradient>
        <linearGradient id={paleta.media} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FBC9CA" />
          <stop offset="0.6" stopColor="#F19AA1" />
          <stop offset="1" stopColor="#E47884" />
        </linearGradient>
        <linearGradient id={paleta.interior} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FDE0DC" />
          <stop offset="0.6" stopColor="#F5B0B2" />
          <stop offset="1" stopColor="#EC8E96" />
        </linearGradient>
        <linearGradient id={paleta.hoja} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#B3BF8B" />
          <stop offset="1" stopColor="#A6B47D" />
        </linearGradient>
        <linearGradient id={paleta.hojaOscura} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#99A678" />
          <stop offset="1" stopColor="#89966A" />
        </linearGradient>
        <filter id={granoId} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed="23" result="ruido" />
          <feColorMatrix
            in="ruido"
            type="matrix"
            values="0 0 0 0 0.5  0 0 0 0 0.43  0 0 0 0 0.36  0 0 0 0.24 0"
          />
        </filter>
        <filter id={sombraId} x="-35%" y="-40%" width="170%" height="190%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.4" floodColor="#47242d" floodOpacity="0.34" />
        </filter>
        <filter id={`${id}-rs-relieve-sombra`} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0.8" stdDeviation="0.45" floodColor="#5e1f2e" floodOpacity="0.45" />
        </filter>
      </defs>

      {/* Sombra del sobre */}
      <rect x="24" y="55" width="240" height="116" rx="3" fill="#47242d" opacity="0.1" />

      {/* Cuerpo de papel crema granulado */}
      <rect x="20" y="46" width="240" height="122" rx="3" fill={`url(#${papelId})`} />
      <rect x="20" y="46" width="240" height="122" rx="3" fill="#8b7563" filter={`url(#${granoId})`} opacity="0.55" />

      {/* Bordes dobles muy finos en rosa empolvado */}
      <rect x="26.5" y="52.5" width="227" height="109" rx="1.8" fill="none" stroke="#D98C94" strokeWidth="0.65" opacity="0.7" />
      <rect x="30" y="56" width="220" height="102" rx="1.2" fill="none" stroke="#D98C94" strokeWidth="0.4" opacity="0.55" />

      {/* Solapas laterales */}
      <g className="rs-lado rs-lado--izq">
        <path d="M20 50 L132 104 L20 168 Z" fill="#F6E9DC" stroke="#D98C94" strokeWidth="0.5" strokeOpacity="0.55" />
      </g>
      <g className="rs-lado rs-lado--der">
        <path d="M260 50 L148 104 L260 168 Z" fill="#FCF4EA" stroke="#D98C94" strokeWidth="0.5" strokeOpacity="0.55" />
      </g>

      {/* Hoja interior que asoma desde dentro del bolsillo */}
      <g className="rs-hoja-grupo">
        <rect
          className="rs-hoja"
          x="56"
          y="48"
          width="168"
          height="108"
          rx="1.5"
          fill="#FFFBF4"
          stroke="#D98C94"
          strokeWidth="0.55"
          strokeOpacity="0.7"
        />
        <path
          className="rs-hoja-linea"
          d="M70 62 H210 M70 66 H176"
          fill="none"
          stroke="#D98C94"
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.65"
        />
      </g>

      {/* Bolsillo inferior */}
      <path
        className="rs-bolsillo"
        d="M20 168 L140 89 L260 168 Z"
        fill={`url(#${bolsilloId})`}
        stroke="#D98C94"
        strokeWidth="0.5"
        strokeOpacity="0.55"
      />
      <path d="M28 165 L140 94 L252 165" fill="none" stroke="#D98C94" strokeWidth="0.4" opacity="0.42" />

      {/* Ilustraciones botanicas de rosas en las esquinas inferiores */}
      <g className="rs-ramo rs-ramo--izq" transform="translate(44 165) scale(0.95)">
        <g className="rs-ramo-mover">
          <RamoRosa paleta={paleta} hoja={paleta.hoja} />
        </g>
      </g>
      <g className="rs-ramo rs-ramo--der" transform="translate(236 164) scale(-0.84 0.84) rotate(4)">
        <g className="rs-ramo-mover rs-ramo-mover--der">
          <RamoRosa paleta={paleta} hoja={paleta.hoja} />
        </g>
      </g>

      {/* Cinta rosa fina que sale por detras del sello */}
      <g className="rs-cinta" fill={`url(#${cintaId})`} stroke="#B94D61" strokeWidth="0.3" strokeOpacity="0.45">
        <path d="M136 98 C126 109 117 118 103 126 L108.5 128.5 L106 132 C121 125 132 114 142 103 Z" />
        <path d="M144 98 C154 109 163 118 177 126 L171.5 128.5 L174 132 C159 125 148 114 138 103 Z" />
      </g>

      /* Solapa superior triangular en rosa coral */
      <g className="rs-solapa-grupo">
        <path
          className="rs-solapa"
          d="M20 46 L140 116 L260 46 Z"
          fill={`url(#${solapaId})`}
          stroke="#C75767"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <path d="M32 48.5 L140 104.5 L248 48.5" fill="none" stroke="#FCE3DC" strokeWidth="0.6" opacity="0.85" />
        <path
          d="M39 49.5 L140 98.5 L241 49.5"
          fill="none"
          stroke="#9F3E50"
          strokeWidth="0.35"
          strokeDasharray="0.4 2.2"
          strokeLinecap="round"
          opacity="0.45"
        />
        <g fill="none" stroke="#8F3345" strokeWidth="0.45" opacity="0.48">
          <path d="M125 80 Q140 88 155 80" strokeLinecap="round" />
          <path d="M132 84 Q140 89 148 84" strokeLinecap="round" />
          <circle cx="140" cy="90.5" r="0.9" fill="#8F3345" stroke="none" />
          <circle cx="118" cy="74" r="0.55" fill="#8F3345" stroke="none" />
          <circle cx="162" cy="74" r="0.55" fill="#8F3345" stroke="none" />
        </g>
      </g>

      {/* Sello de lacre frambuesa con rosa grabada en relieve */}
      <g transform="translate(140 94)">
        <g className="rs-sello" filter={`url(#${sombraId})`}>
          <path
            d="M-21.6 -1.8 C-22 -11.4 -15.4 -19.8 -5.6 -21.4 C3 -22.9 12.8 -20.4 18.3 -13 C23.2 -6.4 22.6 2.8 18.2 10 C13.2 18 4 22 -4.8 21.1 C-14.4 20.1 -21.2 12.4 -22 3 C-22.2 1.4 -21.7 -0.2 -21.6 -1.8 Z"
            fill={`url(#${ceraId})`}
            stroke="#7B2C3D"
            strokeWidth="0.7"
          />
          <circle r="18.2" fill="none" stroke="#F6C9C6" strokeWidth="0.55" opacity="0.45" />
          <circle r="16.8" fill="none" stroke="#7B2C3D" strokeWidth="0.4" opacity="0.42" />
          <g className="rs-sello-flor" filter={`url(#${id}-rs-relieve-sombra)`}>
            {[0, 51, 102, 154, 205, 257, 309].map((angulo) => (
              <g key={angulo} transform={`rotate(${angulo}) translate(0 -3.4)`}>
                <path
                  d="M0 3 C-5.4 2.8 -7 -1.6 -5.2 -5.4 C-4 -8 -1.4 -9 0 -8.2 C1.4 -9 4 -8 5.2 -5.4 C7 -1.6 5.4 2.8 0 3 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#7B2C3D"
                  strokeWidth="0.36"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            {[20, 92, 164, 236, 308].map((angulo) => (
              <g key={angulo} transform={`rotate(${angulo}) translate(0 -1.4) scale(0.6)`}>
                <path
                  d="M0 3 C-4.6 2.4 -6 -1.2 -4.4 -4.4 C-3.2 -6.6 -1 -7.2 0 -6.6 C1 -7.2 3.2 -6.6 4.4 -4.4 C6 -1.2 4.6 2.4 0 3 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#7B2C3D"
                  strokeWidth="0.4"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            <circle r="2.7" fill="#F3BBB8" stroke="#7B2C3D" strokeWidth="0.4" />
            <path
              d="M-1.4 0.3 C-1.3 -1.4 0.4 -2 1.5 -1.3 C2.6 -0.6 2.4 0.8 1.2 1.3 C0.2 1.7 -1 1.4 -1.3 0.4"
              fill="none"
              stroke="#7B2C3D"
              strokeWidth="0.38"
              strokeLinecap="round"
            />
          </g>
          <path
            d="M-14.5 -10.5 C-11.5 -15.5 -6.5 -17.8 -2.5 -18.2"
            fill="none"
            stroke="#F7C8C5"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity="0.42"
          />
        </g>
      </g>

      {/* Algunos petalos de rosa se elevan al abrir */}
      <g className="rs-petalos-libres" aria-hidden="true">
        <path
          className="rs-petalo-libre rs-petalo-libre--1"
          d="M0 0 C-5 -1.4 -7.4 -6 -5 -10.4 C-3.4 -13.2 0 -14 2.4 -12.4 C5 -10.4 5.6 -5.4 3.2 -2.4 C2.2 -1 1 -0.2 0 0 Z"
          fill={`url(#${paleta.media})`}
          stroke="#B94D61"
          strokeWidth="0.3"
          transform="translate(62 120) rotate(-38)"
        />
        <path
          className="rs-petalo-libre rs-petalo-libre--2"
          d="M0 0 C-5 -1.4 -7.4 -6 -5 -10.4 C-3.4 -13.2 0 -14 2.4 -12.4 C5 -10.4 5.6 -5.4 3.2 -2.4 C2.2 -1 1 -0.2 0 0 Z"
          fill={`url(#${paleta.media})`}
          stroke="#B94D61"
          strokeWidth="0.3"
          transform="translate(222 126) rotate(132)"
        />
        <path
          className="rs-petalo-libre rs-petalo-libre--3"
          d="M0 0 C-4 -1.2 -6 -5 -4 -8.4 C-2.8 -10.8 0 -11.4 2 -10 C4 -8.4 4.6 -4.4 2.6 -2 C1.8 -0.8 0.8 -0.2 0 0 Z"
          fill={`url(#${paleta.interior})`}
          stroke="#B94D61"
          strokeWidth="0.3"
          transform="translate(194 108) rotate(64)"
        />
      </g>
    </svg>
  );
}
