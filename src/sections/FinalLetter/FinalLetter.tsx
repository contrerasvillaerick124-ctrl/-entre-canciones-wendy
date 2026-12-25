import { useCartaFinal } from '../../hooks/useCartaFinal';
import { toCartaFinalPublica } from '../../lib/adapters';
import { FinalLetterExperience } from '../../components/FinalLetter/FinalLetterExperience';
import { PublicState } from '../../components/public/PublicState';

export function FinalLetter() {
  const { data: cartaFinal, loading, error, refetch } = useCartaFinal();
  const disponible = Boolean(cartaFinal?.publicado);

  return (
    <section className="seccion-final-letter" aria-label="Para ti">
      <div className="final-letter-contenedor">
        <PublicState loading={loading} error={error} empty={!disponible} onRetry={refetch}>
          {disponible && cartaFinal ? <FinalLetterExperience carta={toCartaFinalPublica(cartaFinal)} /> : null}
        </PublicState>
        {!disponible && !loading && !error && (
          <div className="final-letter-no-disponible">
            <p>Pronto habrá algo aquí para ti.</p>
          </div>
        )}
      </div>
    </section>
  );
}
