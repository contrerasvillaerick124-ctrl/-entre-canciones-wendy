import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

interface PaletaGirasol {
  petaloExt: string;
  petaloInt: string;
  centro: string;
  hoja: string;
  hojaOscura: string;
}

/* Girasol botanico: dos coronas de petalos alargados y centro de semillas marrones. */
function FlorGirasol({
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
  paleta: PaletaGirasol;
}) {
  const exteriores = Array.from({ length: 18 }, (_, i) => i * 20);
  const interiores = Array.from({ length: 14 }, (_, i) => i * (360 / 14) + 12.8);
  const semillas = [
    [-5.4, -3.2, 0.95], [-1.2, -5.8, 0.9], [3.4, -4.2, 0.92], [5.7, -0.4, 0.88],
    [4, 3.6, 0.94], [0.2, 5.5, 0.9], [-3.9, 3.7, 0.9], [-6, 0.3, 0.86],
    [-2.8, -1.8, 0.72], [0.9, -2.9, 0.72], [2.9, -0.2, 0.72], [1.6, 2.4, 0.72],
    [-1.5, 2.3, 0.72], [-2.9, 0.4, 0.72], [0.1, 0.2, 0.68],
  ];

  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      {exteriores.map((angulo, indice) => (
        <g key={angulo} transform={`rotate(${angulo}) translate(0 ${indice % 2 ? -20.4 : -19.6})`}>
          <path
            d="M0 7 C-7 4 -9 -6 -3.8 -17 C-1.8 -21 1.4 -21.2 3.6 -17.5 C9.4 -7 7.4 4 0 7 Z"
            fill={`url(#${paleta.petaloExt})`}
            stroke="#966a1d"
            strokeWidth="0.4"
            strokeLinejoin="round"
          />
          <path d="M0 4 C-1 -3 -0.5 -11 1.2 -17" fill="none" stroke="#B27c20" strokeWidth="0.35" opacity="0.55" />
        </g>
      ))}
      {interiores.map((angulo) => (
        <g key={`i-${angulo}`} transform={`rotate(${angulo}) translate(0 -13.8) scale(0.8)`}>
          <path
            d="M0 7 C-6.6 4 -8.4 -6 -3.4 -16 C-1.6 -19.6 1.4 -19.8 3.2 -16.4 C8.4 -6.6 6.6 3.6 0 7 Z"
            fill={`url(#${paleta.petaloInt})`}
            stroke="#A87620"
            strokeWidth="0.38"
            strokeLinejoin="round"
          />
          <path d="M0 3.5 C-0.8 -3 -0.4 -10 1 -15.5" fill="none" stroke="#D29B33" strokeWidth="0.32" opacity="0.55" />
        </g>
      ))}
      <circle r="11.2" fill={`url(#${paleta.centro})`} stroke="#4A2B13" strokeWidth="0.7" />
      <circle r="8.9" fill="none" stroke="#C6964A" strokeWidth="0.45" opacity="0.62" />
      <circle r="5.9" fill="none" stroke="#321b0c" strokeWidth="0.42" opacity="0.65" strokeDasharray="0.7 1.7" />
      {semillas.map(([cx, cy, r], indice) => (
        <circle
          key={indice}
          cx={cx}
          cy={cy}
          r={r}
          fill={indice % 3 === 0 ? '#C9975A' : '#6d4728'}
          stroke="#2f1a0b"
          strokeWidth="0.3"
          opacity="0.9"
        />
      ))}
      <circle r="1.7" fill="#9B6433" stroke="#321a0b" strokeWidth="0.4" />
    </g>
  );
}

/* Hoja de girasol con nervaduras delicadas. */
function HojaGirasol({
  x,
  y,
  rot,
  escala,
  fill,
  borde,
  className,
}: {
  x: number;
  y: number;
  rot: number;
  escala: number;
  fill: string;
  borde: string;
  className?: string;
}) {
  return (
    <g className={className} transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path
        d="M0 0 C8 -12 24 -16 38 -8 C32 5 15 12 0 0 Z"
        fill={`url(#${fill})`}
        stroke={borde}
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path
        d="M2 -1 C14 -5 24 -7 35 -8 M10 -4 C13 -1 17 1 22 3 M18 -6 C22 -4 26 -2 30 1 M12 -5 C14 -8 17 -10 21 -11 M23 -7 C25 -9 27 -10 30 -11"
        fill="none"
        stroke={borde}
        strokeWidth="0.38"
        opacity="0.62"
        strokeLinecap="round"
      />
    </g>
  );
}

