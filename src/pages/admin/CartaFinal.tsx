import { useState, useEffect } from 'react';
import { Save, Loader2, BookOpen, Edit3, AlertCircle } from 'lucide-react';
import { useCartaFinal } from '../../hooks/useCartaFinal';
import { useToast } from '../../components/admin/Toast';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { LoadingState } from '../../components/admin/LoadingState';
import { EmptyState } from '../../components/admin/EmptyState';
import { FormField, Input, Textarea, ToggleSwitch } from '../../components/admin/FormField';

interface CartaFinalFormData {
  titulo: string;
  contenido: string;
  publicado: boolean;
}

const INITIAL_FORM: CartaFinalFormData = {
  titulo: '',
  contenido: '',
  publicado: false,
};

export function CartaFinal() {
  const { data: cartaFinal, loading, error, refetch, update } = useCartaFinal();
  const { showToast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<CartaFinalFormData>(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState<Partial<CartaFinalFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [originalData, setOriginalData] = useState<CartaFinalFormData | null>(null);
  const [dirty, setDirty] = useState(false);

  const isNew = !cartaFinal;
  const initialData = cartaFinal || INITIAL_FORM;

  useEffect(() => {
    if (!loading && !showForm) {
      const dataToLoad: CartaFinalFormData = {
        titulo: initialData.titulo || '',
        contenido: initialData.contenido || '',
        publicado: initialData.publicado ?? false,
      };
      setFormData(dataToLoad);
      setOriginalData(dataToLoad);
      setDirty(false);
    }
  }, [loading, initialData, showForm]);

  useEffect(() => {
    const isDirty = JSON.stringify(formData) !== JSON.stringify(originalData);
    setDirty(isDirty);
  }, [formData, originalData]);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (dirty && showForm) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [dirty, showForm]);

  const handleShowCreate = () => {
    setFormData(INITIAL_FORM);
    setFormErrors({});
    setOriginalData(INITIAL_FORM);
    setDirty(false);
    setShowForm(true);
    setActiveTab('edit');
  };

  const handleDiscard = () => {
    if (originalData) {
      setFormData(originalData);
      setFormErrors({});
      setDirty(false);
      showToast('Cambios descartados', 'info');
    }
  };

  const validateForm = (): boolean => {
    const errors: Partial<CartaFinalFormData> = {};
    if (!formData.titulo.trim()) errors.titulo = 'El título es obligatorio';
    if (!formData.contenido.trim()) errors.contenido = 'El contenido es obligatorio';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    const payload: CartaFinalFormData = { ...formData };

    try {
      const { error } = await update(payload);
      if (error) throw new Error(error);
      showToast('Carta final guardada', 'success');
      await refetch();
      setOriginalData({ ...formData });
      setDirty(false);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error al guardar', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: keyof CartaFinalFormData, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const parrafos = formData.contenido.split('\n').filter(p => p.trim() !== '');

  if (loading) {
    return <LoadingState message="Cargando carta final…" size="lg" />;
  }

  if (error) {
    return (
      <div className="admin-carta-final">
        <AdminPageHeader title="Carta Final" subtitle="Gestiona la carta final 'Para ti'." />
        <div className="admin-alert admin-alert--error" role="alert">{error}</div>
      </div>
    );
  }

  if (isNew && !showForm) {
    return (
      <div className="admin-carta-final">
        <AdminPageHeader title="Carta Final" subtitle="Gestiona la carta final 'Para ti'." />
        <EmptyState
          icon={<BookOpen size={48} aria-hidden="true" />}
          title="Carta final no creada"
          message="Aún no existe la carta final. Crea la primera versión para empezar a editar."
          action={{ label: 'Crear carta final', onClick: handleShowCreate }}
        />
      </div>
    );
  }

  if (!showForm) {
    setShowForm(true);
  }

  const hasChanges = dirty && showForm;
  const canSave = !submitting && formData.titulo.trim() && formData.contenido.trim();

  return (
    <div className="admin-carta-final">
      <AdminPageHeader
        title="Carta Final"
        subtitle="Gestiona la carta final 'Para ti'."
        action={
          <>
            {hasChanges && (
              <span className="admin-header__dirty-indicator" aria-live="polite">
                <AlertCircle size={16} aria-hidden="true" />
                Cambios sin guardar
              </span>
            )}
            {!isNew && (
              <button
                type="button"
                className="admin-btn admin-btn--ghost"
                onClick={handleShowCreate}
              >
                <Edit3 size={16} aria-hidden="true" />
                Editar
              </button>
            )}
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              onClick={handleSubmit}
              disabled={!canSave || !dirty}
            >
              {submitting ? (
                <>
                  <Loader2 size={16} aria-hidden="true" className="admin-btn__spinner" />
                  Guardando…
                </>
              ) : (
                <>
                  <Save size={16} aria-hidden="true" />
                  Guardar cambios
                </>
              )}
            </button>
          </>
        }
      />

      <div className="admin-carta-final__editor">
        <div className="admin-carta-final__tabs" role="tablist" aria-label="Vista">
          <button
            role="tab"
            aria-selected={activeTab === 'edit'}
            className={`admin-carta-final__tab ${activeTab === 'edit' ? 'admin-carta-final__tab--active' : ''}`}
            onClick={() => setActiveTab('edit')}
          >
            <Edit3 size={18} aria-hidden="true" />
            <span>Editar</span>
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'preview'}
            className={`admin-carta-final__tab ${activeTab === 'preview' ? 'admin-carta-final__tab--active' : ''}`}
            onClick={() => setActiveTab('preview')}
          >
            <BookOpen size={18} aria-hidden="true" />
            <span>Previsualizar</span>
          </button>
        </div>

        <div className="admin-carta-final__panels">
          <div
            role="tabpanel"
            aria-labelledby="tab-edit"
            hidden={activeTab !== 'edit'}
            className="admin-carta-final__panel"
          >
            <form onSubmit={handleSubmit} className="admin-carta-final__form">
              <FormField label="Título*" error={formErrors.titulo} required>
                <Input
                  value={formData.titulo}
                  onChange={e => handleChange('titulo', e.target.value)}
                  placeholder="Título de la carta final"
                  disabled={submitting}
                />
              </FormField>

              <FormField label="Contenido*" error={formErrors.contenido} required hint="Se respetan los saltos de línea. Mínimo 10 filas.">
                <Textarea
                  value={formData.contenido}
                  onChange={e => handleChange('contenido', e.target.value)}
                  placeholder="Escribe el contenido completo de la carta final…"
                  rows={12}
                  disabled={submitting}
                  style={{ fontFamily: 'inherit', lineHeight: '1.7' }}
                />
              </FormField>

              <FormField label="Publicado">
                <ToggleSwitch
                  checked={formData.publicado}
                  onChange={() => handleChange('publicado', !formData.publicado)}
                  disabled={submitting}
                  label="Visible en la sección 'Para ti' del sitio público"
                />
              </FormField>

              <footer className="admin-carta-final__form-footer">
                <button type="button" className="admin-btn admin-btn--secondary" onClick={handleDiscard} disabled={!dirty || submitting}>
                  Descartar cambios
                </button>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={!canSave || !dirty}>
                  {submitting ? (
                    <>
                      <Loader2 size={16} aria-hidden="true" className="admin-btn__spinner" />
                      Guardando…
                    </>
                  ) : (
                    <>
                      <Save size={16} aria-hidden="true" />
                      Guardar cambios
                    </>
                  )}
                </button>
              </footer>
            </form>
          </div>

          <div
            role="tabpanel"
            aria-labelledby="tab-preview"
            hidden={activeTab !== 'preview'}
            className="admin-carta-final__panel admin-carta-final__preview"
          >
            <div className="admin-carta-final__preview-inner">
              {!formData.titulo.trim() && !formData.contenido.trim() ? (
                <div className="admin-carta-final__preview-empty">
                  <BookOpen size={48} aria-hidden="true" />
                  <p>No hay contenido para previsualizar.</p>
                  <p className="admin-carta-final__preview-empty-hint">Escribe en la pestaña "Editar" para ver la vista previa.</p>
                </div>
              ) : (
                <>
                  {!formData.publicado && (
                    <div className="admin-carta-final__preview-banner" role="status">
                      <span>Vista previa — esta carta aún no está publicada</span>
                    </div>
                  )}
                  <article className="admin-carta-final__preview-letter">
                    <header className="admin-carta-final__preview-header">
                      <h1 className="admin-carta-final__preview-title">{formData.titulo || 'Sin título'}</h1>
                    </header>
                    <div className="admin-carta-final__preview-content">
                      {parrafos.map((parrafo, i) => (
                        <p key={i} className="admin-carta-final__preview-paragraph">
                          {parrafo}
                        </p>
                      ))}
                      {parrafos.length === 0 && (
                        <p className="admin-carta-final__preview-placeholder">(contenido vacío)</p>
                      )}
                    </div>
                  </article>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}