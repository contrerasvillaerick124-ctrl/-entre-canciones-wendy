import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

interface PaletaRosa {
  ext: string;
  med: string;
  int: string;
  core: string;
  hoja: string;
  hojaOscura: string;
  cinta: string;
  cintaOscura: string;
}

/* Rosa carmesi de pétalos abundantes, superpuestos y redondeados. */
function RosaCarmesi({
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
  paleta: PaletaRosa;
}) {
  const exteriores = [0, 45, 90, 135, 180, 225, 270, 315];
  const medias = [22, 82, 142, 202, 262, 322];
  const interiores = [54, 126, 198, 270, 342];

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      {exteriores.map((angulo, indice) => (
        <g
          key={angulo}
          transform={`rotate(${angulo}) translate(0 ${indice % 2 ? -12.2 : -11.4}) scale(${indice % 2 ? 1.03 : 0.97})`}
        >
          <path
            d="M0 11 C-15 10 -21 -2 -17 -13 C-13 -22 -4 -26 0 -23 C4 -26 13 -22 17 -13 C21 -2 15 10 0 11 Z"
            fill={`url(#${paleta.ext})`}
            stroke="#4f0916"
            strokeWidth="0.55"
            strokeLinejoin="round"
          />
          <path
            d="M-12 1 C-6 9 6 9 12 2 C9 9 2 12 -2 11 C-7 10 -11 6 -12 1 Z"
            fill="#460814"
            opacity="0.24"
          />
          <path d="M0 -23 C-1 -17 -1 -12 0 -7" fill="none" stroke="#E87B86" strokeWidth="0.35" opacity="0.32" />
        </g>
      ))}
      {medias.map((angulo, indice) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 ${indice % 2 ? -7 : -6.2})`}>
          <path
            d="M0 8.5 C-12.5 7.5 -17.5 -2.5 -13.5 -11.5 C-9.5 -18.5 -3 -20.5 0 -18 C3 -20.5 9.5 -18.5 13.5 -11.5 C17.5 -2.5 12.5 7.5 0 8.5 Z"
            fill={`url(#${paleta.med})`}
            stroke="#5c0b19"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          <path d="M-8 2 C-3 6 3 6 8 2" fill="none" stroke="#7a0d1f" strokeWidth="0.45" opacity="0.5" strokeLinecap="round" />
        </g>
      ))}
      {interiores.map((angulo) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 -3.6) scale(0.8)`}>
          <path
            d="M0 8 C-10.5 7 -14.8 -2 -11 -10 C-7.6 -15.4 -2.2 -16.8 0 -14.8 C2.2 -16.8 7.6 -15.4 11 -10 C14.8 -2 10.5 7 0 8 Z"
            fill={`url(#${paleta.int})`}
            stroke="#690d1d"
            strokeWidth="0.48"
            strokeLinejoin="round"
          />
          <path d="M0 -12.5 C-2 -8 -2 -3 0 2" fill="none" stroke="#8f1126" strokeWidth="0.42" opacity="0.6" />
        </g>
      ))}
      {[18, 90, 162, 234, 306].map((angulo) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 -1.8) scale(0.56)`}>
          <path
            d="M0 7 C-9 6 -13 -2 -9.6 -8.6 C-6.6 -13.4 -2 -14.6 0 -12.8 C2 -14.6 6.6 -13.4 9.6 -8.6 C13 -2 9 6 0 7 Z"
            fill={`url(#${paleta.core})`}
            stroke="#4a0814"
            strokeWidth="0.5"
          />
        </g>
      ))}
      <circle r="4.8" fill={`url(#${paleta.core})`} stroke="#470813" strokeWidth="0.52" />
      <path
        d="M-2.8 0.4 C-2.9 -2.4 -0.2 -3.9 2.1 -3.1 C4.1 -2.4 4.8 0.4 3.3 2.3 C1.8 4 -1.2 3.8 -2.3 2.2"
        fill="none"
        stroke="#E87B86"
        strokeWidth="0.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path d="M0 3.6 C1.2 4.8 2.6 4.4 3 3.2" fill="none" stroke="#3f0611" strokeWidth="0.55" strokeLinecap="round" />
    </g>
  );
}

