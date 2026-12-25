import { Outlet } from 'react-router-dom';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { ToastProvider } from '../../components/admin/Toast';

export function AdminLayout() {
  return (
    <ToastProvider>
      <div className="admin-layout">
        <AdminSidebar />
        <main className="admin-layout__main" role="main">
          <div className="admin-open-banner" role="status">
            Modo abierto temporal — cerrar antes de publicar
          </div>
          <Outlet />
        </main>
      </div>
    </ToastProvider>
  );
}