/* Brote de girasol aun envuelto por los sepalos. */
function CapulloGirasol({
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
  paleta: PaletaGirasol;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path
        d="M0 5 C-6 0 -7 -9 -3 -16 C-1 -19.5 2 -19.5 4 -16 C8 -9 6 0 0 5 Z"
        fill={`url(#${paleta.petaloInt})`}
        stroke="#966a1d"
        strokeWidth="0.42"
      />
      <path
        d="M0 5 C-4 2 -6 4 -6 9 C-3 8 -1 6 0 5 Z M0 5 C4 2 6 4 6 9 C3 8 1 6 0 5 Z M0 5 C-2 -1 -5 -4 -7 -4 C-5 0 -2 3 0 5 Z M0 5 C2 -1 5 -4 7 -4 C5 0 2 3 0 5 Z"
        fill={`url(#${paleta.hojaOscura})`}
        stroke="#3f4a26"
        strokeWidth="0.35"
      />
      <path d="M0 7 V21" fill="none" stroke="#55633a" strokeWidth="0.95" strokeLinecap="round" />
    </g>
  );
}

/* Sobre crema con solapa amarillo mantequilla, girasoles asimetricos y sello de lacre mostaza. */
export function GirasolEnvelopeArt({ abierta, titulo }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  const papelId = `${id}-gs-papel`;
  const solapaId = `${id}-gs-solapa`;
  const bolsilloId = `${id}-gs-bolsillo`;
  const petaloExtId = `${id}-gs-petalo-ext`;
  const petaloIntId = `${id}-gs-petalo-int`;
  const centroId = `${id}-gs-centro`;
  const hojaId = `${id}-gs-hoja`;
  const hojaOscuraId = `${id}-gs-hoja-oscura`;
  const cintaId = `${id}-gs-cinta`;
  const ceraId = `${id}-gs-cera`;
  const relieveId = `${id}-gs-relieve`;
  const granoId = `${id}-gs-grano`;
  const sombraSelloId = `${id}-gs-sombra-sello`;
  const relieveSombraId = `${id}-gs-relieve-sombra`;

  const paleta: PaletaGirasol = {
    petaloExt: petaloExtId,
    petaloInt: petaloIntId,
    centro: centroId,
    hoja: hojaId,
    hojaOscura: hojaOscuraId,
  };

  return (
    <svg
      className="envelope-art envelope-art--girasol"
      data-open={abierta}
      viewBox="0 0 280 190"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={papelId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FFFCF2" />
          <stop offset="0.55" stopColor="#F8F0DC" />
          <stop offset="1" stopColor="#EDE0C2" />
        </linearGradient>
        <linearGradient id={solapaId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#F8E8B4" />
          <stop offset="0.5" stopColor="#EFD68C" />
          <stop offset="1" stopColor="#E1BE69" />
        </linearGradient>
        <linearGradient id={bolsilloId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FBF5E6" />
          <stop offset="1" stopColor="#EFE3C8" />
        </linearGradient>
        <linearGradient id={petaloExtId} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#F7D76C" />
          <stop offset="0.55" stopColor="#EAB73E" />
          <stop offset="1" stopColor="#CC9126" />
        </linearGradient>
        <linearGradient id={petaloIntId} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop stopColor="#FCEBA8" />
          <stop offset="0.55" stopColor="#F3CB59" />
          <stop offset="1" stopColor="#DCA133" />
        </linearGradient>
        <radialGradient id={centroId} cx="42%" cy="38%" r="68%">
          <stop stopColor="#9A6A33" />
          <stop offset="0.6" stopColor="#6F4724" />
          <stop offset="1" stopColor="#442811" />
        </radialGradient>
        <linearGradient id={hojaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8A9A58" />
          <stop offset="1" stopColor="#5E6D3B" />
        </linearGradient>
        <linearGradient id={hojaOscuraId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#707F47" />
          <stop offset="1" stopColor="#48562F" />
        </linearGradient>
        <linearGradient id={cintaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#EBCB7C" />
          <stop offset="0.5" stopColor="#CE9D45" />
          <stop offset="1" stopColor="#A5762C" />
        </linearGradient>
        <radialGradient id={ceraId} cx="34%" cy="26%" r="78%">
          <stop stopColor="#EFC161" />
          <stop offset="0.5" stopColor="#C48F32" />
          <stop offset="0.86" stopColor="#9A6B20" />
          <stop offset="1" stopColor="#7A5217" />
        </radialGradient>
        <linearGradient id={relieveId} x1="0" y1="0" x2="0.8" y2="1">
          <stop stopColor="#FCEBB0" />
          <stop offset="0.55" stopColor="#E7BA58" />
          <stop offset="1" stopColor="#C49034" />
        </linearGradient>
        <filter id={granoId} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.88" numOctaves="2" seed="37" result="ruido" />
          <feColorMatrix
            in="ruido"
            type="matrix"
            values="0 0 0 0 0.5  0 0 0 0 0.42  0 0 0 0 0.27  0 0 0 0 0.2 0"
          />
        </filter>
        <filter id={sombraSelloId} x="-35%" y="-40%" width="170%" height="190%">
          <feDropShadow dx="0" dy="1.7" stdDeviation="1.5" floodColor="#4b3210" floodOpacity="0.4" />
        </filter>
        <filter id={relieveSombraId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0.8" stdDeviation="0.45" floodColor="#4a300e" floodOpacity="0.48" />
        </filter>
      </defs>

      {titulo && <title>{titulo}</title>}

      {/* Sombra del sobre */}
      <rect x="24" y="55" width="240" height="116" rx="3" fill="#4a3a1c" opacity="0.1" />

      {/* Cuerpo de papel crema */}
      <rect x="20" y="46" width="240" height="122" rx="3" fill={`url(#${papelId})`} />
      <rect x="20" y="46" width="240" height="122" rx="3" fill="#8b7a58" filter={`url(#${granoId})`} opacity="0.42" />

      {/* Marco fino en dorado envejecido */}
      <rect x="26" y="52" width="228" height="110" rx="1.8" fill="none" stroke="#A97B2C" strokeWidth="0.58" opacity="0.76" />
      <rect
        x="29.5"
        y="55.5"
        width="221"
        height="103"
        rx="1.2"
        fill="none"
        stroke="#C0913C"
        strokeWidth="0.36"
        strokeDasharray="0.5 2.3"
        strokeLinecap="round"
        opacity="0.72"
      />
      <g fill="none" stroke="#A97B2C" strokeWidth="0.42" strokeLinecap="round" opacity="0.72">
        <path d="M34 63 C34 58 38 55 43 55" />
        <path d="M246 63 C246 58 242 55 237 55" />
        <path d="M34 151 C34 156 38 159 43 159" />
        <path d="M246 151 C246 156 242 159 237 159" />
        <path d="M34 63 C31.6 61.2 30.6 58.6 31.4 56.6" strokeWidth="0.34" />
        <path d="M246 63 C248.4 61.2 249.4 58.6 248.6 56.6" strokeWidth="0.34" />
        <path d="M34 151 C31.6 152.8 30.6 155.4 31.4 157.4" strokeWidth="0.34" />
        <path d="M246 151 C248.4 152.8 249.4 155.4 248.6 157.4" strokeWidth="0.34" />
      </g>
      {/* Semillas y puntos discretos */}
      <g fill="#A97B2C" opacity="0.55">
        <ellipse cx="124" cy="158" rx="1.1" ry="0.6" transform="rotate(-24 124 158)" />
        <ellipse cx="131" cy="158.4" rx="0.9" ry="0.5" transform="rotate(18 131 158.4)" />
        <ellipse cx="140" cy="158" rx="1.15" ry="0.6" transform="rotate(-12 140 158)" />
        <ellipse cx="149" cy="158.4" rx="0.9" ry="0.5" transform="rotate(24 149 158.4)" />
        <ellipse cx="156" cy="158" rx="1.05" ry="0.58" transform="rotate(-18 156 158)" />
      </g>
      <path d="M106 158 H116 M164 158 H174" fill="none" stroke="#A97B2C" strokeWidth="0.38" strokeLinecap="round" opacity="0.5" />

      {/* Solapas laterales */}
      <g className="gs-lado gs-lado--izq">
        <path d="M20 50 L132 104 L20 168 Z" fill="#F5E9CB" stroke="#B98B39" strokeWidth="0.5" strokeOpacity="0.5" />
      </g>
      <g className="gs-lado gs-lado--der">
        <path d="M260 50 L148 104 L260 168 Z" fill="#FCF5E2" stroke="#B98B39" strokeWidth="0.5" strokeOpacity="0.5" />
      </g>

      {/* Hoja interior */}
      <g className="gs-hoja-grupo">
        <rect
          className="gs-hoja"
          x="56"
          y="48"
          width="168"
          height="108"
          rx="1.5"
          fill="#FFFCF2"
          stroke="#B98B39"
          strokeWidth="0.55"
          strokeOpacity="0.58"
        />
        <path
          className="gs-hoja-linea"
          d="M70 62 H210 M70 66 H176"
          fill="none"
          stroke="#B98B39"
          strokeWidth="0.5"
          strokeLinecap="round"
          opacity="0.62"
        />
        <g transform="translate(195 66) scale(0.3)" fill="#B98B39" opacity="0.76">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angulo) => (
            <ellipse key={angulo} cx="0" cy="-9" rx="2.2" ry="5.4" transform={`rotate(${angulo})`} />
          ))}
          <circle r="4.4" fill="#8A641E" />
        </g>
      </g>

      {/* Bolsillo inferior */}
      <path
        className="gs-bolsillo"
        d="M20 168 L140 89 L260 168 Z"
        fill={`url(#${bolsilloId})`}
        stroke="#B98B39"
        strokeWidth="0.52"
        strokeOpacity="0.55"
      />
      <path d="M28 165 L140 94 L252 165" fill="none" stroke="#B98B39" strokeWidth="0.4" opacity="0.45" />

      {/* Girasol pequeno en la esquina inferior izquierda */}
      <g className="gs-ramo gs-ramo--izq" transform="translate(34 166)">
        <g className="gs-ramo-mover">
          <path d="M0 0 C4 -12 10 -21 18 -30" fill="none" stroke="#55633a" strokeWidth="1.3" strokeLinecap="round" />
          <HojaGirasol x={3} y={-6} rot={-158} escala={0.68} fill={hojaOscuraId} borde="#3f4a26" />
          <HojaGirasol x={8} y={-14} rot={-26} escala={0.74} fill={hojaId} borde="#3f4a26" />
          <HojaGirasol x={10} y={-18} rot={158} escala={0.6} fill={hojaOscuraId} borde="#3f4a26" />
          <FlorGirasol x={20} y={-31} escala={0.58} rot={9} paleta={paleta} />
        </g>
      </g>

      {/* Solapa principal amarillo mantequilla */}
      <g className="gs-solapa-grupo">
        <path
          className="gs-solapa"
          d="M20 46 L140 116 L260 46 Z"
          fill={`url(#${solapaId})`}
          stroke="#A97A2A"
          strokeWidth="0.68"
          strokeLinejoin="round"
        />
        <path d="M20 46 L140 116 L260 46 Z" fill="#8f6b2a" filter={`url(#${granoId})`} opacity="0.24" />
        <path d="M33 48.5 L140 104.5 L247 48.5" fill="none" stroke="#FFF9E4" strokeWidth="0.55" opacity="0.85" />
        <path
          d="M41 49.5 L140 98 L239 49.5"
          fill="none"
          stroke="#A97A2A"
          strokeWidth="0.35"
          strokeDasharray="0.4 2.2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <g className="gs-ornamento" fill="none" stroke="#8F6520" strokeWidth="0.4" strokeLinecap="round" opacity="0.6">
          <path d="M116 78 C123 73.6 131 72 140 72 C149 72 157 73.6 164 78" />
          <path d="M124 81 C130 78.8 135 78 140 78 C145 78 150 78.8 156 81" strokeWidth="0.32" />
          <path d="M108 75 l2.2 1.8 -2.2 1.8 -2.2 -1.8 Z M172 75 l2.2 1.8 -2.2 1.8 -2.2 -1.8 Z" fill="#8F6520" stroke="none" />
        </g>
      </g>

      {/* Girasol grande en la esquina superior derecha, con brote */}
      <g className="gs-ramo gs-ramo--der" transform="translate(252 110)">
        <g className="gs-ramo-mover gs-ramo-mover--der">
          <path d="M0 0 C-2 -12 -10 -24 -26 -40" fill="none" stroke="#55633a" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M-12 -22 C-6 -30 2 -38 10 -42" fill="none" stroke="#68784a" strokeWidth="1.05" strokeLinecap="round" />
          <HojaGirasol x={-2} y={-8} rot={-148} escala={0.95} fill={hojaId} borde="#3f4a26" />
          <HojaGirasol x={-8} y={-18} rot={-28} escala={0.85} fill={hojaOscuraId} borde="#3f4a26" />
          <HojaGirasol x={-18} y={-30} rot={-142} escala={0.72} fill={hojaId} borde="#3f4a26" />
          <HojaGirasol x={-16} y={-28} rot={40} escala={0.62} fill={hojaOscuraId} borde="#3f4a26" />
          <CapulloGirasol x={11} y={-43} escala={0.7} rot={38} paleta={paleta} />
          <FlorGirasol x={-26} y={-40} escala={0.94} rot={8} paleta={paleta} />
        </g>
      </g>

      {/* Cinta de tela color miel detrás del sello */}
      <g className="gs-cinta">
        <path
          d="M135 102 C124 104 113 110 104 119 L109 129 C119 121 128 114 141 109 Z"
          fill={`url(#${cintaId})`}
          stroke="#8D6628"
          strokeWidth="0.4"
          strokeLinejoin="round"
        />
        <path
          d="M146 102 C155 108 163 117 168 128 L178 124 C172 112 162 102 149 97 Z"
          fill={`url(#${cintaId})`}
          stroke="#8D6628"
          strokeWidth="0.4"
          strokeLinejoin="round"
        />
        <path d="M136 104 C126 106 116 111 108 119" fill="none" stroke="#F8E6B0" strokeWidth="0.5" opacity="0.6" strokeLinecap="round" />
        <path d="M151 103 C159 110 164 118 168 126" fill="none" stroke="#F8E6B0" strokeWidth="0.45" opacity="0.5" strokeLinecap="round" />
        <path d="M109 121 l8 7 M113 117 l8 7 M170 122 l6 5 M166 126 l6 5" fill="none" stroke="#7D5A22" strokeWidth="0.35" strokeDasharray="0.8 1.4" opacity="0.55" />
      </g>

      {/* Sello de lacre dorado mostaza con girasol grabado en relieve */}
      <g transform="translate(140 93)">
        <g className="gs-sello" filter={`url(#${sombraSelloId})`}>
          <path
            d="M-21.7 -2.9 C-22.5 -12.4 -15 -21.1 -5.2 -21.8 C3.7 -22.7 13.4 -19.7 18.6 -12 C23.3 -5.2 22.5 3.9 17.6 10.7 C12.4 18.2 3.1 21.4 -6 20.5 C-14.9 19.7 -21.5 12 -21.8 3.2 C-21.9 1.4 -21.7 -1 -21.7 -2.9 Z"
            fill={`url(#${ceraId})`}
            stroke="#6A4715"
            strokeWidth="0.7"
          />
          <circle r="18.1" fill="none" stroke="#FCEBB0" strokeWidth="0.55" opacity="0.42" />
          <circle r="16.7" fill="none" stroke="#5c3c11" strokeWidth="0.4" opacity="0.55" />
          <g className="gs-sello-flor" transform="translate(0 0.5) scale(0.46)" filter={`url(#${relieveSombraId})`}>
            {Array.from({ length: 14 }, (_, i) => i * (360 / 14)).map((angulo) => (
              <g key={angulo} transform={`rotate(${angulo}) translate(0 -23)`}>
                <path
                  d="M0 8 C-7 4 -8.6 -6 -3.6 -18 C-1.8 -22 1.6 -22.2 3.4 -18 C8.6 -6 7 4 0 8 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#5f3f12"
                  strokeWidth="0.65"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            {Array.from({ length: 10 }, (_, i) => i * 36 + 18).map((angulo) => (
              <g key={angulo} transform={`rotate(${angulo}) translate(0 -14) scale(0.8)`}>
                <path
                  d="M0 7 C-6.6 4 -8 -6 -3.4 -16 C-1.8 -19.6 1.4 -19.8 3.2 -16.4 C8 -6.6 6.6 3.6 0 7 Z"
                  fill={`url(#${relieveId})`}
                  stroke="#5f3f12"
                  strokeWidth="0.65"
                  strokeLinejoin="round"
                />
              </g>
            ))}
            <circle r="13.5" fill="#8A5C26" stroke="#4E3210" strokeWidth="0.8" />
            <circle r="10" fill="none" stroke="#E2B860" strokeWidth="0.6" strokeDasharray="1.4 2.4" opacity="0.8" />
            <circle r="6" fill="none" stroke="#4E3210" strokeWidth="0.55" opacity="0.65" strokeDasharray="0.9 2" />
            <circle r="2.6" fill="#B37F35" stroke="#4E3210" strokeWidth="0.55" />
          </g>
          <path
            d="M-14.5 -10.6 C-11.5 -15.4 -6.5 -17.8 -2.5 -18.2"
            fill="none"
            stroke="#FFE9A8"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity="0.55"
          />
          <circle cx="15.2" cy="-11.4" r="0.65" fill="#5c3c11" opacity="0.5" />
        </g>
      </g>

      {/* Hojas sueltas */}
      <HojaGirasol className="gs-hoja-libre gs-hoja-libre--1" x={84} y={114} rot={-26} escala={0.52} fill={hojaId} borde="#3f4a26" />
      <HojaGirasol className="gs-hoja-libre gs-hoja-libre--2" x={196} y={154} rot={148} escala={0.46} fill={hojaOscuraId} borde="#3f4a26" />
    </svg>
  );
}
