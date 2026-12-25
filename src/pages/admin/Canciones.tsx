import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, X, Music, Rocket } from 'lucide-react';
import { useCanciones } from '../../hooks/useCanciones';
import { useCartas } from '../../hooks/useCartas';
import { useToast } from '../../components/admin/Toast';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { AdminTable } from '../../components/admin/AdminTable';
import { ConfirmDialog } from '../../components/admin/ConfirmDialog';
import { FormField, Input, Textarea, Select, ToggleSwitch } from '../../components/admin/FormField';
import { ImageUploader } from '../../components/admin/ImageUploader';
import { AudioUploader } from '../../components/admin/AudioUploader';

interface CancionFormData {
  titulo: string;
  artista: string;
  dedicatoria: string;
  enlace_spotify: string;
  enlace_youtube: string;
  portada_url: string | null;
  audio_url: string | null;
  favorita: boolean;
  carta_id: string | null;
  publicado: boolean;
  orden: number;
}

const INITIAL_FORM: CancionFormData = {
  titulo: '',
  artista: '',
  dedicatoria: '',
  enlace_spotify: '',
  enlace_youtube: '',
  portada_url: null,
  audio_url: null,
  favorita: false,
  carta_id: null,
  publicado: false,
  orden: 0,
};

export function Canciones() {
  const { data: canciones, loading, error, refetch, create, update, remove } = useCanciones({ incluirNoPublicados: true });
  const { data: cartas } = useCartas({ incluirNoPublicados: true });
  const { showToast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<CancionFormData>(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState<Partial<CancionFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; titulo: string } | null>(null);

  const handleShowCreate = () => {
    setFormData(INITIAL_FORM);
    setFormErrors({});
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (cancion: typeof canciones[0]) => {
    setFormData({
      titulo: cancion.titulo,
      artista: cancion.artista,
      dedicatoria: cancion.dedicatoria || '',
      enlace_spotify: cancion.enlace_spotify || '',
      enlace_youtube: cancion.enlace_youtube || '',
      portada_url: cancion.portada_url || null,
      audio_url: cancion.audio_url || null,
      favorita: cancion.favorita,
      carta_id: cancion.carta_id || null,
      publicado: cancion.publicado,
      orden: cancion.orden,
    });
    setEditingId(cancion.id);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(INITIAL_FORM);
    setFormErrors({});
  };

  const validateForm = (): boolean => {
    const errors: Partial<CancionFormData> = {};
    if (!formData.titulo.trim()) errors.titulo = 'El título es obligatorio';
    if (!formData.artista.trim()) errors.artista = 'El artista es obligatorio';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    const payload = { ...formData };
    if (!payload.carta_id) {
      const { carta_id: _carta_id, ...rest } = payload;
      Object.assign(payload, rest);
    }

    try {
      if (editingId) {
        const { error } = await update(editingId, payload);
        if (error) throw new Error(error);
        showToast('Canción actualizada', 'success');
      } else {
        const { error } = await create(payload);
        if (error) throw new Error(error);
        showToast('Canción creada', 'success');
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
      showToast('Canción eliminada', 'success');
      await refetch();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al eliminar', 'error');
    } finally {
      setDeleteConfirm(null);
    }
  };

  const [publicando, setPublicando] = useState(false);
  const noPublicadas = (canciones ?? []).filter((c) => !c.publicado);

  const handlePublicarTodas = async () => {
    if (publicando || noPublicadas.length === 0) return;
    setPublicando(true);
    try {
      const resultados = await Promise.all(
        noPublicadas.map((c) => update(c.id, { publicado: true }))
      );
      const primerError = resultados.find((r) => r.error)?.error;
      if (primerError) throw new Error(primerError);
      showToast(`Publicadas ${noPublicadas.length} canciones`, 'success');
      await refetch();
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al publicar', 'error');
    } finally {
      setPublicando(false);
    }
  };

  const columns = [
    {
      key: 'portada_url',
      header: '',
      render: (c: typeof canciones[0]) => (
        c.portada_url && (
          <img src={c.portada_url} alt="" className="admin-cancion__thumb" />
        )
      ),
      className: 'admin-table__col--thumb',
    },
    {
      key: 'titulo',
      header: 'Título',
      render: (c: typeof canciones[0]) => (
        <span className="admin-cancion__titulo">{c.titulo}</span>
      ),
    },
    {
      key: 'artista',
      header: 'Artista',
      render: (c: typeof canciones[0]) => <span>{c.artista}</span>,
    },
    {
      key: 'carta',
      header: 'Carta',
      render: (c: typeof canciones[0]) => (
        <span className={c.carta ? '' : 'admin-cancion__empty'}>
          {c.carta?.titulo || '—'}
        </span>
      ),
    },
    {
      key: 'publicado',
      header: 'Publicado',
      render: (c: typeof canciones[0]) => (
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
      render: (c: typeof canciones[0]) => <span>{c.orden}</span>,
      className: 'admin-table__col--center',
    },
    {
      key: 'actions',
      header: '',
      render: (c: typeof canciones[0]) => (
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
    <div className="admin-canciones">
      <AdminPageHeader
        title="Canciones"
        subtitle="Gestiona las canciones del tocadiscos."
        action={
          <>
            {noPublicadas.length > 0 && (
              <button
                type="button"
                className="admin-btn admin-btn--secondary"
                onClick={handlePublicarTodas}
                disabled={publicando}
              >
                {publicando ? (
                  <>
                    <Loader2 size={18} aria-hidden="true" className="admin-btn__spinner" />
                    Publicando…
                  </>
                ) : (
                  <>
                    <Rocket size={18} aria-hidden="true" />
                    Publicar todas
                  </>
                )}
              </button>
            )}
            <button type="button" className="admin-btn admin-btn--primary" onClick={handleShowCreate}>
              <Plus size={18} aria-hidden="true" />
              Añadir canción
            </button>
          </>
        }
      />

      {error && (
        <div className="admin-alert admin-alert--error" role="alert">
          {error}
        </div>
      )}

      <AdminTable
        columns={columns}
        data={canciones}
        loading={loading}
        emptyMessage="Aún no hay canciones. Crea la primera."
        emptyIcon={<Music size={48} aria-hidden="true" />}
        rowKey={(c) => c.id}
      />

      {showForm && (
        <SongFormModal
          open={showForm}
          onClose={handleCloseForm}
          title={editingId ? 'Editar canción' : 'Nueva canción'}
          formData={formData}
          setFormData={setFormData}
          formErrors={formErrors}
          setFormErrors={setFormErrors}
          submitting={submitting}
          onSubmit={handleSubmit}
          cartas={cartas}
          currentPortada={formData.portada_url}
          onPortadaChange={(url) => setFormData(prev => ({ ...prev, portada_url: url }))}
        />
      )}

      {deleteConfirm && (
        <ConfirmDialog
          open
          title="Eliminar canción"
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

interface SongFormModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  formData: CancionFormData;
  setFormData: React.Dispatch<React.SetStateAction<CancionFormData>>;
  formErrors: Partial<CancionFormData>;
  setFormErrors: React.Dispatch<React.SetStateAction<Partial<CancionFormData>>>;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  cartas: { id: string; titulo: string; cancion_id: string | null }[];
  currentPortada: string | null;
  onPortadaChange: (url: string | null) => void;
}

function SongFormModal({
  open,
  onClose,
  title,
  formData,
  setFormData,
  formErrors,
  setFormErrors,
  submitting,
  onSubmit,
  cartas,
  currentPortada,
  onPortadaChange,
}: SongFormModalProps) {
  if (!open) return null;

  const handleChange = (field: keyof CancionFormData, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="admin-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="song-form-title">
      <div className="admin-modal" onClick={e => e.stopPropagation()}>
        <header className="admin-modal__header">
          <h2 id="song-form-title" className="admin-modal__title">{title}</h2>
          <button type="button" className="admin-modal__close" onClick={onClose} aria-label="Cerrar">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={onSubmit} className="admin-modal__form">
          <FormField label="Título*" error={formErrors.titulo} required>
            <Input
              value={formData.titulo}
              onChange={e => handleChange('titulo', e.target.value)}
              placeholder="Título de la canción"
              disabled={submitting}
            />
          </FormField>

          <FormField label="Artista*" error={formErrors.artista} required>
            <Input
              value={formData.artista}
              onChange={e => handleChange('artista', e.target.value)}
              placeholder="Nombre del artista"
              disabled={submitting}
            />
          </FormField>

          <FormField label="Dedicatoria" hint="Texto que se muestra en el tocadiscos">
            <Textarea
              value={formData.dedicatoria}
              onChange={e => handleChange('dedicatoria', e.target.value)}
              placeholder="Una dedicatoria para Wendy…"
              rows={3}
              disabled={submitting}
            />
          </FormField>

          <div className="admin-modal__row">
            <FormField label="Enlace Spotify" hint="URL completa de Spotify">
              <Input
                type="url"
                value={formData.enlace_spotify}
                onChange={e => handleChange('enlace_spotify', e.target.value)}
                placeholder="https://open.spotify.com/track/…"
                disabled={submitting}
              />
            </FormField>
            <FormField label="Enlace YouTube" hint="URL completa de YouTube">
              <Input
                type="url"
                value={formData.enlace_youtube}
                onChange={e => handleChange('enlace_youtube', e.target.value)}
                placeholder="https://youtu.be/…"
                disabled={submitting}
              />
            </FormField>
          </div>

          <FormField label="Portada" hint="JPG, PNG o WebP · máx. 5 MB">
            <ImageUploader
              bucket="covers"
              value={currentPortada}
              onChange={onPortadaChange}
              error={formErrors.portada_url as string | undefined}
            />
          </FormField>

          <div className="admin-modal__row">
            <FormField label="Favorita" hint="Resalta en Welcome">
              <ToggleSwitch
                checked={formData.favorita}
                onChange={() => handleChange('favorita', !formData.favorita)}
                disabled={submitting}
                label="Marcar como favorita"
              />
            </FormField>
            <FormField label="Audio" hint="MP3, M4A o WAV · máx. 20 MB">
              <AudioUploader
                value={formData.audio_url}
                onChange={(url) => handleChange('audio_url', url)}
                error={formErrors.audio_url as string | undefined}
              />
            </FormField>
          </div>

          <FormField label="Carta asociada" hint="Opcional: vincula una carta existente">
            <Select
              value={formData.carta_id || ''}
              onChange={e => handleChange('carta_id', e.target.value || null)}
              disabled={submitting}
            >
              <option value="">— Ninguna —</option>
              {cartas.map(carta => (
                <option key={carta.id} value={carta.id}>
                  {carta.titulo}
                </option>
              ))}
            </Select>
          </FormField>

          <div className="admin-modal__row">
            <FormField label="Publicado">
              <ToggleSwitch
                checked={formData.publicado}
                onChange={() => handleChange('publicado', !formData.publicado)}
                disabled={submitting}
                label="Visible en el tocadiscos público"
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