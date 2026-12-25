import { useState } from 'react';
import { Plus, Mail, Pencil, Trash2 } from 'lucide-react';
import { useCartas } from '../../hooks/useCartas';
import { useCanciones } from '../../hooks/useCanciones';
import { useToast } from '../../components/admin/Toast';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable } from '../../components/admin/AdminTable';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { ToggleSwitch } from '../../components/admin/FormField';
import { CartaForm, INITIAL_CARTA_FORM, type CartaFormData } from '../../components/admin/CartaForm';

export function Cartas() {
  const { data: cartas, loading, error, refetch, create, update, remove } = useCartas({ incluirNoPublicados: true });
  const { data: canciones } = useCanciones({ incluirNoPublicados: true });
  const { showToast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<CartaFormData>(INITIAL_CARTA_FORM);
  const [formErrors, setFormErrors] = useState<Partial<CartaFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; titulo: string } | null>(null);

  const handleShowCreate = () => {
    setFormData(INITIAL_CARTA_FORM);
    setFormErrors({});
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (carta: typeof cartas[0]) => {
    setFormData({
      titulo: carta.titulo,
      subtitulo: carta.subtitulo || '',
      imagen_url: carta.imagen_url ?? null,
      contenido: carta.contenido ?? '',
      cancion_id: carta.cancion_id || null,
      publicado: carta.publicado,
      orden: carta.orden,
    });
    setEditingId(carta.id);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(INITIAL_CARTA_FORM);
    setFormErrors({});
  };

  const validateForm = (): boolean => {
    const errors: Partial<CartaFormData> = {};
    if (!formData.titulo.trim()) errors.titulo = 'El título es obligatorio';
    if (!formData.imagen_url && !formData.contenido?.trim()) {
      errors.contenido = 'Agrega un poema (imagen) o texto alternativo.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    const payload = { ...formData };
    if (!payload.cancion_id) {
      const { cancion_id: _cancion_id, ...rest } = payload;
      Object.assign(payload, rest);
    }

    try {
      if (editingId) {
        const { error } = await update(editingId, payload);
        if (error) throw new Error(error);
        showToast('Carta actualizada', 'success');
      } else {
        const { error } = await create(payload);
        if (error) throw new Error(error);
        showToast('Carta creada', 'success');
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
      showToast('Carta eliminada', 'success');
      await refetch();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al eliminar', 'error');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const truncate = (text: string | null, max: number) =>
    text ? (text.length > max ? text.slice(0, max).trim() + '…' : text) : '—';

  const columns = [
    {
      key: 'imagen',
      header: 'Poema',
      render: (c: typeof cartas[0]) =>
        c.imagen_url ? (
          <img src={c.imagen_url} alt={`Imagen de ${c.titulo}`} className="admin-carta__thumb" />
        ) : (
          <span className="admin-carta__empty">—</span>
        ),
      className: 'admin-table__col--thumb',
    },
    {
      key: 'titulo',
      header: 'Título',
      render: (c: typeof cartas[0]) => (
        <span className="admin-carta__titulo">{c.titulo}</span>
      ),
    },
    {
      key: 'subtitulo',
      header: 'Subtítulo',
      render: (c: typeof cartas[0]) => (
        <span className={c.subtitulo ? '' : 'admin-carta__empty'}>
          {c.subtitulo || '—'}
        </span>
      ),
    },
    {
      key: 'contenido',
      header: 'Contenido',
      render: (c: typeof cartas[0]) => (
        <span className="admin-carta__contenido-preview" title={c.contenido ?? ''}>
          {truncate(c.contenido, 60)}
        </span>
      ),
    },
    {
      key: 'cancion',
      header: 'Canción asociada',
      render: (c: typeof cartas[0]) => (
        <span className={c.cancion ? '' : 'admin-carta__empty'}>
          {c.cancion ? `${c.cancion.titulo} — ${c.cancion.artista}` : '—'}
        </span>
      ),
    },
    {
      key: 'publicado',
      header: 'Publicado',
      render: (c: typeof cartas[0]) => (
        <ToggleSwitch
          checked={c.publicado}
          onChange={() => {
            update(c.id, { publicado: !c.publicado }).then(({ error }) => {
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
      render: (c: typeof cartas[0]) => <span>{c.orden}</span>,
      className: 'admin-table__col--center',
    },
    {
      key: 'actions',
      header: '',
      render: (c: typeof cartas[0]) => (
        <div className="admin-table__actions">
          <button
            type="button"
            className="admin-table__action-btn"
            onClick={() => handleEdit(c)}
            aria-label={`Editar ${c.titulo}`}
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="admin-table__action-btn admin-table__action-btn--danger"
            onClick={() => setDeleteConfirm({ id: c.id, titulo: c.titulo })}
            aria-label={`Eliminar ${c.titulo}`}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      ),
      className: 'admin-table__col--actions',
    },
  ];

  return (
    <div className="admin-cartas">
      <AdminPageHeader
        title="Cartas"
        subtitle="Gestiona las cartas de la correspondencia."
        action={
          <button type="button" className="admin-btn admin-btn--primary" onClick={handleShowCreate}>
            <Plus size={18} aria-hidden="true" />
            Añadir carta
          </button>
        }
      />

      {error && (
        <div className="admin-alert admin-alert--error" role="alert">
          {error}
        </div>
      )}

      <AdminTable
        columns={columns}
        data={cartas}
        loading={loading}
        emptyMessage="Aún no hay cartas. Crea la primera."
        emptyIcon={<Mail size={48} aria-hidden="true" />}
        rowKey={(c) => c.id}
      />

      {showForm && (
        <CartaForm
          open={showForm}
          onClose={handleCloseForm}
          title={editingId ? 'Editar carta' : 'Nueva carta'}
          formData={formData}
          setFormData={setFormData}
          formErrors={formErrors}
          setFormErrors={setFormErrors}
          submitting={submitting}
          onSubmit={handleSubmit}
          canciones={canciones ?? []}
        />
      )}

      {deleteConfirm && (
        <ConfirmDialog
          open
          title="Eliminar carta"
          message={`¿Eliminar "${deleteConfirm.titulo}"? Esta acción no se puede deshacer.`}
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
