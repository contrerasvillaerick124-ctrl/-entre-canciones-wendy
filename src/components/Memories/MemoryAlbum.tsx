/* ==========================================================================
   ENTRE CANCIONES, WENDY - MemoryAlbum

   Orquesta los álbumes publicados y sus fotos. Los álbumes sin fotos
   publicadas no se muestran; las fotos sin álbum forman "Otros recuerdos".
   ========================================================================== */

import { useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';

import { useAlbumes } from '../../hooks/useAlbumes';
import { useRecuerdos } from '../../hooks/useRecuerdos';
import { toAlbumPublico, toRecuerdoPublico, type AlbumPublico } from '../../lib/adapters';
import { PublicState } from '../public/PublicState';
import { AlbumShelf } from './AlbumShelf';
import { AlbumView } from './AlbumView';
import '../../styles/anim/memories.css';

export function MemoryAlbum() {
  const {
    data: albumesDb,
    loading: cargandoAlbumes,
    error: errorAlbumes,
    refetch: recargarAlbumes,
  } = useAlbumes();
  const {
    data: recuerdosDb,
    loading: cargandoFotos,
    error: errorFotos,
    refetch: recargarFotos,
  } = useRecuerdos();
  const [albumActivo, setAlbumActivo] = useState<AlbumPublico | null>(null);

  const albumes = useMemo(() => {
    const fotos = (recuerdosDb ?? []).map(toRecuerdoPublico);
    const visibles: AlbumPublico[] = [];

    for (const album of albumesDb ?? []) {
      const delAlbum = fotos.filter((foto) => foto.albumId === album.id);
      if (delAlbum.length > 0) visibles.push(toAlbumPublico(album, delAlbum));
    }

    const sinAlbum = fotos.filter((foto) => !foto.albumId);
    if (sinAlbum.length > 0) {
      visibles.push({
        id: '__otros-recuerdos__',
        titulo: 'Otros recuerdos',
        subtitulo: null,
        portadaUrl: sinAlbum[0].imagen,
        fotos: sinAlbum,
      });
    }

    return visibles;
  }, [albumesDb, recuerdosDb]);

  const loading = cargandoAlbumes || cargandoFotos;
  const error = errorAlbumes || errorFotos;
  const recargar = () => Promise.all([recargarAlbumes(), recargarFotos()]).then(() => undefined);

  return (
    <section className="memory-album mem-tendedero" aria-label="Álbumes de recuerdos">
      <PublicState loading={loading} error={error} empty={albumes.length === 0} onRetry={recargar}>
        <AnimatePresence mode="wait" initial={false}>
          {albumActivo ? (
            <AlbumView
              key={`vista-${albumActivo.id}`}
              album={albumActivo}
              onVolver={() => setAlbumActivo(null)}
            />
          ) : (
            <AlbumShelf
              key="estanteria"
              albumes={albumes}
              onAbrir={setAlbumActivo}
            />
          )}
        </AnimatePresence>
      </PublicState>
    </section>
  );
}
