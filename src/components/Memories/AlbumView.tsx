/* ==========================================================================
   ENTRE CANCIONES, WENDY - AlbumView

   Apertura de libro (tapa gira en rotateY ~1.4 s) y tendedero de las fotos
   del álbum, con botón para volver a la estantería.
   ========================================================================== */

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

import type { AlbumPublico } from '../../lib/adapters';
import { MemoryClothesline } from './MemoryClothesline';
import '../../styles/anim/memories.css';

interface AlbumViewProps {
  album: AlbumPublico;
  onVolver: () => void;
}

export function AlbumView({ album, onVolver }: AlbumViewProps) {
  const reducirMovimiento = useReducedMotion();
  const [abierto, setAbierto] = useState(false);
  const volverRef = useRef<HTMLButtonElement>(null);
  const duracionApertura = reducirMovimiento ? 0.2 : 1.4;

  useEffect(() => {
    const timer = window.setTimeout(() => setAbierto(true), duracionApertura * 1000);
    return () => window.clearTimeout(timer);
  }, [duracionApertura]);

  useEffect(() => {
    volverRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section className="mem-album-view" aria-label={`Álbum ${album.titulo}`}>
      <div className="mem-album-view__barra">
        <button
          ref={volverRef}
          type="button"
          className="mem-album-view__volver"
          onClick={onVolver}
        >
          <ArrowLeft size={17} aria-hidden="true" />
          Volver a los álbumes
        </button>
        <div className="mem-album-view__titulos">
          <h1 className="album-titulo mem-album-view__titulo">{album.titulo}</h1>
          {album.subtitulo && (
            <p className="album-subtitulo mem-album-view__subtitulo">{album.subtitulo}</p>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!abierto ? (
          <motion.div
            key={`libro-${album.id}`}
            className="mem-album-view__escenario"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducirMovimiento ? 0.15 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mem-album-view__pagina" aria-hidden="true" />
            <motion.div
              className="mem-album-view__tapa"
              style={{ transformPerspective: 1200, transformOrigin: 'left center' }}
              initial={reducirMovimiento ? { opacity: 1, rotateY: 0 } : { opacity: 1, rotateY: 0 }}
              animate={reducirMovimiento ? { opacity: 0 } : { opacity: [1, 1, 0.2], rotateY: -165 }}
              transition={{ duration: duracionApertura, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
            >
              {album.portadaUrl ? (
                <img className="mem-album-view__imagen" src={album.portadaUrl} alt="" loading="lazy" decoding="async" />
              ) : (
                <span className="mem-album-cover__sin-imagen" />
              )}
              <span className="mem-album-cover__velo" />
              <span className="mem-album-cover__texto">
                <span className="mem-album-cover__titulo">{album.titulo}</span>
                {album.subtitulo && (
                  <span className="mem-album-cover__subtitulo">{album.subtitulo}</span>
                )}
              </span>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key={`tendedero-${album.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reducirMovimiento ? 0.2 : 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <MemoryClothesline lista={album.fotos} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
