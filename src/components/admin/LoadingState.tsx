import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function LoadingState({ message = 'Cargando…', size = 'md' }: LoadingStateProps) {
  const sizeClasses = {
    sm: 'admin-loading--sm',
    md: 'admin-loading--md',
    lg: 'admin-loading--lg',
  };

  return (
    <div className={`admin-loading ${sizeClasses[size]}`} role="status" aria-live="polite">
      <Loader2 className="admin-loading__spinner" aria-hidden="true" />
      <p className="admin-loading__message">{message}</p>
    </div>
  );
}