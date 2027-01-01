/* ==========================================================================
   ENTRE CANCIONES, WENDY - Sección 05: Nuestros Recuerdos
   
   Album fotografico personal con estilo Polaroid, linea temporal y visor
   ampliado. Reutiliza la navegacion y el reproductor persistente existentes.
   ========================================================================== */

import { MemoryAlbum } from '../../components/Memories/MemoryAlbum';

export function Memories() {
  return (
    <section className="seccion-recuerdos seccion-recuerdos--tendedero" aria-label="Nuestros recuerdos">
      <div className="contenedor">
        <MemoryAlbum />
      </div>
    </section>
  );
}