import { useId } from 'react';
import type { EnvelopeArtProps } from './types';

interface Gradientes {
  petalo: string;
  petaloClaro: string;
  petaloHondo: string;
  hoja: string;
  hojaOscura: string;
}

/* Tulipan de tres petalos alargados y curvados. El origen queda en la base de la flor. */
function FlorTulipan({
  x,
  y,
  escala,
  rot,
  gradientes,
}: {
  x: number;
  y: number;
  escala: number;
  rot: number;
  gradientes: Gradientes;
}) {
  const { petalo, petaloClaro, petaloHondo, hojaOscura } = gradientes;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path
        d="M0 3 C-8 2 -15 -6 -16 -18 C-17 -26 -13 -33 -8 -32 C-4 -29 -1 -18 -1 -5 Z"
        fill={`url(#${petaloClaro})`}
        stroke="#486788"
        strokeWidth="0.45"
        strokeLinejoin="round"
      />
      <path d="M-2 -2 C-7 -9 -11 -18 -11 -26" fill="none" stroke="#3c5b7d" strokeWidth="0.35" opacity="0.45" />
      <path
        d="M0 3 C8 2 15 -6 16 -18 C17 -26 13 -33 8 -32 C4 -29 1 -18 1 -5 Z"
        fill={`url(#${petaloHondo})`}
        stroke="#3c5878"
        strokeWidth="0.45"
        strokeLinejoin="round"
      />
      <path d="M2 -2 C7 -9 11 -18 11 -26" fill="none" stroke="#2f4a6b" strokeWidth="0.35" opacity="0.4" />
      <path
        d="M0 4 C-6 -3 -8 -17 -4 -28 C-2 -34 1 -37 3 -33 C7 -24 6 -10 0 4 Z"
        fill={`url(#${petalo})`}
        stroke="#486788"
        strokeWidth="0.45"
        strokeLinejoin="round"
      />
      <path d="M0 0 C-1 -9 -1 -20 1 -28" fill="none" stroke="#39587b" strokeWidth="0.35" opacity="0.45" />
      <path
        d="M0 3 C-5 4 -8 8 -7 12 C-4 10 -1 7 0 4 Z"
        fill={`url(#${hojaOscura})`}
        stroke="#5f7769"
        strokeWidth="0.35"
      />
      <path
        d="M0 3 C5 4 8 8 7 12 C4 10 1 7 0 4 Z"
        fill={`url(#${hojaOscura})`}
        stroke="#5f7769"
        strokeWidth="0.35"
      />
    </g>
  );
}

/* Capullo cerrado de tulipan. */
function CapulloTulipan({
  x,
  y,
  escala,
  rot,
  gradientes,
}: {
  x: number;
  y: number;
  escala: number;
  rot: number;
  gradientes: Gradientes;
}) {
  const { petalo, petaloClaro, hojaOscura } = gradientes;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${escala})`}>
      <path
        d="M0 3 C-6 -2 -8 -13 -4 -23 C-2 -27 2 -27 4 -23 C8 -13 6 -2 0 3 Z"
        fill={`url(#${petaloClaro})`}
        stroke="#486788"
        strokeWidth="0.45"
      />
      <path
        d="M0 3 C-3 -4 -3 -15 0 -24 C3 -15 3 -4 0 3 Z"
        fill={`url(#${petalo})`}
        stroke="#486788"
        strokeWidth="0.35"
        strokeOpacity="0.7"
      />
      <path
        d="M0 3 C-4 2 -7 4 -7 8 C-4 7 -1 5 0 4 Z M0 3 C4 2 7 4 7 8 C4 7 1 5 0 4 Z"
        fill={`url(#${hojaOscura})`}
        stroke="#5f7769"
        strokeWidth="0.3"
      />
    </g>
  );
}

/* Hoja redondeada de eucalipto. */
function HojaEucalipto({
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
      <ellipse rx="6.2" ry="10.2" fill={fill} stroke={borde} strokeWidth="0.4" />
      <path d="M0 -8 L0 8" fill="none" stroke={borde} strokeWidth="0.35" opacity="0.55" />
    </g>
  );
}

