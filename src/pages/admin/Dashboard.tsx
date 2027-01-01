import { Link } from 'react-router-dom';
import { Plus, Music, Mail, Image, BookOpen, Upload } from 'lucide-react';
import { useCanciones } from '../../hooks/useCanciones';
import { useCartas } from '../../hooks/useCartas';
import { useAlbumes } from '../../hooks/useAlbumes';
import { useRecuerdos } from '../../hooks/useRecuerdos';
import { useCartaFinal } from '../../hooks/useCartaFinal';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  total: number;
  published: number;
  icon: ReactNode;
  href: string;
  actionLabel?: string;
}

function StatCard({ title, total, published, icon, href, actionLabel }: StatCardProps) {
  return (
    <Link to={href} className="admin-stat-card">
      <div className="admin-stat-card__icon" aria-hidden="true">{icon}</div>
      <div className="admin-stat-card__content">
        <h3 className="admin-stat-card__title">{title}</h3>
        <div className="admin-stat-card__counts">
          <span className="admin-stat-card__total">{total} total</span>
          <span className="admin-stat-card__published">{published} publicadas</span>
        </div>
      </div>
      {actionLabel && (
        <span className="admin-stat-card__action">{actionLabel}</span>
      )}
    </Link>
  );
}

export function Dashboard() {
  const { data: canciones, loading: cancionesLoading } = useCanciones({ incluirNoPublicados: true });
  const { data: cartas, loading: cartasLoading } = useCartas({ incluirNoPublicados: true });
  const { data: albumes, loading: albumesLoading } = useAlbumes({ incluirNoPublicados: true });
  const { data: recuerdos, loading: recuerdosLoading } = useRecuerdos({ incluirNoPublicados: true });
  const { data: cartaFinal, loading: cartaFinalLoading } = useCartaFinal();

  const loading = cancionesLoading || cartasLoading || albumesLoading || recuerdosLoading || cartaFinalLoading;

  const stats = [
    {
      title: 'Canciones',
      total: canciones.length,
      published: canciones.filter(c => c.publicado).length,
      icon: <Music size={28} aria-hidden="true" />,
      href: '/admin/canciones',
      actionLabel: 'Añadir canción',
    },
    {
      title: 'Cartas',
      total: cartas.length,
      published: cartas.filter(c => c.publicado).length,
      icon: <Mail size={28} aria-hidden="true" />,
      href: '/admin/cartas',
      actionLabel: 'Añadir carta',
    },
    {
      title: 'Álbumes',
      total: albumes.length,
      published: albumes.filter(a => a.publicado).length,
      icon: <BookOpen size={28} aria-hidden="true" />,
      href: '/admin/albumes',
      actionLabel: 'Nuevo álbum',
    },
    {
      title: 'Recuerdos',
      total: recuerdos.length,
      published: recuerdos.filter(r => r.publicado).length,
      icon: <Image size={28} aria-hidden="true" />,
      href: '/admin/recuerdos',
      actionLabel: 'Añadir recuerdo',
    },
    {
      title: 'Carta Final',
      total: cartaFinal ? 1 : 0,
      published: cartaFinal?.publicado ? 1 : 0,
      icon: <BookOpen size={28} aria-hidden="true" />,
      href: '/admin/carta-final',
      actionLabel: 'Editar',
    },
  ];

  if (loading) {
    return (
      <div className="admin-loading" role="status" aria-label="Cargando dashboard">
        <div className="admin-loading__spinner" aria-hidden="true" />
        <p>Cargando dashboard…</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <AdminPageHeader
        title="Dashboard"
        subtitle={`Hola, bienvenido al panel de administración.`}
      />

      <section className="admin-dashboard__stats" aria-label="Resumen de contenido">
        {stats.map((stat, _i) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <section className="admin-dashboard__quick-actions" aria-label="Accesos rápidos">
        <h2 className="admin-dashboard__section-title">Accesos rápidos</h2>
        <div className="admin-dashboard__actions">
          <Link to="/admin/importar" className="admin-dashboard__action-link">
            <Upload size={20} aria-hidden="true" />
            <span>Importar canciones</span>
          </Link>
          <Link to="/admin/canciones" className="admin-dashboard__action-link">
            <Plus size={20} aria-hidden="true" />
            <span>Añadir canción</span>
          </Link>
          <Link to="/admin/cartas" className="admin-dashboard__action-link">
            <Plus size={20} aria-hidden="true" />
            <span>Añadir carta</span>
          </Link>
          <Link to="/admin/albumes" className="admin-dashboard__action-link">
            <Plus size={20} aria-hidden="true" />
            <span>Nuevo álbum</span>
          </Link>
          <Link to="/admin/subir-album" className="admin-dashboard__action-link">
            <Upload size={20} aria-hidden="true" />
            <span>Subir álbum (varias fotos)</span>
          </Link>
          <Link to="/admin/recuerdos" className="admin-dashboard__action-link">
            <Plus size={20} aria-hidden="true" />
            <span>Añadir recuerdo</span>
          </Link>
        </div>
      </section>
    </div>
  );
}