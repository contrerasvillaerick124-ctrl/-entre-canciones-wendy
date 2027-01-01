/* ==========================================================================
   ENTRE CANCIONES, WENDY - Seccion 01: Inicio / El paisaje de Wendy

   Portada nocturna ilustrada. El tocadiscos y su logica se conservan intactos;
   solo cambia la composicion visual y la estetica del escenario.
   ========================================================================== */

import { useCallback, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Link2 } from 'lucide-react';

import { APP, PORTADA } from '../../data/settings';
import { VinylPlayer } from '../../components/MusicPlayer/VinylPlayer';
import type { AudioPlayerAPI } from '../../hooks/useAudioPlayer';

interface WelcomeProps {
  onEntrar: () => void;
  player: AudioPlayerAPI;
}

const ESTRELLAS: Array<[number, number, number, number]> = [
  [120, 120, 1.1, 0.9], [210, 190, 0.9, 2.4], [340, 96, 1.3, 1.1], [470, 168, 0.8, 3.2],
  [590, 118, 1.2, 0.4], [700, 210, 0.9, 2.8], [820, 86, 1.4, 1.8], [930, 154, 0.8, 3.6],
  [1080, 102, 1.1, 0.6], [1180, 186, 0.9, 2.1], [1260, 128, 1.3, 1.4], [1360, 224, 0.8, 3.0],
  [160, 286, 0.8, 2.0], [430, 246, 1.0, 4.1], [640, 274, 0.7, 1.7], [860, 238, 1.0, 3.4],
  [1120, 262, 0.8, 2.6], [1320, 292, 0.9, 0.8], [80, 340, 0.7, 3.8], [760, 72, 1.2, 2.2],
  [1010, 70, 0.9, 4.4], [540, 52, 0.8, 1.5], [1240, 340, 0.7, 3.1], [280, 330, 0.8, 2.9],
];

const ESTRELLAS_SUAVES: Array<[number, number, number]> = [
  [260, 150, 1.8], [520, 210, 2.2], [780, 140, 1.9], [1150, 170, 2.0], [980, 250, 1.7], [360, 280, 1.6],
];

