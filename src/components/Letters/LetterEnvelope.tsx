import type { CartaPublica } from '../../lib/adapters';
import '../../styles/anim/letters.css';
import '../../styles/anim/letters-variants.css';
import { EnvelopeArt, type EnvelopeVariant } from './variants/EnvelopeArt';

interface LetterEnvelopeProps {
  carta: Pick<CartaPublica, 'id' | 'titulo' | 'descripcion' | 'fecha'>;
  abierta: boolean;
  onAbrir: () => void;
  onCerrar: () => void;
  tamano?: 'pequeno' | 'mediano' | 'grande';
  variant?: EnvelopeVariant;
  esDemo?: boolean;
  reducirMovimiento?: boolean;
  deshabilitado?: boolean;
}

export function LetterEnvelope({
  carta,
  abierta,
  onAbrir,
  tamano = 'mediano',
  variant = 'classic',
  esDemo = false,
  reducirMovimiento = false,
  deshabilitado = false,
}: LetterEnvelopeProps) {
  return (
    <article className={`letter-envelope ${abierta ? 'abierta' : ''}`} data-tamano={tamano} data-variant={variant} data-reduced-motion={reducirMovimiento}>
      <button
        type="button"
        className="envelope-frente"
        onClick={onAbrir}
        disabled={abierta || deshabilitado}
        aria-expanded={abierta}
        aria-label={`Abrir carta: ${carta.titulo}`}
        aria-haspopup="dialog"
      >
        <EnvelopeArt variant={variant} abierta={abierta} titulo={carta.titulo} />
        <span className="envelope-etiqueta">
          <span className="envelope-titulo">{carta.titulo}</span>
          {carta.descripcion && <span className="envelope-subtitulo">{carta.descripcion}</span>}
          {carta.fecha && <time className="envelope-fecha">{carta.fecha}</time>}
        </span>
        <span className="envelope-pista" aria-hidden="true">Toca para abrir</span>
        {esDemo && <span className="envelope-demo">Ejemplo</span>}
      </button>
    </article>
  );
}
