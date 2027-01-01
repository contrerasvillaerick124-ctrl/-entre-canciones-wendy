import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, LayoutDashboard, Music, Mail, Image, BookOpen, Upload } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/canciones', label: 'Canciones', icon: Music },
  { path: '/admin/importar', label: 'Importar', icon: Upload },
  { path: '/admin/cartas', label: 'Cartas', icon: Mail },
  { path: '/admin/albumes', label: 'Álbumes', icon: BookOpen },
  { path: '/admin/subir-album', label: 'Subir álbum', icon: Upload },
  { path: '/admin/recuerdos', label: 'Recuerdos', icon: Image },
  { path: '/admin/carta-final', label: 'Carta Final', icon: BookOpen },
];

export function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="admin-sidebar__toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-expanded={mobileOpen}
        aria-controls="admin-sidebar"
        aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
      >
        {mobileOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
      </button>

      <aside id="admin-sidebar" className={`admin-sidebar ${mobileOpen ? 'admin-sidebar--open' : ''}`} role="navigation" aria-label="Navegación administración">
        <div className="admin-sidebar__header">
          <h2 className="admin-sidebar__title">Entre canciones, Wendy</h2>
          <span className="admin-sidebar__subtitle">Admin</span>
        </div>

        <nav className="admin-sidebar__nav">
          <ul className="admin-sidebar__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `admin-sidebar__link ${isActive ? 'admin-sidebar__link--active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <item.icon className="admin-sidebar__icon" size={20} aria-hidden="true" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {mobileOpen && (
        <div
          className="admin-sidebar__backdrop"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}