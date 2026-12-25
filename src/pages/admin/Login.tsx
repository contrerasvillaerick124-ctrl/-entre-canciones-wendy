import { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Mail, Loader2, X, CheckCircle, Lock } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { AdminAccessError } from '../../components/ProtectedRoute';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Modo = 'magico' | 'contrasena';

export function Login() {
  const {
    session,
    user,
    esAdmin,
    loading: authLoading,
    verificacionFallida,
    signInWithMagicLink,
    signInWithPassword,
    signOut,
  } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modo, setModo] = useState<Modo>('magico');
  const [enviado, setEnviado] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  useEffect(() => {
    if (!authLoading && session && esAdmin) {
      setEnviado(true);
      setEmail(user?.email ?? '');
    }
  }, [authLoading, session, esAdmin, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!EMAIL_REGEX.test(email)) {
      setError('Introduce un correo válido.');
      return;
    }
    setEnviando(true);
    if (modo === 'contrasena') {
      if (!password) {
        setError('Introduce tu contraseña.');
        setEnviando(false);
        return;
      }
      const { error: signInError } = await signInWithPassword(email, password);
      setEnviando(false);
      if (signInError) {
        setError(signInError);
      } else {
        navigate('/admin', { replace: true });
      }
    } else {
      const { error: signInError } = await signInWithMagicLink(email);
      setEnviando(false);
      if (signInError) {
        setError(signInError);
      } else {
        setEnviado(true);
      }
    }
  };

  const handleOtroCorreo = () => {
    setEnviado(false);
    setEmail('');
    setError(null);
  };

  const handleCambiarModo = () => {
    setModo(modo === 'magico' ? 'contrasena' : 'magico');
    setError(null);
    setPassword('');
  };

  const handleSignOut = async () => {
    await signOut();
    setEnviado(false);
    setEmail('');
    setPassword('');
  };

  if (verificacionFallida) {
    return <AdminAccessError />;
  }

  if (authLoading) {
    return (
      <div className="admin-login admin-login--loading" role="status" aria-live="polite">
        <div className="admin-login__spinner">
          <Loader2 className="admin-login__icon" aria-hidden="true" />
          <p>Verificando acceso…</p>
        </div>
      </div>
    );
  }

  if (session && !esAdmin) {
    return (
      <div className="admin-login admin-login--denied" role="alert">
        <div className="admin-login__card">
          <div className="admin-login__icon admin-login__icon--denied" aria-hidden="true">
            <X />
          </div>
          <h1 className="admin-login__title">Esta cuenta no tiene acceso</h1>
          <p className="admin-login__message">
            {user?.email} no está autorizado para entrar al panel de administración.
          </p>
          <button
            type="button"
            className="admin-login__button admin-login__button--secondary"
            onClick={handleSignOut}
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    );
  }

  if (session && esAdmin && enviado) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="admin-login">
      <div className="admin-login__card">
        <div className="admin-login__icon" aria-hidden="true">
          {modo === 'contrasena' ? <Lock size={32} /> : <Mail size={32} />}
        </div>
        <h1 className="admin-login__title">
          {modo === 'contrasena' ? 'Iniciar sesión' : 'Panel de administración'}
        </h1>
        <p className="admin-login__subtitle">
          {modo === 'contrasena'
            ? 'Introduce tu correo y contraseña para entrar.'
            : 'Introduce tu correo para recibir un enlace mágico.'}
        </p>
        <form onSubmit={handleSubmit} className="admin-login__form" noValidate>
          <div className="admin-login__field">
            <label htmlFor="admin-email" className="admin-login__label">
              Correo electrónico
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              className="admin-login__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@ejemplo.com"
              disabled={enviando}
              required
              aria-describedby={error ? 'admin-error' : undefined}
            />
          </div>
          {modo === 'contrasena' && (
            <div className="admin-login__field">
              <label htmlFor="admin-password" className="admin-login__label">
                Contraseña
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                className="admin-login__input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                disabled={enviando}
                required
              />
            </div>
          )}
          {error && (
            <p id="admin-error" className="admin-login__error" role="alert" aria-live="polite">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="admin-login__button"
            disabled={enviando}
          >
            {enviando ? (
              <>
                <Loader2 className="admin-login__spinner-icon" aria-hidden="true" />
                {modo === 'contrasena' ? 'Entrando…' : 'Enviando…'}
              </>
            ) : (
              modo === 'contrasena' ? 'Entrar con contraseña' : 'Enviar enlace mágico'
            )}
          </button>
          <button
            type="button"
            className="admin-login__button admin-login__button--secondary"
            onClick={handleCambiarModo}
          >
            {modo === 'contrasena'
              ? '¿Prefieres un enlace mágico?'
              : '¿Tienes contraseña? Entrar con contraseña'}
          </button>
        </form>
        {!enviado && modo === 'magico' && (
          <p className="admin-login__hint" aria-hidden="true">
            El enlace mágico se envía a tu correo. Solo cuentas de administrador
            autorizadas pueden acceder.
          </p>
        )}
      </div>
      {modo === 'magico' && enviado && !session && (
        <div className="admin-login__card admin-login__card--success" role="status" aria-live="polite">
          <div className="admin-login__icon admin-login__icon--success" aria-hidden="true">
            <CheckCircle />
          </div>
          <h1 className="admin-login__title">Revisa tu correo</h1>
          <p className="admin-login__message">
            Te enviamos un enlace a <strong>{email}</strong>. Haz clic en él para entrar.
          </p>
          <button
            type="button"
            className="admin-login__button admin-login__button--secondary"
            onClick={handleOtroCorreo}
          >
            Usar otro correo
          </button>
        </div>
      )}
    </div>
  );
}