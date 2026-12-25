/* ==========================================================================
   ENTRE CANCIONES, WENDY - Seccion 01: Inicio / El paisaje de Wendy
   
   Portada nocturna ilustrada que ocupa toda la pantalla.
   
   NOTA: No se proporcionaron imagenes de referencia en design/references/.
   La ilustracion a continuacion es un recurso PROVISIONAL generado en SVG,
   claramente identificado, construido para representar el paisaje descrito
   en la referencia A (luna gigante melocoton, cielo violeta, estrellas,
   montanas, bosque de pinos, rio/camino, siluetas pequenas).
   Reemplazar por la ilustracion final del director artistico cuando este
   disponible.
   ========================================================================== */

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { APP, PORTADA } from '../../data/settings';
import { useCanciones } from '../../hooks/useCanciones';
import { VinylPlayer } from '../../components/MusicPlayer/VinylPlayer';
import type { AudioPlayerAPI, CancionActiva } from '../../hooks/useAudioPlayer';

interface WelcomeProps {
  onEntrar: () => void;
  player: AudioPlayerAPI;
}

const ULTIMA_CANCION_KEY = 'welcome:ultima-cancion';

function leerUltimaCancion(): string | null {
  try {
    return window.sessionStorage.getItem(ULTIMA_CANCION_KEY);
  } catch {
    return null;
  }
}

function guardarUltimaCancion(id: string): void {
  try {
    window.sessionStorage.setItem(ULTIMA_CANCION_KEY, id);
  } catch {
    return;
  }
}

