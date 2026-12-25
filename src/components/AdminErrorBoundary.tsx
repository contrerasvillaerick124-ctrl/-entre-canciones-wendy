import { Component, type ErrorInfo, type ReactNode } from 'react';

interface AdminErrorBoundaryProps {
  children: ReactNode;
}

interface AdminErrorBoundaryState {
  error: Error | null;
}

export class AdminErrorBoundary extends Component<AdminErrorBoundaryProps, AdminErrorBoundaryState> {
  state: AdminErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): AdminErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[admin] error de runtime', error, info);
  }

  render() {
    const { error } = this.state;

    if (error) {
      return (
        <div className="admin-error" role="alert">
          <div className="admin-error__card">
            <h1 className="admin-error__title">Algo salió mal en el panel</h1>
            <p className="admin-error__text">{error.message}</p>
            <pre className="admin-error__stack">{error.stack ?? 'Sin stack disponible'}</pre>
            <button
              type="button"
              className="admin-login__button"
              onClick={() => window.location.reload()}
            >
              Recargar
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}