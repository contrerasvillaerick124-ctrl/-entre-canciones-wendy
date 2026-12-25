import { useEffect, useId, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import { Play, Pause, RefreshCw } from 'lucide-react';
import type { CancionActiva, EstadoReproduccion } from '../../hooks/useAudioPlayer';
import '../../styles/anim/vinyl-player.css';

interface VinylPlayerProps {
  cancion: CancionActiva | null;
  estado: EstadoReproduccion;
  esReproducible: boolean;
  onToggle: () => void;
  onReiniciar?: () => void;
  tamano?: 'grande' | 'pequeno';
  enlaceExterno?: string;
}

const SURCOS = [34, 42, 50, 58, 66, 74, 82, 90];

export function VinylPlayer({
  cancion,
  estado,
  esReproducible,
  onToggle,
  onReiniciar,
  tamano = 'grande',
  enlaceExterno,
}: VinylPlayerProps) {
  const girando = estado === 'reproduciendo';
  const reducirMovimiento = useReducedMotion();
  const id = useId().replaceAll(':', '');
  const clipId = `${id}-portada`;
  const portadaActual = cancion?.portada;
  const [portadaFallida, setPortadaFallida] = useState<string | null>(null);
  const rotacion = useMotionValue(0);
  const reproduciaAntes = useRef(false);

  useEffect(() => {
    const veniaReproduciendo = reproduciaAntes.current;
    reproduciaAntes.current = girando;
    let cancelado = false;
    let aceleracion: ReturnType<typeof animate> | undefined;
    let giroContinuo: ReturnType<typeof animate> | undefined;
    let frenado: ReturnType<typeof animate> | undefined;

    if (girando && !reducirMovimiento) {
      const inicio = rotacion.get();
      aceleracion = animate(rotacion, inicio + 36, { duration: 1.1, ease: 'easeIn' });
      void aceleracion.then(() => {
        if (!cancelado) {
          giroContinuo = animate(rotacion, inicio + 396, {
            duration: 8,
            ease: 'linear',
            repeat: Infinity,
            repeatType: 'loop',
          });
        }
      });
    } else if (veniaReproduciendo) {
      const inicio = rotacion.get();
      frenado = animate(rotacion, inicio + (reducirMovimiento ? 0 : 12), {
        duration: reducirMovimiento ? 0.01 : 0.7,
        ease: 'easeOut',
      });
    }

    return () => {
      cancelado = true;
      aceleracion?.stop();
      giroContinuo?.stop();
      frenado?.stop();
    };
  }, [girando, reducirMovimiento, rotacion]);

  return (
    <div className={`vinyl-player ${girando ? 'reproduciendo' : ''}`} data-tamano={tamano}>
      <div className="vinyl-base">
        <svg viewBox="0 0 400 360" className="vinyl-svg" role="img" aria-label="Tocadiscos de vinilo">
          <defs>
            <linearGradient id={`${id}-madera`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#eadfd1" />
              <stop offset="0.52" stopColor="#d8c9b5" />
              <stop offset="1" stopColor="#bba78f" />
            </linearGradient>
            <radialGradient id={`${id}-plato`} cx="35%" cy="28%">
              <stop offset="0" stopColor="#807b88" />
              <stop offset="0.72" stopColor="#4a4652" />
              <stop offset="1" stopColor="#343044" />
            </radialGradient>
            <radialGradient id={`${id}-vinilo`} cx="32%" cy="24%">
              <stop offset="0" stopColor="#484550" />
              <stop offset="0.55" stopColor="#201f25" />
              <stop offset="1" stopColor="#111116" />
            </radialGradient>
            <linearGradient id={`${id}-reflejo`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.32" />
              <stop offset="0.55" stopColor="#c5a9c8" stopOpacity="0.08" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <clipPath id={clipId}><circle cx="170" cy="190" r="27" /></clipPath>
          </defs>

          <ellipse cx="202" cy="321" rx="158" ry="16" fill="#343044" opacity="0.13" />
          <rect x="20" y="45" width="360" height="260" rx="25" fill={`url(#${id}-madera)`} />
          <rect x="27" y="52" width="346" height="246" rx="20" fill="none" stroke="#fffaf4" strokeOpacity="0.55" />
          <path d="M43 73h314M40 282h320" stroke="#a78f76" strokeOpacity="0.24" strokeWidth="1" />
          <path d="M47 79h115M42 287h98" stroke="#fffaf4" strokeOpacity="0.4" strokeWidth="2" />

          <circle cx="170" cy="190" r="111" fill="#343044" opacity="0.2" />
          <circle cx="170" cy="184" r="109" fill={`url(#${id}-plato)`} stroke="#a9a5ac" strokeOpacity="0.58" strokeWidth="2" />
          <circle cx="170" cy="184" r="101" fill="#d9d4d8" opacity="0.26" />
          <circle cx="170" cy="184" r="96" fill={`url(#${id}-vinilo)`} />

          <motion.g
            className="disco-vinilo"
            style={{ rotate: rotacion, transformOrigin: '170px 184px' }}
          >
            <circle cx="170" cy="184" r="96" fill="none" />
            {SURCOS.map((radio, index) => (
              <circle key={radio} cx="170" cy="184" r={radio} fill="none"
                stroke={index % 2 ? '#aaa4b0' : '#fff'} strokeOpacity={index % 2 ? 0.17 : 0.09} strokeWidth="1" />
            ))}
            <path d="M111 112a88 88 0 0 1 94-11" fill="none" stroke={`url(#${id}-reflejo)`} strokeWidth="15" strokeLinecap="round" />
            <circle cx="170" cy="184" r="29" fill="#f7f3ee" />
            {portadaActual && portadaFallida !== portadaActual ? (
              <image href={portadaActual} x="143" y="157" width="54" height="54" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clipId})`} onError={() => setPortadaFallida(portadaActual)} />
            ) : (
              <g>
                <circle cx="170" cy="184" r="27" fill="#c5a9c8" />
                <text x="170" y="193" textAnchor="middle" fill="#343044" fontSize="26" fontFamily="Cormorant Garamond, serif">
                  {cancion?.titulo?.trim().charAt(0).toUpperCase() || '♪'}
                </text>
              </g>
            )}
            <circle cx="170" cy="184" r="3.5" fill="#343044" />
            <circle cx="170" cy="184" r="1.2" fill="#f7f3ee" />
          </motion.g>

          <circle cx="170" cy="184" r="4" fill="#d8c9b5" stroke="#f7f3ee" strokeWidth="1" />
          <path d="M317 107v82" stroke="#343044" strokeOpacity="0.12" strokeWidth="14" strokeLinecap="round" />
          <motion.g
            className="brazo"
            style={{ transformOrigin: '340px 88px' }}
            animate={{ rotate: girando ? -1 : -35 }}
            transition={{ duration: reducirMovimiento ? 0.01 : girando ? 1.25 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <path d="M340 88 267 180" fill="none" stroke="#514c59" strokeWidth="7" strokeLinecap="round" />
            <path d="M337 91 268 179" fill="none" stroke="#e4dde5" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" />
            <path d="m267 180-7 9 12-5" fill="#c5a9c8" stroke="#514c59" strokeWidth="1.5" strokeLinejoin="round" />
            <circle cx="340" cy="88" r="13" fill="#6b6572" />
            <circle cx="340" cy="88" r="8" fill="#d8c9b5" stroke="#f7f3ee" strokeWidth="1.5" />
            <circle cx="340" cy="88" r="3" fill="#5a5466" />
          </motion.g>

          <circle cx="65" cy="90" r="5" fill={girando ? '#c5a9c8' : '#eadfd1'} className="indicador" />
          <circle cx="65" cy="90" r="10" fill="none" stroke={girando ? '#c5a9c8' : '#fff'} strokeOpacity="0.45" />
          <circle cx="332" cy="253" r="7" fill="#eee6dc" stroke="#a78f76" strokeWidth="1.5" />
          <circle cx="354" cy="253" r="7" fill="#eee6dc" stroke="#a78f76" strokeWidth="1.5" />
          <path d="M322 273h43" stroke="#a78f76" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      <div className="vinyl-controles">
        {cancion ? (
          <>
            {enlaceExterno && !esReproducible ? (
              <button type="button" className="btn-toggle btn-toggle-externo"
                onClick={() => window.open(enlaceExterno, '_blank', 'noopener,noreferrer')}
                aria-label={enlaceExterno.includes('spotify') ? 'Escuchar en Spotify' : 'Escuchar en YouTube'}>
                {enlaceExterno.includes('spotify') ? 'Spotify' : 'YouTube'}
              </button>
            ) : (
              <>
                <button type="button" aria-label={girando ? 'Pausar' : 'Reproducir'} className="btn-toggle"
                  disabled={!esReproducible} onClick={onToggle}>
                  {girando ? <Pause size={20} /> : <Play size={20} />}
                </button>
                {onReiniciar && <button type="button" aria-label="Reiniciar cancion" className="btn-reiniciar" onClick={onReiniciar}><RefreshCw size={18} /></button>}
                {!esReproducible && !enlaceExterno && <span className="estado-no-disponible">Fuente no disponible</span>}
              </>
            )}
          </>
        ) : <span className="estado-sin-cancion">Selecciona una cancion</span>}
      </div>

      {cancion && <div className="vinyl-info"><div className="vinyl-titulo">{cancion.titulo}</div><div className="vinyl-artista">{cancion.artista}</div></div>}
    </div>
  );
}
