import { useCallback } from 'react';
import { X, Loader2 } from 'lucide-react';

import { ImageUploader } from './ImageUploader';
import { FormField, Input, Textarea, Select, ToggleSwitch } from './FormField';

export interface CartaFormData {
  titulo: string;
  subtitulo: string;
  imagen_url: string | null;
  contenido: string;
  cancion_id: string | null;
  publicado: boolean;
  orden: number;
}

export const INITIAL_CARTA_FORM: CartaFormData = {
  titulo: '',
  subtitulo: '',
  imagen_url: null,
  contenido: '',
  cancion_id: null,
  publicado: false,
  orden: 0,
};

interface CartaFormProps {
  open: boolean;
  onClose: () => void;
  title: string;
  formData: CartaFormData;
  setFormData: React.Dispatch<React.SetStateAction<CartaFormData>>;
  formErrors: Partial<CartaFormData>;
  setFormErrors: React.Dispatch<React.SetStateAction<Partial<CartaFormData>>>;
  submitting: boolean;
  onSubmit: (e: React.FormEvent) => void;
  canciones: { id: string; titulo: string; artista: string; carta_id: string | null }[];
}

export function CartaForm({
  open,
  onClose,
  title,
  formData,
  setFormData,
  formErrors,
  setFormErrors,
  submitting,
  onSubmit,
  canciones,
}: CartaFormProps) {
  const handleChange = useCallback(
    (field: keyof CartaFormData, value: unknown) => {
      setFormData(prev => ({ ...prev, [field]: value }));
      if (formErrors[field]) setFormErrors(prev => ({ ...prev, [field]: undefined }));
    },
    [setFormData, formErrors, setFormErrors]
  );

  if (!open) return null;

  return (
    <div className="admin-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="carta-form-title">
      <div className="admin-modal" onClick={e => e.stopPropagation()}>
        <header className="admin-modal__header">
          <h2 id="carta-form-title" className="admin-modal__title">{title}</h2>
          <button type="button" className="admin-modal__close" onClick={onClose} aria-label="Cerrar">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={onSubmit} className="admin-modal__form">
          <FormField label="Título*" error={formErrors.titulo} required>
            <Input
              value={formData.titulo}
              onChange={e => handleChange('titulo', e.target.value)}
              placeholder="Título de la carta"
              disabled={submitting}
            />
          </FormField>

          <FormField label="Subtítulo" hint="Opcional: texto breve bajo el título">
            <Input
              value={formData.subtitulo}
              onChange={e => handleChange('subtitulo', e.target.value)}
              placeholder="Subtítulo opcional"
              disabled={submitting}
            />
          </FormField>

          <ImageUploader
            bucket="poemas"
            value={formData.imagen_url}
            onChange={url => handleChange('imagen_url', url)}
            label="Poema (imagen)"
            hint="JPG, PNG o WebP · máx. 5 MB"
            error={formErrors.imagen_url as string | undefined}
          />

          <FormField label="Texto alternativo" hint="Opcional: texto de la carta si no hay imagen. Se respetan los saltos de línea.">
            <Textarea
              value={formData.contenido}
              onChange={e => handleChange('contenido', e.target.value)}
              placeholder="Escribe el texto alternativo de la carta…"
              rows={6}
              disabled={submitting}
              style={{ fontFamily: 'inherit', lineHeight: '1.6' }}
            />
          </FormField>

          <FormField label="Canción asociada" hint="Opcional: vincula una canción existente">
            <Select
              value={formData.cancion_id || ''}
              onChange={e => handleChange('cancion_id', e.target.value || null)}
              disabled={submitting}
            >
              <option value="">— Ninguna —</option>
              {canciones.map(cancion => (
                <option key={cancion.id} value={cancion.id}>
                  {cancion.titulo} — {cancion.artista}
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
                label="Visible en la correspondencia pública"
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