/* Hoja de rosa con nervaduras visibles. */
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
        d="M0 0 C10 -11 24 -15 36 -10 C30 4 15 13 0 0 Z"
        fill={`url(#${fill})`}
        stroke={borde}
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path
        d="M3 -1 C14 -5 24 -8 33 -10 M10 -4 C14 -1 18 1 22 3 M17 -6 C21 -4 25 -2 28 1 M13 -6 C15 -9 18 -10 22 -11 M23 -8 C25 -10 27 -11 30 -11"
        fill="none"
        stroke={borde}
        strokeWidth="0.38"
        opacity="0.65"
        strokeLinecap="round"
      />
    </g>
  );
}

/* Capullo de rosa carmesi con sépalos verdes. */
function CapulloRosa({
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
  paleta: PaletaRosa;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path
        d="M0 5 C-7 0 -9 -10 -4 -18 C-2 -22 2 -22 4 -18 C9 -10 7 0 0 5 Z"
        fill={`url(#${paleta.med})`}
        stroke="#5c0b19"
        strokeWidth="0.45"
      />
      <path
        d="M0 5 C-4 -1 -4 -10 -1 -17 C2 -10 2 -1 0 5 Z"
        fill={`url(#${paleta.ext})`}
        stroke="#4f0916"
        strokeWidth="0.35"
      />
      <path
        d="M0 5 C-6 3 -9 5 -9 10 C-4 9 -1 7 0 6 Z M0 5 C6 3 9 5 9 10 C4 9 1 7 0 6 Z M0 6 C-2 1 -5 0 -7 1 C-4 4 -2 5 0 6 Z"
        fill={`url(#${paleta.hojaOscura})`}
        stroke="#223522"
        strokeWidth="0.35"
      />
      <path d="M-1 7 C-1 12 0 16 0 19" fill="none" stroke="#3f573b" strokeWidth="0.9" strokeLinecap="round" />
    </g>
  );
}

