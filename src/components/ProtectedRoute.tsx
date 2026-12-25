import { Navigate, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export function AdminAccessError() {
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const volverAlLogin = async () => {
    await signOut();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="admin-access-error" role="alert">
      <div className="admin-access-error__card">
        <div className="admin-access-error__icon" aria-hidden="true">
          !
        </div>
        <h1 className="admin-login__title">No pudimos verificar tu acceso</h1>
        <p className="admin-login__message">
          La comprobación de tu cuenta tardó demasiado o falló. Intenta iniciar sesión de nuevo.
        </p>
        <button type="button" className="admin-login__button" onClick={volverAlLogin}>
          Volver al login
        </button>
      </div>
    </div>
  );
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { session, esAdmin, loading, verificacionFallida } = useAuth();

  if (verificacionFallida) return <AdminAccessError />;

  if (loading) {
    return (
      <div className="admin-protected__loading" role="status" aria-live="polite">
        <Loader2 className="admin-protected__spinner" aria-hidden="true" />
        <p>Verificando acceso…</p>
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />;
  }

  if (!esAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}