export const Welcome = ({ onEntrar, player }: WelcomeProps) => {
  const [visible, setVisible] = useState(true);
  const [enlaceCopiado, setEnlaceCopiado] = useState(false);
  const { cancion: destacada, estado, alternar } = player;
  const reducirMovimiento = useReducedMotion();

  /* El boton del vinilo solo alterna pausa/play de la cancion ya cargada. */
  const manejarToggle = useCallback(() => {
    void alternar();
  }, [alternar]);

  /* Igual que el boton Entrar del menu: ambos llaman a la misma funcion de App,
     que hace player.reproducir() de forma sincrona dentro del clic. */
  const manejarEntrar = useCallback(() => {
    setVisible(false);
    onEntrar();
  }, [onEntrar]);

  const manejarCompartir = useCallback(async () => {
    const enLocal = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);
    const urlPublica = import.meta.env.VITE_PUBLIC_URL || 'https://shine-concrete-ecological-jungle.trycloudflare.com';
    const url = enLocal ? urlPublica : window.location.href;
    const titulo = 'Una noche especial para Wendy';
    try {
      if (navigator.share) {
        await navigator.share({ title: titulo, url });
        return;
      }
    } catch {
      /* Si el usuario cancela o share falla, intentamos copiar. */
    }

    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setEnlaceCopiado(true);
    window.setTimeout(() => setEnlaceCopiado(false), 2200);
  }, []);

  const aparecer = (delay: number) =>
    reducirMovimiento
      ? { initial: { opacity: 1 }, animate: { opacity: 1 }, transition: { duration: 0.01 } }
      : {
          initial: { opacity: 0, y: 16 },
          animate: visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Portada - El paisaje de Wendy"
      className="welcome"
      data-visible={visible}
    >
      {/* Ilustracion del paisaje nocturno */}
      <div className="welcome-illustracion" aria-hidden="true">
        <svg
          className="welcome-escena"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          role="presentation"
          focusable="false"
        >
          <defs>
            <linearGradient id="w-cielo" x1="0" y1="0" x2="0.25" y2="1">
              <stop offset="0%" stopColor="#1A1730" />
              <stop offset="42%" stopColor="#2C2442" />
              <stop offset="72%" stopColor="#3A2F52" />
              <stop offset="100%" stopColor="#4A3D5E" />
            </linearGradient>
            <radialGradient id="w-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F2E9DE" stopOpacity="0.55" />
              <stop offset="35%" stopColor="#D8C7D5" stopOpacity="0.28" />
              <stop offset="65%" stopColor="#B9A5C5" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#89769E" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="w-luna" cx="38%" cy="36%" r="68%">
              <stop offset="0%" stopColor="#FBF4EA" />
              <stop offset="45%" stopColor="#F2E6DA" />
              <stop offset="78%" stopColor="#E3D2D8" />
              <stop offset="100%" stopColor="#D2C0CC" />
            </radialGradient>
            <radialGradient id="w-luna-sombra" cx="72%" cy="64%" r="70%">
              <stop offset="0%" stopColor="#C9B8C8" stopOpacity="0" />
              <stop offset="100%" stopColor="#A995B2" stopOpacity="0.22" />
            </radialGradient>
            <linearGradient id="w-bruma" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D8C7D5" stopOpacity="0" />
              <stop offset="50%" stopColor="#CDBAD2" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#D8C7D5" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="w-bruma-baja" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B9A5C5" stopOpacity="0" />
              <stop offset="50%" stopColor="#B9A5C5" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#B9A5C5" stopOpacity="0" />
            </linearGradient>
            <filter id="w-suave" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="10" />
            </filter>
            <filter id="w-halo-blur" x="-35%" y="-35%" width="170%" height="170%">
              <feGaussianBlur stdDeviation="28" />
            </filter>
          </defs>

          {/* Cielo */}
          <rect width="1440" height="900" fill="url(#w-cielo)" />

          {/* Resplandor ambiental detras de la luna */}
          <motion.g
            className="welcome-luna-grupo"
            initial={reducirMovimiento ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8, delay: 0.25, ease: 'easeOut' }}
          >
            <ellipse className="welcome-luna-halo" cx="1045" cy="255" rx="250" ry="235" fill="url(#w-halo)" filter="url(#w-halo-blur)" />
            <ellipse cx="1045" cy="255" rx="168" ry="158" fill="#D8C7D5" opacity="0.08" filter="url(#w-suave)" />
            <circle cx="1045" cy="255" r="118" fill="url(#w-luna)" />
            <circle cx="1045" cy="255" r="118" fill="url(#w-luna-sombra)" />
            {/* crateres suaves */}
            <circle cx="1008" cy="228" r="10" fill="#D8C9D2" opacity="0.35" />
            <circle cx="1078" cy="290" r="14" fill="#D4C5CE" opacity="0.28" />
            <circle cx="1095" cy="232" r="7" fill="#DCCED6" opacity="0.32" />
            <circle cx="1022" cy="300" r="6" fill="#DCCED6" opacity="0.24" />
            <circle cx="1060" cy="205" r="5" fill="#D8C9D2" opacity="0.22" />
          </motion.g>

          {/* Estrellas */}
          <g className="welcome-estrellas">
            {ESTRELLAS.map(([x, y, r, delay], i) => (
              <circle
                key={`e-${i}`}
                cx={x}
                cy={y}
                r={r}
                fill="#F2E9DE"
                className="estrella"
                style={{ animationDelay: `${delay}s`, opacity: 0.75 }}
              />
            ))}
            {ESTRELLAS_SUAVES.map(([x, y, r], i) => (
              <circle
                key={`es-${i}`}
                cx={x}
                cy={y}
                r={r}
                fill="#D8C7D5"
                className="estrella estrella--suave"
                style={{ animationDelay: `${i * 1.3 + 0.5}s` }}
              />
            ))}
          </g>

          {/* Montanas lejanas */}
          <motion.path
            d="M0 900 L0 520 L90 470 L180 500 L320 420 L430 470 L560 390 L700 445 L840 365 L980 430 L1120 380 L1240 440 L1360 400 L1440 430 L1440 900 Z"
            fill="#4A3F62"
            opacity="0.72"
            initial={reducirMovimiento ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 0.72, y: 0 }}
            transition={{ duration: 1.4, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Neblina entre montanas lejanas y medias */}
          <g className="welcome-bruma welcome-bruma--alta">
            <ellipse cx="420" cy="520" rx="520" ry="46" fill="url(#w-bruma)" />
            <ellipse cx="1120" cy="500" rx="460" ry="42" fill="url(#w-bruma)" />
          </g>

          {/* Montanas intermedias */}
          <motion.path
            d="M0 900 L0 610 L120 555 L260 595 L390 500 L540 565 L660 470 L800 540 L940 455 L1080 525 L1200 470 L1330 530 L1440 500 L1440 900 Z"
            fill="#372D4B"
            opacity="0.9"
            initial={reducirMovimiento ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 1.3, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Neblina baja */}
          <g className="welcome-bruma welcome-bruma--baja">
            <ellipse cx="720" cy="640" rx="700" ry="55" fill="url(#w-bruma-baja)" />
            <ellipse cx="260" cy="700" rx="360" ry="40" fill="url(#w-bruma-baja)" />
          </g>

          {/* Siluetas cercanas */}
          <motion.path
            d="M0 900 L0 700 L80 660 L170 690 L290 620 L420 675 L560 600 L680 655 L820 590 L960 650 L1100 605 L1220 660 L1340 620 L1440 650 L1440 900 Z"
            fill="#252038"
            initial={reducirMovimiento ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Primer plano oscuro */}
          <path
            d="M0 900 L0 790 L100 765 L220 785 L360 745 L500 775 L660 738 L820 770 L980 742 L1140 772 L1280 750 L1440 770 L1440 900 Z"
            fill="#1B182A"
          />

          {/* Vegetacion izquierda */}
          <g className="welcome-vegetacion welcome-vegetacion--izq" fill="#1E1A2E">
            <path d="M0 900 L0 700 L28 735 L55 640 L82 730 L120 610 L150 725 L185 660 L210 740 L245 690 L270 900 Z" />
            <path d="M60 900 L95 760 L125 800 L165 730 L200 805 L240 760 L280 900 Z" fill="#232038" />
            {/* tallos finos */}
            <path d="M118 900 C118 820 108 770 112 700" fill="none" stroke="#2A2840" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M176 900 C176 835 190 790 184 730" fill="none" stroke="#2A2840" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M228 900 C228 845 218 810 224 760" fill="none" stroke="#2A2840" strokeWidth="1.6" strokeLinecap="round" />
          </g>

          {/* Vegetacion derecha */}
          <g className="welcome-vegetacion welcome-vegetacion--der" fill="#1E1A2E">
            <path d="M1440 900 L1440 710 L1405 745 L1370 650 L1335 740 L1295 630 L1260 735 L1220 675 L1185 750 L1155 700 L1130 900 Z" />
            <path d="M1380 900 L1345 770 L1310 810 L1265 740 L1225 815 L1180 770 L1140 900 Z" fill="#232038" />
            <path d="M1318 900 C1318 825 1330 780 1324 715" fill="none" stroke="#2A2840" strokeWidth="2" strokeLinecap="round" />
            <path d="M1255 900 C1255 840 1242 800 1248 745" fill="none" stroke="#2A2840" strokeWidth="1.7" strokeLinecap="round" />
          </g>

          {/* Flores silvestres discretas */}
          <g className="welcome-flores" opacity="0.85">
            {/* izquierda */}
            <g transform="translate(112 742)">
              <circle cx="0" cy="0" r="3.2" fill="#B9A5C5" />
              <circle cx="-5" cy="5" r="2.8" fill="#A995B8" />
              <circle cx="5" cy="6" r="2.6" fill="#CDB8D8" />
              <circle cx="0" cy="9" r="2.4" fill="#B9A5C5" />
              <circle cx="0" cy="4" r="1.2" fill="#D8C7D5" />
            </g>
            <g transform="translate(186 768)">
              <circle cx="0" cy="0" r="2.8" fill="#A995B8" />
              <circle cx="-4" cy="4" r="2.4" fill="#B9A5C5" />
              <circle cx="4" cy="5" r="2.2" fill="#9E8AAD" />
              <circle cx="0" cy="7" r="2" fill="#B9A5C5" />
              <circle cx="0" cy="3.5" r="1" fill="#D8C7D5" />
            </g>
            <g transform="translate(248 752)" opacity="0.75">
              <circle cx="0" cy="0" r="2.4" fill="#B9A5C5" />
              <circle cx="-4" cy="4" r="2.1" fill="#CDB8D8" />
              <circle cx="4" cy="4" r="2.1" fill="#A995B8" />
              <circle cx="0" cy="3" r="0.9" fill="#D8C7D5" />
            </g>
            {/* derecha */}
            <g transform="translate(1324 750)">
              <circle cx="0" cy="0" r="3" fill="#B9A5C5" />
              <circle cx="-5" cy="5" r="2.6" fill="#9E8AAD" />
              <circle cx="5" cy="6" r="2.5" fill="#CDB8D8" />
              <circle cx="0" cy="8" r="2.2" fill="#A995B8" />
              <circle cx="0" cy="4" r="1.1" fill="#D8C7D5" />
            </g>
            <g transform="translate(1248 778)" opacity="0.8">
              <circle cx="0" cy="0" r="2.6" fill="#A995B8" />
              <circle cx="-4" cy="4" r="2.2" fill="#B9A5C5" />
              <circle cx="4" cy="5" r="2.1" fill="#CDB8D8" />
              <circle cx="0" cy="3.5" r="1" fill="#D8C7D5" />
            </g>
          </g>

          {/* Luciernagas muy discretas / polvo de luz */}
          <g className="welcome-brillos" fill="#D8C7D5">
            <circle className="estrella estrella--suave" cx="320" cy="620" r="1.6" style={{ animationDelay: '1.2s' }} />
            <circle className="estrella estrella--suave" cx="1180" cy="640" r="1.4" style={{ animationDelay: '2.8s' }} />
            <circle className="estrella estrella--suave" cx="620" cy="560" r="1.2" style={{ animationDelay: '4.1s' }} />
          </g>
        </svg>
        <div className="welcome-velo" />
        <div className="welcome-velo welcome-velo--inferior" />
      </div>

      <motion.div
        className="welcome-compartir"
        initial={reducirMovimiento ? { opacity: 1 } : { opacity: 0, y: -8 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          type="button"
          aria-label={enlaceCopiado ? 'Enlace copiado' : 'Compartir enlace'}
          className="welcome-boton-compartir"
          onClick={manejarCompartir}
        >
          <Link2 size={16} aria-hidden="true" />
          <span>{enlaceCopiado ? 'Copiado' : 'Compartir'}</span>
        </button>
      </motion.div>

      {/* Contenido */}
      <div className="welcome-contenido">
        <div className="welcome-hero">
          <motion.p
            className="welcome-kicker"
            {...aparecer(0.45)}
          >
            Una noche especial para
          </motion.p>

          <motion.h1
            className="welcome-titulo"
            initial={reducirMovimiento ? { opacity: 1 } : { opacity: 0, y: 20 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 1, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
          >
            {APP.nombreCorto}
          </motion.h1>

          <motion.p
            className="welcome-subtitulo"
            initial={reducirMovimiento ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.95, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
          >
            {PORTADA.bienvenida}
          </motion.p>

          <motion.div
            className="welcome-adorno"
            aria-hidden="true"
            initial={reducirMovimiento ? { opacity: 1 } : { opacity: 0, scaleX: 0.6 }}
            animate={visible ? { opacity: 1, scaleX: 1 } : { opacity: 0 }}
            transition={{ duration: 0.9, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="welcome-adorno-linea" />
            <span className="welcome-adorno-diamante" />
            <span className="welcome-adorno-linea" />
          </motion.div>
        </div>

        {destacada && (
          <motion.div
            className="welcome-vinilo"
            initial={reducirMovimiento ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.9, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <VinylPlayer
              cancion={destacada}
              estado={estado}
              esReproducible={destacada.proveedor === 'nativo' && Boolean(destacada.url)}
              onToggle={manejarToggle}
              tamano="grande"
            />
          </motion.div>
        )}

        <motion.div
          className="welcome-acciones"
          initial={reducirMovimiento ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.85, delay: 1.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            aria-label="Entrar a la experiencia"
            className="welcome-boton"
            onClick={manejarEntrar}
          >
            {PORTADA.botonEntrar} <ArrowRight size={20} aria-hidden="true" />
          </button>
        </motion.div>
      </div>

      <p className="welcome-nota" aria-hidden="true">
        Usa el teclado para navegar. Activa movimiento reducido en el sistema
        si lo necesitas.
      </p>
    </section>
  );
};