export const Welcome = ({ onEntrar, player }: WelcomeProps) => {
  const [visible, setVisible] = useState(true);
  const [destacada, setDestacada] = useState<CancionActiva | null>(null);
  const elegidaRef = useRef<string | null>(null);
  const { data: canciones } = useCanciones();

  useEffect(() => {
    if (elegidaRef.current) return;

    const conAudio = (canciones ?? []).filter((c) => {
      const titulo = c.titulo?.trim() ?? '';
      return Boolean(c.audio_url) && titulo.length > 0 && titulo !== '00_00';
    });
    const favoritas = conAudio.filter((c) => c.favorita);
    const pool = favoritas.length > 0 ? favoritas : conAudio;
    if (pool.length === 0) return;

    const ultimaId = leerUltimaCancion();
    const opciones = pool.length > 1 ? pool.filter((c) => c.id !== ultimaId) : pool;
    const elegida = opciones[Math.floor(Math.random() * opciones.length)];

    elegidaRef.current = elegida.id;
    guardarUltimaCancion(elegida.id);

    setDestacada({
      id: elegida.id,
      titulo: elegida.titulo,
      artista: elegida.artista,
      portada: elegida.portada_url ?? undefined,
      url: elegida.audio_url ?? '',
      proveedor: 'nativo',
    });
  }, [canciones]);

  const reproducirDestacada = useCallback(() => {
    if (!destacada) return;
    if (player.cancion?.id !== destacada.id) player.setCancion(destacada);
    if (player.estado !== 'reproduciendo') void player.reproducir();
  }, [destacada, player]);

  const manejarToggle = useCallback(() => {
    reproducirDestacada();
  }, [reproducirDestacada]);

  const manejarEntrar = useCallback(() => {
    reproducirDestacada();
    setVisible(false);
    onEntrar();
  }, [reproducirDestacada, onEntrar]);

  return (
    <section
      aria-label="Portada - El paisaje de Wendy"
      className="welcome"
      data-visible={visible}
    >
      <div className="welcome-capa" />

      {/* Ilustracion del paisaje nocturno (SVG provisional) */}
      <div className="welcome-illustracion">
        <svg
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          aria-label="Paisaje nocturno ilustrado de Wendy"
          role="img"
        >
          <defs>
            <radialGradient
              id="lunaGrad"
              cx="50%"
              cy="50%"
              r="50%"
              fx="45%"
              fy="40%"
            >
              <stop offset="0%" stopColor="#FFE6D9" stopOpacity="1" />
              <stop offset="60%" stopColor="#EBD3D0" stopOpacity="1" />
              <stop offset="100%" stopColor="#D8A9A1" stopOpacity="0.85" />
            </radialGradient>
            <radialGradient id="cieloGrad">
              <stop offset="0%" stopColor="#2A263A" />
              <stop offset="100%" stopColor="#343044" />
            </radialGradient>
            <filter
              id="brilloSuave"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Cielo nocturno */}
          <rect width="1200" height="800" fill="url(#cieloGrad)" />

          {/* Nubes sutiles */}
          <path
            d="M 100 260 Q 220 220 340 260 T 560 260"
            fill="none"
            stroke="#4A445E"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M 620 300 Q 740 260 860 300 T 1080 300"
            fill="none"
            stroke="#4A445E"
            strokeWidth="14"
            strokeLinecap="round"
            opacity="0.3"
          />

          {/* Estrella fugaz */}
          <path
            d="M 200 140 L 280 100"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            opacity="0.7"
          >
            <animate
              attributeName="opacity"
              values="0;0.7;0"
              dur="5s"
              repeatCount="indefinite"
            />
          </path>

          {/* Montañas lejanas */}
          <path
            d="M 0 560 L 180 470 L 360 520 L 520 440 L 700 500 L 900 420 L 1100 480 L 1200 560 Z"
            fill="#2E2940"
          />
          <path
            d="M 0 620 L 220 540 L 440 600 L 660 520 L 900 560 L 1120 520 L 1200 620 Z"
            fill="#3A334E"
          />

          {/* Rio / camino que serpentea */}
          <path
            d="M 1200 800 Q 1000 700 850 720 T 520 640 T 260 700 L 0 800 Z"
            fill="#D8C9B5"
            opacity="0.85"
          />
          <path
            d="M 1200 800 Q 980 710 820 730 T 500 650 T 240 710 L 0 800 Z"
            fill="#F7F3EE"
            opacity="0.55"
          />

          {/* Bosque de pinos (siluetas) */}
          <g fill="#252133">
            <path d="M 80 640 L 120 560 L 160 640 Z M 130 620 L 170 540 L 210 620 Z" />
            <path d="M 300 650 L 340 570 L 380 650 Z M 350 630 L 390 550 L 430 630 Z" />
            <path d="M 520 630 L 560 550 L 600 630 Z M 570 610 L 610 530 L 650 610 Z" />
            <path d="M 760 640 L 800 560 L 840 640 Z M 810 620 L 850 540 L 890 620 Z" />
            <path d="M 980 620 L 1020 540 L 1060 620 Z" />
            <path d="M 1080 660 L 1120 580 L 1160 660 Z" />
          </g>

          {/* Siluetas pequenas (figuras) */}
          <g fill="#F7F3EE" opacity="0.9">
            <circle cx="240" cy="635" r="5" />
            <rect x="237" y="640" width="6" height="12" rx="3" />
            <circle cx="260" cy="635" r="5" />
            <rect x="257" y="640" width="6" height="12" rx="3" />
            <circle cx="940" cy="645" r="5" />
            <rect x="937" y="650" width="6" height="12" rx="3" />
            <circle cx="960" cy="645" r="5" />
            <rect x="957" y="650" width="6" height="12" rx="3" />
          </g>

          {/* Luna gigante */}
          <g filter="url(#brilloSuave)">
            <circle cx="300" cy="240" r="130" fill="#2A263A" opacity="0.5" />
            <circle cx="300" cy="240" r="130" fill="url(#lunaGrad)" />
          </g>

          {/* Estrellas */}
          <g fill="#FFFFFF">
            {[
              [150, 100], [180, 160], [420, 130], [500, 190],
              [620, 150], [700, 220], [800, 120], [900, 200],
              [1050, 140], [1120, 190], [100, 220], [250, 80],
              [560, 80], [820, 260], [940, 80],
            ].map(([x, y], i) => (
              <circle
                key={`estrella-${i}`}
                cx={x}
                cy={y}
                r="1.4"
                className="estrella"
                style={{ animationDelay: `${i * 0.7}s` }}
              />
            ))}
          </g>
        </svg>
      </div>

      {/* Contenido textual centrado */}
      <div className="welcome-contenido">
        <motion.h1
          className="welcome-titulo"
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {APP.nombreCorto}
        </motion.h1>

        <motion.p
          className="welcome-bienvenida"
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {PORTADA.bienvenida}
        </motion.p>

        {destacada && (
          <div className="welcome-vinilo">
            <VinylPlayer
              cancion={destacada}
              estado={player.estado}
              esReproducible={destacada.proveedor === 'nativo' && Boolean(destacada.url)}
              onToggle={manejarToggle}
              tamano="grande"
            />
          </div>
        )}

        <motion.div
          className="welcome-acciones"
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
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