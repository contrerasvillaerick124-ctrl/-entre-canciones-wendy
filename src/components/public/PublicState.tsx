import type { ReactNode } from 'react';

interface PublicStateProps {
  loading?: boolean;
  error: string | null;
  empty: boolean;
  onRetry?: () => void;
  children?: ReactNode;
}

export function PublicState({ loading = false, error, empty = false, onRetry, children }: PublicStateProps) {
  if (loading) {
    return (
      <div className="public-state public-state--loading" role="status" aria-live="polite">
        <div className="public-skeleton public-skeleton--title" />
        <div className="public-skeleton public-skeleton--text" />
        <div className="public-skeleton public-skeleton--text public-skeleton--short" />
        <div className="public-skeleton public-skeleton--text public-skeleton--short" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="public-state public-state--error" role="alert" aria-live="polite">
        <p className="public-state__message">{error}</p>
        {onRetry && (
          <button type="button" className="public-state__button" onClick={onRetry}>
            Reintentar
          </button>
        )}
      </div>
    );
  }

  if (empty) {
    return (
      <div className="public-state public-state--empty" role="status" aria-live="polite">
        <p className="public-state__message">Aún no hay nada aquí. Vuelve pronto.</p>
      </div>
    );
  }

  return <>{children}</>;
}
