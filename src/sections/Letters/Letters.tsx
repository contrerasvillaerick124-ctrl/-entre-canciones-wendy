/* ==========================================================================
   ENTRE CANCIONES, WENDY - Sección 03: Mis Cartas
   
   Experiencia de correspondencia digital: colección de sobres, apertura
   interactiva y visualización de cartas. Reutiliza la navegación y el
   reproductor persistente existentes.
   ========================================================================== */

import { useEffect } from 'react';

import { LetterCollection } from '../../components/Letters/LetterCollection';

interface LettersProps {
  cartaInicialId: string | null;
  onCartaAbierta: () => void;
  onEscucharCancion: (songId: string) => void;
}

export function Letters({
  cartaInicialId,
  onCartaAbierta,
  onEscucharCancion,
}: LettersProps) {
  /* Auto-abrir carta cuando se navega desde música */
  useEffect(() => {
    if (cartaInicialId) {
      /* La apertura real se maneja en LetterCollection via prop */
    }
  }, [cartaInicialId]);

  return (
    <section className="seccion-cartas" aria-label="Mis cartas">
      <div className="contenedor">
        <LetterCollection
          cartaInicialId={cartaInicialId}
          onCartaAbierta={onCartaAbierta}
          onEscucharCancion={onEscucharCancion}
        />
      </div>
    </section>
  );
}