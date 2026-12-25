import type { ReactNode } from 'react';

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  message?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ icon, title, message, action }: EmptyStateProps) {
  return (
    <div className="admin-empty-state" role="status">
      <div className="admin-empty-state__icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="admin-empty-state__title">{title}</h3>
      {message && <p className="admin-empty-state__message">{message}</p>}
      {action && (
        <button type="button" className="admin-empty-state__action" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}