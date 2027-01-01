import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, X, Image } from 'lucide-react';
import { useRecuerdos } from '../../hooks/useRecuerdos';
import { useToast } from '../../components/admin/Toast';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable } from '../../components/admin/AdminTable';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { FormField, Input, Select, Textarea, ToggleSwitch } from '../../components/admin/FormField';
import { ImageUploader } from '../../components/admin/ImageUploader';
import { useAlbumes } from '../../hooks/useAlbumes';

interface RecuerdoFormData {
  imagen_url: string | null;
  caption: string;
  fecha: string;
  album_id: string | null;
  publicado: boolean;
  orden: number;
}

const INITIAL_FORM: RecuerdoFormData = {
  imagen_url: null,
  caption: '',
  fecha: '',
  album_id: null,
  publicado: false,
  orden: 0,
};

function formatFecha(fecha: string | null): string {
  if (!fecha) return '—';
  try {
    return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return fecha;
  }
}

function truncate(text: string | null, max: number): string {
  if (!text) return '—';
  return text.length > max ? text.slice(0, max).trim() + '…' : text;
}

export function Recuerdos() {
  const { data: recuerdos, loading, error, refetch, create, update, remove } = useRecuerdos({ incluirNoPublicados: true });
  const { data: albumes } = useAlbumes({ incluirNoPublicados: true });
  const { showToast } = useToast();

  const [filtroAlbum, setFiltroAlbum] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<RecuerdoFormData>(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState<Partial<RecuerdoFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; caption: string } | null>(null);

  const handleShowCreate = () => {
    setFormData(INITIAL_FORM);
    setFormErrors({});
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (recuerdo: typeof recuerdos[0]) => {
    setFormData({
      imagen_url: recuerdo.imagen_url,
      caption: recuerdo.caption || '',
      fecha: recuerdo.fecha || '',
      album_id: recuerdo.album_id ?? null,
      publicado: recuerdo.publicado,
      orden: recuerdo.orden,
    });
    setEditingId(recuerdo.id);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(INITIAL_FORM);
    setFormErrors({});
  };

  const validateForm = (): boolean => {
    const errors: Partial<RecuerdoFormData> = {};
    if (!formData.imagen_url) errors.imagen_url = 'La imagen es obligatoria';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    const payload = {
      ...formData,
      imagen_url: formData.imagen_url as string,
    };

    try {
      if (editingId) {
        const { error } = await update(editingId, payload);
        if (error) throw new Error(error);
        showToast('Recuerdo actualizado', 'success');
      } else {
        const { error } = await create(payload);
        if (error) throw new Error(error);
        showToast('Recuerdo añadido', 'success');
      }
      await refetch();
      handleCloseForm();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al guardar', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteConfirm) return;
    try {
      const { error } = await remove(deleteConfirm.id);
      if (error) throw new Error(error);
      showToast('Recuerdo eliminado', 'success');
      await refetch();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al eliminar', 'error');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const nombreAlbum = (albumId: string | null) =>
    albumId ? (albumes.find((a) => a.id === albumId)?.titulo ?? 'Álbum eliminado') : 'Sin álbum';

  const recuerdosVisibles = useMemo(
    () => (filtroAlbum ? recuerdos.filter((r) => (filtroAlbum === '__sin_album__' ? !r.album_id : r.album_id === filtroAlbum)) : recuerdos),
    [recuerdos, filtroAlbum]
  );

  const columns = [
    {
      key: 'imagen_url',
      header: '',
      render: (r: typeof recuerdos[0]) => (
        r.imagen_url && (
          <img
            src={r.imagen_url}
            alt=""
            className="admin-recuerdo__thumb"
            loading="lazy"
          />
        )
      ),
      className: 'admin-table__col--thumb',
    },
    {
      key: 'caption',
      header: 'Caption',
      render: (r: typeof recuerdos[0]) => (
        <span className={r.caption ? '' : 'admin-recuerdo__empty'} title={r.caption || undefined}>
          {truncate(r.caption, 40)}
        </span>
      ),
    },
    {
      key: 'fecha',
      header: 'Fecha',
      render: (r: typeof recuerdos[0]) => (
        <span className={r.fecha ? '' : 'admin-recuerdo__empty'}>
          {formatFecha(r.fecha)}
        </span>
      ),
    },
    {
      key: 'album_id',
      header: 'Álbum',
      render: (r: typeof recuerdos[0]) => (
        <span className={r.album_id ? '' : 'admin-recuerdo__empty'}>
          {nombreAlbum(r.album_id)}
        </span>
      ),
    },
    {
      key: 'publicado',
      header: 'Publicado',
      render: (r: typeof recuerdos[0]) => (
        <ToggleSwitch
          checked={r.publicado}
          onChange={() => {
            update(r.id, { publicado: !r.publicado }).then(({ error }) => {
              if (!error) refetch();
              else showToast(error, 'error');
            });
          }}
          disabled={submitting}
          label=""
        />
      ),
      className: 'admin-table__col--center',
    },
    {
      key: 'orden',
      header: 'Orden',
      render: (r: typeof recuerdos[0]) => <span>{r.orden}</span>,
      className: 'admin-table__col--center',
    },
    {
      key: 'actions',
      header: '',
      render: (r: typeof recuerdos[0]) => (
        <div className="admin-table__actions">
          <button
            type="button"
            className="admin-table__action-btn"
            onClick={() => handleEdit(r)}
            aria-label={`Editar recuerdo`}
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="admin-table__action-btn admin-table__action-btn--danger"
            onClick={() => setDeleteConfirm({ id: r.id, caption: r.caption || 'Sin caption' })}
            aria-label={`Eliminar recuerdo`}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      ),
      className: 'admin-table__col--actions',
    },
  ];

  return (
    <div className="admin-recuerdos">
      <AdminPageHeader
        title="Recuerdos"
        subtitle="Gestiona la galería de recuerdos fotográficos."
        action={
          <button type="button" className="admin-btn admin-btn--primary" onClick={handleShowCreate}>
            <Plus size={18} aria-hidden="true" />
            Añadir recuerdo
          </button>
        }
      />

      {error && (
        <div className="admin-alert admin-alert--error" role="alert">
          {error}
        </div>
      )}

      <div className="admin-filtro-album">
        <label htmlFor="admin-filtro-album">Filtrar por álbum</label>
        <Select
          id="admin-filtro-album"
          value={filtroAlbum}
          onChange={(e) => setFiltroAlbum(e.target.value)}
        >
          <option value="">Todos los álbumes</option>
          <option value="__sin_album__">Sin álbum</option>
          {albumes.map((album) => (
            <option key={album.id} value={album.id}>{album.titulo}</option>
          ))}
        </Select>
      </div>

      <AdminTable
        columns={columns}
        data={recuerdosVisibles}
        loading={loading}
        emptyMessage="Aún no hay recuerdos. Añade el primero."
        emptyIcon={<Image size={48} aria-hidden="true" />}
        rowKey={(r) => r.id}
      />

      {showForm && (
        <RecuerdoFormModal
          open={showForm}
          onClose={handleCloseForm}
          title={editingId ? 'Editar recuerdo' : 'Nuevo recuerdo'}
          formData={formData}
          setFormData={setFormData}
          formErrors={formErrors}
          setFormErrors={setFormErrors}
          submitting={submitting}
          onSubmit={handleSubmit}
          albumes={albumes}
        />
      )}

      {deleteConfirm && (
        <ConfirmDialog
          open
          title="Eliminar recuerdo"
          message={`¿Eliminar "${deleteConfirm.caption}"? El registro se borrará de la galería (la imagen se mantendrá en el almacenamiento).`}
          confirmText="Eliminar"
          variant="danger"
          onConfirm={handleDelete}
          onCancel={() => setDeleteConfirm(null)}
          loading={submitting}
        />
      )}
    </div>
  );
}

interface RecuerdoFormModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  formData: RecuerdoFormData;
  setFormData: React.Dispatch<React.SetStateAction<RecuerdoFormData>>;
  formErrors: Partial<RecuerdoFormData>;
  setFormErrors: React.Dispatch<React.SetStateAction<Partial<RecuerdoFormData>>>;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  albumes: { id: string; titulo: string }[];
}

function RecuerdoFormModal({
  open,
  onClose,
  title,
  formData,
  setFormData,
  formErrors,
  setFormErrors,
  submitting,
  onSubmit,
  albumes,
}: RecuerdoFormModalProps) {
  if (!open) return null;

  const handleChange = (field: keyof RecuerdoFormData, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="admin-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="recuerdo-form-title">
      <div className="admin-modal" onClick={e => e.stopPropagation()}>
        <header className="admin-modal__header">
          <h2 id="recuerdo-form-title" className="admin-modal__title">{title}</h2>
          <button type="button" className="admin-modal__close" onClick={onClose} aria-label="Cerrar">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={onSubmit} className="admin-modal__form">
          <FormField label="Imagen*" error={formErrors.imagen_url as string | undefined} required hint="JPG, PNG o WebP · máx. 5 MB">
            <ImageUploader
              bucket="memories"
              value={formData.imagen_url}
              onChange={url => handleChange('imagen_url', url)}
            />
          </FormField>

          <FormField label="Álbum" hint="Opcional: agrupa la foto en un álbum">
            <Select
              value={formData.album_id || ''}
              onChange={e => handleChange('album_id', e.target.value || null)}
              disabled={submitting}
            >
              <option value="">Sin álbum</option>
              {albumes.map((album) => (
                <option key={album.id} value={album.id}>{album.titulo}</option>
              ))}
            </Select>
          </FormField>

          <FormField label="Caption" hint="Texto breve descriptivo (opcional)">
            <Textarea
              value={formData.caption}
              onChange={e => handleChange('caption', e.target.value)}
              placeholder="Un recuerdo especial…"
              rows={3}
              disabled={submitting}
            />
          </FormField>

          <div className="admin-modal__row">
            <FormField label="Fecha" hint="Opcional: fecha del recuerdo">
              <Input
                type="date"
                value={formData.fecha}
                onChange={e => handleChange('fecha', e.target.value)}
                disabled={submitting}
              />
            </FormField>
            <FormField label="Orden">
              <Input
                type="number"
                min="0"
                value={formData.orden}
                onChange={e => handleChange('orden', parseInt(e.target.value) || 0)}
                disabled={submitting}
              />
            </FormField>
          </div>

          <FormField label="Publicado">
            <ToggleSwitch
              checked={formData.publicado}
              onChange={() => handleChange('publicado', !formData.publicado)}
              disabled={submitting}
              label="Visible en la galería pública"
            />
          </FormField>

          <footer className="admin-modal__footer">
            <button type="button" className="admin-btn admin-btn--secondary" onClick={onClose} disabled={submitting}>
              Cancelar
            </button>
            <button type="submit" className="admin-btn admin-btn--primary" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 size={16} aria-hidden="true" className="admin-btn__spinner" />
                  Guardando…
                </>
              ) : (
                'Guardar'
              )}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}