/* Sobre marfil con solapa carmesi, rosas rojas asimetricas y sello de lacre granate. */
export function RosaCarmesiEnvelopeArt({ abierta, titulo }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  const papelId = `${id}-rc-papel`;
  const solapaId = `${id}-rc-solapa`;
  const bolsilloId = `${id}-rc-bolsillo`;
  const extId = `${id}-rc-ext`;
  const medId = `${id}-rc-med`;
  const intId = `${id}-rc-int`;
  const coreId = `${id}-rc-core`;
  const hojaId = `${id}-rc-hoja`;
  const hojaOscuraId = `${id}-rc-hoja-oscura`;
  const cintaId = `${id}-rc-cinta`;
  const cintaOscuraId = `${id}-rc-cinta-oscura`;
  const ceraId = `${id}-rc-cera`;
  const relieveId = `${id}-rc-relieve`;
  const granoId = `${id}-rc-grano`;
  const sombraSelloId = `${id}-rc-sombra-sello`;
  const relieveSombraId = `${id}-rc-relieve-sombra`;

  const paleta: PaletaRosa = {
    ext: extId,
    med: medId,
    int: intId,
    core: coreId,
    hoja: hojaId,
    hojaOscura: hojaOscuraId,
    cinta: cintaId,
    cintaOscura: cintaOscuraId,
  };

  return (
    <svg
      className="envelope-art envelope-art--carmesi"
      data-open={abierta}
      viewBox="0 0 280 190"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={papelId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FDF8EE" />
          <stop offset="0.55" stopColor="#F7EFE1" />
          <stop offset="1" stopColor="#EDE1CE" />
        </linearGradient>
        <linearGradient id={solapaId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#C21D38" />
          <stop offset="0.5" stopColor="#981027" />
          <stop offset="1" stopColor="#6C0B1D" />
        </linearGradient>
        <linearGradient id={bolsilloId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FBF5E9" />
          <stop offset="1" stopColor="#F0E5D3" />
        </linearGradient>
        <linearGradient id={extId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#CE2440" />
          <stop offset="0.55" stopColor="#A5112A" />
          <stop offset="1" stopColor="#7C0B1E" />
        </linearGradient>
        <linearGradient id={medId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#E03E56" />
          <stop offset="0.55" stopColor="#BD1733" />
          <stop offset="1" stopColor="#961027" />
        </linearGradient>
        <linearGradient id={intId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#ED6777" />
          <stop offset="0.55" stopColor="#D32C48" />
          <stop offset="1" stopColor="#A8122B" />
        </linearGradient>
        <linearGradient id={coreId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#A8142D" />
          <stop offset="1" stopColor="#5A0817" />
        </linearGradient>
        <linearGradient id={hojaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#5A7554" />
          <stop offset="1" stopColor="#2F4A34" />
        </linearGradient>
        <linearGradient id={hojaOscuraId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#486343" />
          <stop offset="1" stopColor="#243A29" />
        </linearGradient>
        <linearGradient id={cintaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#A81830" />
          <stop offset="0.5" stopColor="#7D0D22" />
          <stop offset="1" stopColor="#560817" />
        </linearGradient>
        <linearGradient id={cintaOscuraId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#861026" />
          <stop offset="1" stopColor="#4A0614" />
        </linearGradient>
        <radialGradient id={ceraId} cx="34%" cy="26%" r="78%">
          <stop stopColor="#B03245" />
          <stop offset="0.5" stopColor="#7B1323" />
          <stop offset="0.86" stopColor="#5C0D1A" />
          <stop offset="1" stopColor="#420812" />
        </radialGradient>
        <linearGradient id={relieveId} x1="0" y1="0" x2="0.8" y2="1">
          <stop stopColor="#F0A7AE" />
          <stop offset="0.55" stopColor="#D36372" />
          <stop offset="1" stopColor="#B23A4D" />
        </linearGradient>
        <filter id={granoId} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.86" numOctaves="2" seed="17" result="ruido" />
          <feColorMatrix
            in="ruido"
            type="matrix"
            values="0 0 0 0 0.52  0 0 0 0 0.44  0 0 0 0 0.36  0 0 0 0 0.22 0"
          />
        </filter>
        <filter id={sombraSelloId} x="-35%" y="-40%" width="170%" height="190%">
          <feDropShadow dx="0" dy="1.7" stdDeviation="1.5" floodColor="#31060e" floodOpacity="0.44" />
        </filter>
        <filter id={relieveSombraId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0.8" stdDeviation="0.45" floodColor="#3a0710" floodOpacity="0.5" />
        </filter>
      </defs>

      {titulo && <title>{titulo}</title>}

      {/* Sombra del sobre */}
      <rect x="24" y="55" width="240" height="116" rx="3" fill="#3b1418" opacity="0.11" />

      {/* Cuerpo de papel marfil */}
      <rect x="20" y="46" width="240" height="122" rx="3" fill={`url(#${papelId})`} />
      <rect x="20" y="46" width="240" height="122" rx="3" fill="#8b7563" filter={`url(#${granoId})`} opacity="0.45" />

      {/* Bordes finos en granate */}
      <rect x="26" y="52" width="228" height="110" rx="1.8" fill="none" stroke="#6B0F20" strokeWidth="0.58" opacity="0.75" />
      <rect
        x="29.5"
        y="55.5"
        width="221"
        height="103"
        rx="1.2"
        fill="none"
        stroke="#8E1A2C"
        strokeWidth="0.36"
        strokeDasharray="0.5 2.2"
        strokeLinecap="round"
        opacity="0.68"
      />
      <g fill="none" stroke="#6B0F20" strokeWidth="0.42" strokeLinecap="round" opacity="0.68">
        <path d="M34 63 C34 58 38 55 43 55" />
        <path d="M246 63 C246 58 242 55 237 55" />
        <path d="M34 151 C34 156 38 159 43 159" />
        <path d="M246 151 C246 156 242 159 237 159" />
        <path d="M34 63 C31.6 61.2 30.6 58.6 31.4 56.6" strokeWidth="0.34" />
        <path d="M246 63 C248.4 61.2 249.4 58.6 248.6 56.6" strokeWidth="0.34" />
      </g>
      <g fill="#6B0F20" opacity="0.62">
        <circle cx="128" cy="158" r="0.7" />
        <circle cx="134" cy="158" r="0.5" />
        <circle cx="140" cy="158" r="0.8" />
        <circle cx="146" cy="158" r="0.5" />
        <circle cx="152" cy="158" r="0.7" />
      </g>
      <path d="M112 158 H122 M158 158 H168" fill="none" stroke="#6B0F20" strokeWidth="0.38" strokeLinecap="round" opacity="0.5" />

      {/* Solapas laterales */}
      <g className="rc-lado rc-lado--izq">
        <path d="M20 50 L132 104 L20 168 Z" fill="#F3E6D5" stroke="#A32337" strokeWidth="0.5" strokeOpacity="0.45" />
      </g>
      <g className="rc-lado rc-lado--der">
        <path d="M260 50 L148 104 L260 168 Z" fill="#FBF3E6" stroke="#A32337" strokeWidth="0.5" strokeOpacity="0.45" />
      </g>

      {/* Hoja interior */}
      <g className="rc-hoja-grupo">
        <rect
          className="rc-hoja"
          x="56"
          y="48"
          width="168"
          height="108"
          rx="1.5"
          fill="#FFFBF2"
          stroke="#A32337"
          strokeWidth="0.55"
          strokeOpacity="0.55"
        />
        <path
          className="rc-hoja-linea"
          d="M70 62 H210 M70 66 H178"
          fill="none"
          stroke="#8E1A2C"
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        <g transform="translate(196 82) scale(0.3)" fill="#8E1A2C" opacity="0.75">
          <path d="M0 -9 C4 -5 4 0 0 4 C-4 0 -4 -5 0 -9 Z" />
          <path d="M0 -2 C6 -7 11 -6 13 -1 C8 3 3 2 0 -2 Z" />
          <path d="M0 -2 C-6 -7 -11 -6 -13 -1 C-8 3 -3 2 0 -2 Z" />
          <path d="M0 3 C5 2 9 5 9 9 C4 9 1 6 0 3 Z" />
          <path d="M0 3 C-5 2 -9 5 -9 9 C-4 9 -1 6 0 3 Z" />
        </g>
      </g>

      {/* Bolsillo inferior */}
      <path
        className="rc-bolsillo"
        d="M20 168 L140 89 L260 168 Z"
        fill={`url(#${bolsilloId})`}
        stroke="#A32337"
        strokeWidth="0.52"
        strokeOpacity="0.5"
      />
      <path d="M28 165 L140 94 L252 165" fill="none" stroke="#8E1A2C" strokeWidth="0.4" opacity="0.42" />

      {/* Rama principal: rosa grande rojo profundo en la parte inferior, desplazada a la izquierda */}
      <g className="rc-ramo rc-ramo--principal" transform="translate(52 163)">
        <g className="rc-ramo-mover">
          <path d="M0 0 C14 -10 34 -18 54 -25" fill="none" stroke="#3A5238" strokeWidth="1.55" strokeLinecap="round" />
          <HojaRosa x={16} y={-7} rot={-142} escala={0.86} fill={hojaId} borde="#223522" />
          <HojaRosa x={30} y={-14} rot={-34} escala={0.98} fill={hojaId} borde="#223522" />
          <HojaRosa x={42} y={-18} rot={24} escala={0.8} fill={hojaOscuraId} borde="#1d2e1d" />
          <HojaRosa x={8} y={-3} rot={154} escala={0.72} fill={hojaOscuraId} borde="#1d2e1d" />
          <RosaCarmesi x={56} y={-24} escala={0.82} rot={-8} paleta={paleta} />
        </g>
      </g>

      {/* Solapa principal rojo carmesi */}
      <g className="rc-solapa-grupo">
        <path
          className="rc-solapa"
          d="M20 46 L140 116 L260 46 Z"
          fill={`url(#${solapaId})`}
          stroke="#520816"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <path d="M20 46 L140 116 L260 46 Z" fill="#390610" filter={`url(#${granoId})`} opacity="0.26" />
        <path d="M33 48.5 L140 104.5 L247 48.5" fill="none" stroke="#F0B4B6" strokeWidth="0.5" opacity="0.5" />
        <path
          d="M41 49.5 L140 98 L239 49.5"
          fill="none"
          stroke="#4E0715"
          strokeWidth="0.35"
          strokeDasharray="0.4 2.2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <g className="rc-ornamento" fill="none" stroke="#E7B273" strokeWidth="0.4" strokeLinecap="round" opacity="0.72">
          <path d="M118 78 C125 74 132 72.5 140 72.5 C148 72.5 155 74 162 78" />
          <path d="M126 81 C131 79.2 135.5 78.4 140 78.4 C144.5 78.4 149 79.2 154 81" strokeWidth="0.32" />
          <path d="M111 74 l2 1.7 -2 1.7 -2 -1.7 Z M169 74 l2 1.7 -2 1.7 -2 -1.7 Z" fill="#E7B273" stroke="none" />
        </g>
      </g>

      {/* Ramita superior derecha con rosa pequena */}
      <g className="rc-ramo rc-ramo--der" transform="translate(260 110)">
        <g className="rc-ramo-mover rc-ramo-mover--der">
          <path d="M0 0 C-8 -8 -18 -16 -32 -23" fill="none" stroke="#3A5238" strokeWidth="1.25" strokeLinecap="round" />
          <HojaRosa x={-8} y={-4} rot={-148} escala={0.68} fill={hojaId} borde="#223522" />
          <HojaRosa x={-16} y={-12} rot={-38} escala={0.58} fill={hojaOscuraId} borde="#1d2e1d" />
          <HojaRosa x={-13} y={-8} rot={150} escala={0.6} fill={hojaId} borde="#223522" />
          <RosaCarmesi x={-34} y={-24} escala={0.46} rot={14} paleta={paleta} />
        </g>
      </g>

      {/* Capullo superior izquierdo */}
      <g className="rc-ramo rc-ramo--capullo" transform="translate(74 92)">
        <g className="rc-ramo-mover rc-ramo-mover--izq">
          <path d="M0 0 C-4 -8 -9 -15 -15 -21" fill="none" stroke="#3A5238" strokeWidth="1.1" strokeLinecap="round" />
          <HojaRosa x={-4} y={-6} rot={-138} escala={0.56} fill={hojaId} borde="#223522" />
          <HojaRosa x={-9} y={-14} rot={-26} escala={0.5} fill={hojaOscuraId} borde="#1d2e1d" />
          <CapulloRosa x={-16} y={-22} escala={0.72} rot={-30} paleta={paleta} />
        </g>
      </g>

      {/* Cinta de saten rojo oscuro que sale de detrás del sello con caída natural */}
      <g className="rc-cinta">
        <path
          d="M135 102 C128 113 120 121 109 127 L115 136 C128 129 136 119 142 108 Z"
          fill={`url(#${cintaOscuraId})`}
          stroke="#3f0511"
          strokeWidth="0.4"
          strokeLinejoin="round"
        />
        <path
          d="M138 102 C145 115 152 124 164 133 C171 138 176 146 178 155 L189 152 C187 142 181 133 172 126 C160 117 151 107 146 97 Z"
          fill={`url(#${cintaId})`}
          stroke="#3f0511"
          strokeWidth="0.4"
          strokeLinejoin="round"
        />
        <path d="M143 104 C150 114 158 122 168 130" fill="none" stroke="#E88A95" strokeWidth="0.5" opacity="0.42" strokeLinecap="round" />
        <path d="M134 108 C128 115 122 120 114 125" fill="none" stroke="#D46372" strokeWidth="0.45" opacity="0.35" strokeLinecap="round" />
        <path d="M177 151 l4 -1 M179 155 l4 -1" fill="none" stroke="#E88A95" strokeWidth="0.38" opacity="0.4" />
      </g>

      {/* Sello de lacre granate profundo con rosa grabada en relieve */}
      <g transform="translate(140 93)">
        <g className="rc-sello" filter={`url(#${sombraSelloId})`}>
          <path
            d="M-21.6 -2.8 C-22.5 -12.2 -15.2 -21.2 -5.2 -21.9 C3.8 -22.7 13.6 -19.5 18.7 -12 C23.4 -5.1 22.4 4 17.5 10.8 C12.3 18.3 3 21.4 -6 20.5 C-14.9 19.7 -21.5 12.1 -21.8 3.2 C-21.9 1.4 -21.6 -1 -21.6 -2.8 Z"
            fill={`url(#${ceraId})`}
            stroke="#33060e"
            strokeWidth="0.7"
          />
          <circle r="18.1" fill="none" stroke="#F0B4B6" strokeWidth="0.55" opacity="0.38" />
          <circle r="16.7" fill="none" stroke="#2e050c" strokeWidth="0.4" opacity="0.55" />
          <g className="rc-sello-flor" transform="translate(0 -0.5) scale(0.5)" filter={`url(#${relieveSombraId})`}>
            <circle r="22" fill="none" stroke={`url(#${relieveId})`} strokeWidth="1.2" opacity="0.5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angulo) => (
              <g key={angulo} transform={`rotate(${angulo}) translate(0 -11)`}>
                <path
                  d="M0 11 C-14 10 -19 -2 -15 -12 C-11 -20 -4 -23 0 -20 C4 -23 11 -20 15 -12 C19 -2 14 10 0 11 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#3a0710"
                  strokeWidth="0.7"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            {[22, 82, 142, 202, 262, 322].map((angulo) => (
              <g key={angulo} transform={`rotate(${angulo}) translate(0 -6)`}>
                <path
                  d="M0 8 C-11 7 -15 -2 -11.5 -10 C-8 -16 -2.5 -17.5 0 -15 C2.5 -17.5 8 -16 11.5 -10 C15 -2 11 7 0 8 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#3a0710"
                  strokeWidth="0.65"
                />
              </g>
            ))}
            <circle r="6.4" fill={`url(#${relieveId})`} stroke="#3a0710" strokeWidth="0.65" />
            <path
              d="M-3.6 0.5 C-3.8 -3.1 -0.2 -5 2.8 -4 C5.5 -3.1 6.4 0.5 4.4 3 C2.4 5.3 -1.6 5 -3 2.9"
              fill="none"
              stroke="#3a0710"
              strokeWidth="0.65"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
          <path
            d="M-14.5 -10.6 C-11.5 -15.4 -6.5 -17.8 -2.5 -18.2"
            fill="none"
            stroke="#F0B4B6"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity="0.45"
          />
          <circle cx="15.2" cy="-11.4" r="0.65" fill="#2e050c" opacity="0.5" />
        </g>
      </g>

      {/* Pétalos de rosa aislados */}
      <g className="rc-petalos-libres" aria-hidden="true">
        <path
          className="rc-petalo-libre rc-petalo-libre--1"
          d="M0 0 C-6 -1 -9 -7 -7 -12 C-4 -16 1 -17 5 -13 C8 -9 6 -3 0 0 Z"
          fill={`url(#${medId})`}
          stroke="#5c0b19"
          strokeWidth="0.32"
          transform="translate(68 60) rotate(-34)"
        />
        <path
          className="rc-petalo-libre rc-petalo-libre--2"
          d="M0 0 C-5 -1 -8 -6 -6 -10 C-3 -13 1 -14 4 -10 C6 -7 5 -3 0 0 Z"
          fill={`url(#${extId})`}
          stroke="#4f0916"
          strokeWidth="0.32"
          transform="translate(239 139) rotate(128)"
        />
        <path
          className="rc-petalo-libre rc-petalo-libre--3"
          d="M0 0 C-5 -1 -8 -6 -6 -10 C-3 -13 1 -14 4 -10 C6 -7 5 -3 0 0 Z"
          fill={`url(#${intId})`}
          stroke="#5c0b19"
          strokeWidth="0.32"
          transform="translate(176 160) rotate(64)"
        />
      </g>
    </svg>
  );
}
