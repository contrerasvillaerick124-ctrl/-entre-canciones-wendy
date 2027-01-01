import { useState } from 'react';
import { Plus, BookOpen, Pencil, Trash2 } from 'lucide-react';
import { useAlbumes } from '../../hooks/useAlbumes';
import { useRecuerdos } from '../../hooks/useRecuerdos';
import { useToast } from '../../components/admin/Toast';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable } from '../../components/admin/AdminTable';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { AlbumForm, INITIAL_ALBUM_FORM, type AlbumFormData } from '../../components/admin/AlbumForm';
import '../../styles/anim/admin-albumes.css';

interface AlbumFormErrors {
  titulo?: string;
}

export function Albumes() {
  const { data: albumes, loading, error, refetch, create, update, remove } = useAlbumes({ incluirNoPublicados: true });
  const { data: recuerdos } = useRecuerdos({ incluirNoPublicados: true });
  const { showToast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<AlbumFormData>(INITIAL_ALBUM_FORM);
  const [formErrors, setFormErrors] = useState<AlbumFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const abrirNuevo = () => {
    setEditingId(null);
    setFormData({ ...INITIAL_ALBUM_FORM, orden: albumes.length });
    setFormErrors({});
    setShowForm(true);
  };

  const abrirEdicion = (album: (typeof albumes)[number]) => {
    setEditingId(album.id);
    setFormData({
      titulo: album.titulo,
      subtitulo: album.subtitulo ?? '',
      portada_url: album.portada_url,
      orden: album.orden,
      publicado: album.publicado,
    });
    setFormErrors({});
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const titulo = formData.titulo.trim();
    if (!titulo) {
      setFormErrors({ titulo: 'El título es obligatorio.' });
      return;
    }
    setSubmitting(true);
    const payload = {
      titulo,
      subtitulo: formData.subtitulo.trim() || null,
      portada_url: formData.portada_url,
      orden: formData.orden,
      publicado: formData.publicado,
    };
    const result = editingId
      ? await update(editingId, payload)
      : await create(payload);
    setSubmitting(false);
    if (result.error) {
      showToast(result.error, 'error');
      return;
    }
    showToast(editingId ? 'Álbum actualizado.' : 'Álbum creado.', 'success');
    setShowForm(false);
    await refetch();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    const { error: err } = await remove(deleteId);
    setDeleting(false);
    if (err) {
      showToast(err, 'error');
      return;
    }
    showToast('Álbum eliminado. Sus fotos se conservan sin álbum.', 'success');
    setDeleteId(null);
  };

  const albumAEliminar = albumes.find((a) => a.id === deleteId);

  return (
    <div>
      <AdminPageHeader
        title="Álbumes"
        subtitle="Agrupa los recuerdos en álbumes físicos con portada propia."
        action={
          <button type="button" className="admin-btn admin-btn--primary" onClick={abrirNuevo}>
            <Plus size={18} aria-hidden="true" />
            Nuevo álbum
          </button>
        }
      />

      {error && <div className="admin-alert admin-alert--error" role="alert">{error}</div>}

      <AdminTable
        columns={[
          {
            key: 'portada',
            header: '',
            className: 'admin-table__col--thumb',
            render: (album) =>
              album.portada_url ? (
                <img src={album.portada_url} alt="" className="admin-cancion__thumb" />
              ) : (
                <span className="admin-album__sin-portada" aria-hidden="true">
                  <BookOpen size={18} />
                </span>
              ),
          },
          {
            key: 'titulo',
            header: 'Título',
            render: (album) => (
              <div>
                <span className="admin-cancion__titulo">{album.titulo}</span>
                {album.subtitulo && <div className="admin-album__subtitulo">{album.subtitulo}</div>}
              </div>
            ),
          },
          {
            key: 'fotos',
            header: 'Fotos',
            className: 'admin-table__col--center',
            render: (album) => recuerdos.filter((r) => r.album_id === album.id).length,
          },
          { key: 'orden', header: 'Orden', className: 'admin-table__col--center', render: (album) => album.orden },
          {
            key: 'publicado',
            header: 'Estado',
            render: (album) => (
              <span className={`admin-album__badge ${album.publicado ? 'admin-album__badge--si' : 'admin-album__badge--no'}`}>
                {album.publicado ? 'Publicado' : 'Borrador'}
              </span>
            ),
          },
          {
            key: 'acciones',
            header: '',
            className: 'admin-table__col--actions',
            render: (album) => (
              <div className="admin-table__actions">
                <button type="button" className="admin-table__action-btn" onClick={() => abrirEdicion(album)} aria-label={`Editar ${album.titulo}`}>
                  <Pencil size={16} aria-hidden="true" />
                </button>
                <button type="button" className="admin-table__action-btn admin-table__action-btn--danger" onClick={() => setDeleteId(album.id)} aria-label={`Eliminar ${album.titulo}`}>
                  <Trash2 size={16} aria-hidden="true" />
                </button>
              </div>
            ),
          },
        ]}
        data={albumes}
        loading={loading}
        emptyMessage="Aún no hay álbumes. Crea uno para agrupar recuerdos."
        emptyIcon={<BookOpen size={28} aria-hidden="true" />}
        rowKey={(album) => album.id}
      />

      <AlbumForm
        open={showForm}
        onClose={() => setShowForm(false)}
        title={editingId ? 'Editar álbum' : 'Nuevo álbum'}
        formData={formData}
        setFormData={setFormData}
        formErrors={formErrors}
        setFormErrors={setFormErrors}
        submitting={submitting}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={Boolean(deleteId)}
        title="Eliminar álbum"
        message={`¿Eliminar «${albumAEliminar?.titulo ?? ''}»? Las fotos no se borran: quedarán sin álbum.`}
        confirmText="Eliminar"
        variant="danger"
        onCancel={() => setDeleteId(null)}
        onConfirm={handleDelete}
        loading={deleting}
      />
    </div>
  );
}
