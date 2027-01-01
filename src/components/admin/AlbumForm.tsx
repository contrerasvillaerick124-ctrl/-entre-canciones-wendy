import { useCallback } from 'react';
import { X, Loader2 } from 'lucide-react';

import { ImageUploader } from './ImageUploader';
import { FormField, Input, ToggleSwitch } from './FormField';

export interface AlbumFormData {
  titulo: string;
  subtitulo: string;
  portada_url: string | null;
  orden: number;
  publicado: boolean;
}

export const INITIAL_ALBUM_FORM: AlbumFormData = {
  titulo: '',
  subtitulo: '',
  portada_url: null,
  orden: 0,
  publicado: false,
};

interface AlbumFormProps {
  open: boolean;
  onClose: () => void;
  title: string;
  formData: AlbumFormData;
  setFormData: React.Dispatch<React.SetStateAction<AlbumFormData>>;
  formErrors: Partial<AlbumFormData>;
  setFormErrors: React.Dispatch<React.SetStateAction<Partial<AlbumFormData>>>;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
}

export function AlbumForm({
  open,
  onClose,
  title,
  formData,
  setFormData,
  formErrors,
  setFormErrors,
  submitting,
  onSubmit,
}: AlbumFormProps) {
  const handleChange = useCallback(
    (field: keyof AlbumFormData, value: unknown) => {
      setFormData(prev => ({ ...prev, [field]: value }));
      if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: undefined }));
    },
    [setFormData, formErrors, setFormErrors]
  );

  if (!open) return null;

  return (
    <div className="admin-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="album-form-title">
      <div className="admin-modal" onClick={e => e.stopPropagation()}>
        <header className="admin-modal__header">
          <h2 id="album-form-title" className="admin-modal__title">{title}</h2>
          <button type="button" className="admin-modal__close" onClick={onClose} aria-label="Cerrar">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={onSubmit} className="admin-modal__form">
          <FormField label="Título*" error={formErrors.titulo} required>
            <Input
              value={formData.titulo}
              onChange={e => handleChange('titulo', e.target.value)}
              placeholder="Nombre del álbum"
              disabled={submitting}
            />
          </FormField>

          <FormField label="Subtítulo" hint="Opcional: texto manuscrito bajo el título">
            <Input
              value={formData.subtitulo}
              onChange={e => handleChange('subtitulo', e.target.value)}
              placeholder="Subtítulo opcional"
              disabled={submitting}
            />
          </FormField>

          <ImageUploader
            bucket="memories"
            value={formData.portada_url}
            onChange={url => handleChange('portada_url', url)}
            label="Portada"
            hint="Opcional: si se deja vacía, se usa la primera foto del álbum"
            error={formErrors.portada_url as string | undefined}
          />

          <div className="admin-modal__row">
            <FormField label="Publicado">
              <ToggleSwitch
                checked={formData.publicado}
                onChange={() => handleChange('publicado', !formData.publicado)}
                disabled={submitting}
                label="Visible en la galería pública"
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
