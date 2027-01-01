/* ==========================================================================
   ENTRE CANCIONES, WENDY - AlbumShelf

   Muestra un álbum grande a la vez en orden aleatorio por visita, con
   flechas/swipe y contador discreto "2 de 4".
   ========================================================================== */

import { useMemo, useState } from 'react';
import type { TouchEvent as ReactTouchEvent } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import type { AlbumPublico } from '../../lib/adapters';
import { AlbumCover } from './AlbumCover';
import '../../styles/anim/memories.css';

function claveOrden(semilla: number, id: string): number {
  let h = (semilla * 1e9) | 0;
  for (let i = 0; i < id.length; i++) {
    h = (Math.imul(h, 31) + id.charCodeAt(i)) | 0;
  }
  return h >>> 0;
}

interface AlbumShelfProps {
  albumes: AlbumPublico[];
  onAbrir: (album: AlbumPublico) => void;
}

export function AlbumShelf({ albumes, onAbrir }: AlbumShelfProps) {
  const [semilla] = useState(() => Math.random());
  const [indice, setIndice] = useState(0);
  const [touchX, setTouchX] = useState<number | null>(null);

  const ordenados = useMemo(
    () => [...albumes].sort((a, b) => claveOrden(semilla, a.id) - claveOrden(semilla, b.id)),
    [albumes, semilla]
  );

  const actual = ordenados[Math.min(indice, ordenados.length - 1)];
  const anterior = () => setIndice((i) => (i > 0 ? i - 1 : ordenados.length - 1));
  const siguiente = () => setIndice((i) => (i < ordenados.length - 1 ? i + 1 : 0));

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    setTouchX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (touchX === null) return;
    const delta = e.changedTouches[0].clientX - touchX;
    setTouchX(null);
    if (delta > 45) anterior();
    if (delta < -45) siguiente();
  };

  if (!actual) return null;

  return (
    <section className="mem-estanteria" aria-label="Álbumes de recuerdos">
      <header className="album-header mem-cabecera">
        <h1 className="album-titulo">Nuestros recuerdos</h1>
        <p className="album-subtitulo">Álbumes para volver a mirar juntos.</p>
      </header>

      <div
        className="mem-estanteria__escenario"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {ordenados.length > 1 && (
          <button
            type="button"
            className="mem-estanteria__nav mem-estanteria__nav--anterior"
            onClick={anterior}
            aria-label="Álbum anterior"
          >
            <ChevronLeft size={26} aria-hidden="true" />
          </button>
        )}

        <AnimatePresence mode="wait" initial={false}>
          <AlbumCover key={actual.id} album={actual} onClick={() => onAbrir(actual)} />
        </AnimatePresence>

        {ordenados.length > 1 && (
          <button
            type="button"
            className="mem-estanteria__nav mem-estanteria__nav--siguiente"
            onClick={siguiente}
            aria-label="Álbum siguiente"
          >
            <ChevronRight size={26} aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="mem-estanteria__contador" aria-live="polite">
        {Math.min(indice, ordenados.length - 1) + 1} de {ordenados.length}
      </p>
    </section>
  );
}
