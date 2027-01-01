/* ==========================================================================
   ENTRE CANCIONES, WENDY - AlbumCover

   Portada grande tipo álbum físico: lomo, imagen de tapa, título en Cormorant,
   subtítulo en Caveat y número de fotos. Flotación leve.
   ========================================================================== */

import { motion, useReducedMotion } from 'framer-motion';

import type { AlbumPublico } from '../../lib/adapters';
import '../../styles/anim/memories.css';

interface AlbumCoverProps {
  album: AlbumPublico;
  onClick: () => void;
}

export function AlbumCover({ album, onClick }: AlbumCoverProps) {
  const reducirMovimiento = useReducedMotion();
  const totalFotos = album.fotos.length;
  const etiquetaFotos = `${totalFotos} ${totalFotos === 1 ? 'foto' : 'fotos'}`;

  return (
    <motion.button
      type="button"
      className="mem-album-cover"
      onClick={onClick}
      aria-label={`Abrir álbum ${album.titulo}, ${etiquetaFotos}`}
      aria-haspopup="dialog"
      initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.97 }}
      transition={{ duration: reducirMovimiento ? 0.2 : 0.75, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="mem-album-cover__lomo" aria-hidden="true" />
      <span className="mem-album-cover__tapa">
        {album.portadaUrl ? (
          <img
            className="mem-album-cover__imagen"
            src={album.portadaUrl}
            alt=""
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="mem-album-cover__sin-imagen" aria-hidden="true" />
        )}
        <span className="mem-album-cover__velo" aria-hidden="true" />
        <span className="mem-album-cover__texto">
          <span className="mem-album-cover__titulo">{album.titulo}</span>
          {album.subtitulo && (
            <span className="mem-album-cover__subtitulo">{album.subtitulo}</span>
          )}
          <span className="mem-album-cover__cantidad">{etiquetaFotos}</span>
        </span>
      </span>
      <span className="mem-album-cover__sombra" aria-hidden="true" />
    </motion.button>
  );
}