/* Sobre marfil con solapa azul porcelana, tulipanes azules asimetricos y sello de lacre azul acero. */
export function TulipanEnvelopeArt({ abierta, titulo }: EnvelopeArtProps) {
  const id = useId().replaceAll(':', '');
  const papelId = `${id}-tl-papel`;
  const solapaId = `${id}-tl-solapa`;
  const bolsilloId = `${id}-tl-bolsillo`;
  const petaloId = `${id}-tl-petalo`;
  const petaloClaroId = `${id}-tl-petalo-claro`;
  const petaloHondoId = `${id}-tl-petalo-hondo`;
  const hojaId = `${id}-tl-hoja`;
  const hojaOscuraId = `${id}-tl-hoja-oscura`;
  const ceraId = `${id}-tl-cera`;
  const relieveId = `${id}-tl-relieve`;
  const cintaId = `${id}-tl-cinta`;
  const granoId = `${id}-tl-grano`;
  const sombraSelloId = `${id}-tl-sombra-sello`;
  const relieveSombraId = `${id}-tl-relieve-sombra`;

  const gradientes: Gradientes = {
    petalo: petaloId,
    petaloClaro: petaloClaroId,
    petaloHondo: petaloHondoId,
    hoja: hojaId,
    hojaOscura: hojaOscuraId,
  };

  return (
    <svg
      className="envelope-art envelope-art--tulipan"
      data-open={abierta}
      viewBox="0 0 280 190"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={papelId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#FDFBF6" />
          <stop offset="0.55" stopColor="#F8F5EE" />
          <stop offset="1" stopColor="#EFEAE0" />
        </linearGradient>
        <linearGradient id={solapaId} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop stopColor="#B4C8DD" />
          <stop offset="0.5" stopColor="#8AA6C3" />
          <stop offset="1" stopColor="#6D8CAE" />
        </linearGradient>
        <linearGradient id={bolsilloId} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#F5F1E8" />
          <stop offset="1" stopColor="#E8E4DC" />
        </linearGradient>
        <linearGradient id={petaloId} x1="0" y1="0" x2="0.4" y2="1">
          <stop stopColor="#A9C3DD" />
          <stop offset="0.55" stopColor="#7596BA" />
          <stop offset="1" stopColor="#4F7097" />
        </linearGradient>
        <linearGradient id={petaloClaroId} x1="0" y1="0" x2="0.4" y2="1">
          <stop stopColor="#D2E0EE" />
          <stop offset="0.55" stopColor="#A3BED9" />
          <stop offset="1" stopColor="#7E9DBF" />
        </linearGradient>
        <linearGradient id={petaloHondoId} x1="0" y1="0" x2="0.4" y2="1">
          <stop stopColor="#8BAACB" />
          <stop offset="0.55" stopColor="#5E80A8" />
          <stop offset="1" stopColor="#3F5F85" />
        </linearGradient>
        <linearGradient id={hojaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#A7B8A9" />
          <stop offset="1" stopColor="#8A9F92" />
        </linearGradient>
        <linearGradient id={hojaOscuraId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#82998C" />
          <stop offset="1" stopColor="#6C857A" />
        </linearGradient>
        <radialGradient id={ceraId} cx="34%" cy="26%" r="78%">
          <stop stopColor="#6C8DAE" />
          <stop offset="0.5" stopColor="#466785" />
          <stop offset="0.86" stopColor="#34506C" />
          <stop offset="1" stopColor="#273E57" />
        </radialGradient>
        <linearGradient id={relieveId} x1="0" y1="0" x2="0.8" y2="1">
          <stop stopColor="#EAF2F9" />
          <stop offset="0.55" stopColor="#BCD2E5" />
          <stop offset="1" stopColor="#8FAECC" />
        </linearGradient>
        <linearGradient id={cintaId} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#C6D8E9" />
          <stop offset="0.55" stopColor="#9AB6D1" />
          <stop offset="1" stopColor="#7A99BA" />
        </linearGradient>
        <filter id={granoId} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.88" numOctaves="2" seed="31" result="ruido" />
          <feColorMatrix
            in="ruido"
            type="matrix"
            values="0 0 0 0 0.45  0 0 0 0 0.42  0 0 0 0 0.37  0 0 0 0 0.2 0"
          />
        </filter>
        <filter id={sombraSelloId} x="-35%" y="-40%" width="170%" height="190%">
          <feDropShadow dx="0" dy="1.6" stdDeviation="1.4" floodColor="#1d314a" floodOpacity="0.34" />
        </filter>
        <filter id={relieveSombraId} x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="0.8" stdDeviation="0.45" floodColor="#14283f" floodOpacity="0.48" />
        </filter>
      </defs>

      {titulo && <title>{titulo}</title>}

      {/* Sombra del sobre */}
      <rect x="24" y="55" width="240" height="116" rx="4" fill="#1d314a" opacity="0.1" />

      {/* Cuerpo de papel blanco marfil con textura muy sutil */}
      <rect x="20" y="46" width="240" height="122" rx="4" fill={`url(#${papelId})`} />
      <rect x="20" y="46" width="240" height="122" rx="4" fill="#8a8172" filter={`url(#${granoId})`} opacity="0.42" />

      {/* Borde ornamental azul muy fino, inspirado en papelería antigua */}
      <rect x="26" y="52" width="228" height="110" rx="2" fill="none" stroke="#5F7FA6" strokeWidth="0.55" opacity="0.68" />
      <rect
        x="29.5"
        y="55.5"
        width="221"
        height="103"
        rx="1.4"
        fill="none"
        stroke="#7C97B8"
        strokeWidth="0.35"
        strokeDasharray="0.5 2.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      <g fill="none" stroke="#5F7FA6" strokeWidth="0.45" strokeLinecap="round" opacity="0.65">
        <path d="M34 63 C34 58 38 55 43 55" />
        <path d="M34 63 C31 61 30 58 31 56" strokeWidth="0.35" />
        <path d="M246 63 C246 58 242 55 237 55" />
        <path d="M246 63 C249 61 250 58 249 56" strokeWidth="0.35" />
        <path d="M34 151 C34 156 38 159 43 159" />
        <path d="M246 151 C246 156 242 159 237 159" />
      </g>
      {/* Pequeños detalles de tinta: puntos y guiones */}
      <g fill="#5F7FA6" opacity="0.6">
        <circle cx="128" cy="158" r="0.75" />
        <circle cx="135" cy="158" r="0.55" />
        <circle cx="140" cy="158" r="0.85" />
        <circle cx="145" cy="158" r="0.55" />
        <circle cx="152" cy="158" r="0.75" />
      </g>
      <path d="M112 158 H121 M159 158 H168" fill="none" stroke="#5F7FA6" strokeWidth="0.4" strokeLinecap="round" opacity="0.5" />

      {/* Solapas laterales que se abren al abrir el sobre */}
      <g className="tl-lado tl-lado--izq">
        <path d="M20 50 L132 104 L20 168 Z" fill="#EDF2F6" stroke="#B6C7D9" strokeWidth="0.55" />
      </g>
      <g className="tl-lado tl-lado--der">
        <path d="M260 50 L148 104 L260 168 Z" fill="#FBF8F2" stroke="#C3D2E0" strokeWidth="0.55" />
      </g>

      {/* Hoja interior que asoma desde el bolsillo */}
      <g className="tl-hoja-grupo">
        <rect
          className="tl-hoja"
          x="56"
          y="48"
          width="168"
          height="108"
          rx="2"
          fill="#FFFCF7"
          stroke="#B9CBDD"
          strokeWidth="0.6"
        />
        <path
          className="tl-hoja-linea"
          d="M70 62 H210 M70 66 H176"
          fill="none"
          stroke="#A9BFD4"
          strokeWidth="0.5"
          strokeLinecap="round"
        />
      </g>

      {/* Bolsillo inferior */}
      <path
        className="tl-bolsillo"
        d="M20 168 L140 90 L260 168 Z"
        fill={`url(#${bolsilloId})`}
        stroke="#B6C7D9"
        strokeWidth="0.55"
      />
      <path d="M29 165 L140 95 L251 165" fill="none" stroke="#8FA9C4" strokeWidth="0.4" opacity="0.5" />

      {/* Ramo grande asimetrico en la esquina inferior izquierda */}
      <g className="tl-ramo tl-ramo--izq" transform="translate(48 166) scale(0.98)">
        <g className="tl-ramo-mover">
          <path d="M2 0 C-2 -16 2 -34 4 -52" fill="none" stroke="#6C857A" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M-6 -2 C-10 -18 -14 -28 -18 -40" fill="none" stroke="#7D9386" strokeWidth="1" strokeLinecap="round" />
          <path d="M8 -4 C12 -14 18 -22 22 -30" fill="none" stroke="#7D9386" strokeWidth="0.95" strokeLinecap="round" />
          <HojaEucalipto x={-12} y={-26} rot={-48} escala={0.95} fill="#9BAFA0" borde="#6C857A" />
          <HojaEucalipto x={-18} y={-40} rot={-30} escala={0.78} fill="#8A9F92" borde="#60796d" />
          <HojaEucalipto x={18} y={-18} rot={52} escala={0.92} fill="#A7B8A9" borde="#6C857A" />
          <HojaEucalipto x={22} y={-31} rot={36} escala={0.74} fill="#8A9F92" borde="#60796d" />
          <HojaEucalipto x={-4} y={-10} rot={-64} escala={0.7} fill="#8A9F92" borde="#60796d" />
          <HojaEucalipto x={10} y={-40} rot={68} escala={0.62} fill="#9BAFA0" borde="#6C857A" />
          <CapulloTulipan x={-19} y={-45} escala={0.72} rot={-22} gradientes={gradientes} />
          <FlorTulipan x={4} y={-44} escala={1.16} rot={-6} gradientes={gradientes} />
        </g>
      </g>

      {/* Cinta de papel azul que asoma por el borde derecho */}
      <g className="tl-cinta">
        <path d="M247 117 L273 125 L270 133 L245 125 Z" fill={`url(#${cintaId})`} stroke="#5F7FA6" strokeWidth="0.4" />
        <path d="M251 121 L269 126.5" fill="none" stroke="#FDFBF6" strokeWidth="0.5" opacity="0.7" />
        <path d="M245 125 L251 123.5" fill="none" stroke="#486788" strokeWidth="0.4" opacity="0.5" />
      </g>

      {/* Solapa principal azul porcelana con textura de papel */}
      <g className="tl-solapa-grupo">
        <path
          className="tl-solapa"
          d="M20 46 L140 116 L260 46 Z"
          fill={`url(#${solapaId})`}
          stroke="#5F7FA6"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <path d="M20 46 L140 116 L260 46 Z" fill="#5a7896" filter={`url(#${granoId})`} opacity="0.3" />
        <path d="M33 48.5 L140 104.5 L247 48.5" fill="none" stroke="#F6FAFD" strokeWidth="0.55" opacity="0.75" />
        <path
          d="M41 49.5 L140 98 L239 49.5"
          fill="none"
          stroke="#486788"
          strokeWidth="0.35"
          strokeDasharray="0.4 2.2"
          strokeLinecap="round"
          opacity="0.55"
        />
        <g className="tl-ornamento" fill="none" stroke="#2F4A6B" strokeWidth="0.45" opacity="0.55">
          <path d="M126 80 Q140 88 154 80" strokeLinecap="round" />
          <path d="M133 84 Q140 89 147 84" strokeLinecap="round" />
          <circle cx="140" cy="90.5" r="0.9" fill="#2F4A6B" stroke="none" />
          <circle cx="119" cy="73.5" r="0.55" fill="#2F4A6B" stroke="none" />
          <circle cx="161" cy="73.5" r="0.55" fill="#2F4A6B" stroke="none" />
        </g>
      </g>

      {/* Dos tulipanes pequeños en la parte superior derecha */}
      <g className="tl-ramo tl-ramo--der" transform="translate(234 64)">
        <g className="tl-ramo-mover tl-ramo-mover--der">
          <path d="M-2 2 C-6 10 -14 18 -24 24" fill="none" stroke="#7D9386" strokeWidth="1" strokeLinecap="round" />
          <path d="M-20 22 C-28 28 -34 32 -40 34" fill="none" stroke="#8A9F92" strokeWidth="0.85" strokeLinecap="round" />
          <HojaEucalipto x={-16} y={16} rot={42} escala={0.66} fill="#A7B8A9" borde="#6C857A" />
          <HojaEucalipto x={-28} y={24} rot={30} escala={0.58} fill="#8A9F92" borde="#60796d" />
          <HojaEucalipto x={-9} y={10} rot={-22} escala={0.56} fill="#8A9F92" borde="#60796d" />
          <FlorTulipan x={0} y={0} escala={0.52} rot={12} gradientes={gradientes} />
          <FlorTulipan x={-25} y={17} escala={0.42} rot={-8} gradientes={gradientes} />
          <CapulloTulipan x={-39} y={30} escala={0.4} rot={26} gradientes={gradientes} />
        </g>
      </g>

      {/* Sello de lacre azul acero con tulipan en relieve */}
      <g transform="translate(140 94)">
        <g className="tl-sello" filter={`url(#${sombraSelloId})`}>
          <path
            d="M-21.5 -2 C-21.9 -11.4 -15.2 -19.8 -5.4 -21.4 C3 -22.8 12.6 -20.4 18.2 -13 C23.2 -6.4 22.7 2.7 18.3 9.9 C13.3 17.9 4.2 22 -4.7 21.2 C-14.3 20.3 -21.2 12.5 -21.9 3.1 C-22.1 1.4 -21.6 -0.3 -21.5 -2 Z"
            fill={`url(#${ceraId})`}
            stroke="#243d58"
            strokeWidth="0.7"
          />
          <circle r="18.1" fill="none" stroke="#DCE9F4" strokeWidth="0.55" opacity="0.45" />
          <circle r="16.7" fill="none" stroke="#1f354e" strokeWidth="0.4" opacity="0.45" />
          <g className="tl-sello-flor" filter={`url(#${relieveSombraId})`}>
            <path
              d="M0 10 C-6 8.5 -10.5 2 -10.5 -5.5 C-10.5 -10.5 -8 -14 -4.5 -13 C-1.5 -10.5 0 -4.5 0 3 Z"
              fill={`url(#${relieveId})`}
              stroke="#1d344d"
              strokeWidth="0.4"
              strokeLinejoin="round"
            />
            <path
              d="M0 10 C6 8.5 10.5 2 10.5 -5.5 C10.5 -10.5 8 -14 4.5 -13 C1.5 -10.5 0 -4.5 0 3 Z"
              fill={`url(#${relieveId})`}
              stroke="#1d344d"
              strokeWidth="0.4"
              strokeLinejoin="round"
            />
            <path
              d="M0 11 C-3.5 5 -4.5 -3.5 -1.6 -11 C0.5 -15.5 2.8 -15 3.6 -10.5 C5 3 3 -4 0 11 Z"
              fill={`url(#${relieveId})`}
              stroke="#1d344d"
              strokeWidth="0.4"
              strokeLinejoin="round"
            />
            <path
              d="M0 11 V16.5 M0 15.5 C-3.6 16.4 -5.4 18.2 -4.6 20 M0 15.5 C3.6 16.4 5.4 18.2 4.6 20"
              fill="none"
              stroke="#1d344d"
              strokeWidth="0.55"
              strokeLinecap="round"
              opacity="0.75"
            />
          </g>
          <path
            d="M-14.4 -10.4 C-11.4 -15.4 -6.4 -17.7 -2.4 -18.1"
            fill="none"
            stroke="#DCE9F4"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity="0.45"
          />
        </g>
      </g>

      {/* Par de petalos sueltos cerca de los bordes */}
      <g className="tl-petalos-libres" aria-hidden="true">
        <path
          className="tl-petalo-libre tl-petalo-libre--1"
          d="M0 0 C-5 -1 -8 -6 -6 -11 C-4 -14 0 -15 3 -12 C6 -8 5 -3 0 0 Z"
          fill={`url(#${petaloClaroId})`}
          stroke="#486788"
          strokeWidth="0.3"
          transform="translate(30 60) rotate(-38)"
        />
        <path
          className="tl-petalo-libre tl-petalo-libre--2"
          d="M0 0 C-5 -1 -8 -6 -6 -11 C-4 -14 0 -15 3 -12 C6 -8 5 -3 0 0 Z"
          fill={`url(#${petaloId})`}
          stroke="#486788"
          strokeWidth="0.3"
          transform="translate(252 142) rotate(126)"
        />
        <path
          className="tl-petalo-libre tl-petalo-libre--3"
          d="M0 0 C-4 -1 -6 -5 -4.5 -9 C-3 -11.5 0 -12 2.4 -9.8 C4.8 -6.5 4 -2.4 0 0 Z"
          fill={`url(#${petaloHondoId})`}
          stroke="#486788"
          strokeWidth="0.3"
          transform="translate(82 154) rotate(48)"
        />
      </g>
    </svg>
  );
}
