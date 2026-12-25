import { useCallback, useState } from 'react';
import { X, Upload, Loader2 } from 'lucide-react';
import { useUpload } from '../../hooks/useUpload';

interface ImageUploaderProps {
  bucket: 'covers' | 'memories' | 'poemas';
  value: string | null;
  onChange: (url: string | null) => void;
  label?: string;
  hint?: string;
  error?: string;
}

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024;

export function ImageUploader({ bucket, value, onChange, label = 'Imagen', hint, error }: ImageUploaderProps) {
  const { upload, uploading } = useUpload();
  const [localError, setLocalError] = useState<string | null>(null);
  const [preview] = useState<string | null>(value ? URL.createObjectURL(new Blob()) : null);
  const fileInputRef = useCallback((el: HTMLInputElement | null) => {
    if (el) el.id = `upload-${bucket}-${crypto.randomUUID().slice(0, 8)}`;
  }, [bucket]);

  const handleFileSelect = async (file: File) => {
    setLocalError(null);
    if (!ALLOWED_TYPES.includes(file.type)) {
      setLocalError('Formato no permitido. Usa JPG, PNG o WebP.');
      return;
    }
    if (file.size > MAX_SIZE) {
      setLocalError('Archivo demasiado grande (máx. 5 MB).');
      return;
    }

    const { url, error } = await upload(file, bucket);
    if (error) {
      setLocalError(error);
    } else if (url) {
      onChange(url);
    }
  };

  const handleRemove = () => {
    onChange(null);
    setLocalError(null);
  };

  const displayUrl = value || preview;

  return (
    <div className={`admin-image-uploader ${error || localError ? 'admin-image-uploader--error' : ''}`}>
      {label && <label className="admin-image-uploader__label">{label}</label>}

      <div className="admin-image-uploader__dropzone" onClick={() => document.getElementById(fileInputRef.toString()?.split('-')[1] || '')?.click()}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="admin-image-uploader__input"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileSelect(file);
          }}
          disabled={uploading}
          aria-describedby={error || localError ? `${fileInputRef.toString()}-error` : undefined}
        />

        {displayUrl ? (
          <div className="admin-image-uploader__preview">
            <img src={displayUrl} alt={`Previsualización de ${label}`} className="admin-image-uploader__img" />
            <button
              type="button"
              className="admin-image-uploader__remove"
              onClick={(e) => { e.stopPropagation(); handleRemove(); }}
              aria-label={`Quitar ${label}`}
              disabled={uploading}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="admin-image-uploader__empty">
            <Upload className="admin-image-uploader__icon" size={32} aria-hidden="true" />
            <p className="admin-image-uploader__text">
              {uploading ? 'Subiendo…' : 'Haz clic o arrastra para subir'}
            </p>
            {hint && !uploading && <p className="admin-image-uploader__hint">{hint}</p>}
          </div>
        )}

        {uploading && (
          <div className="admin-image-uploader__progress" role="status" aria-live="polite">
            <Loader2 className="admin-image-uploader__spinner" size={20} aria-hidden="true" />
            <span>Subiendo…</span>
          </div>
        )}
      </div>

      {(error || localError) && (
        <p className="admin-image-uploader__error" role="alert" id={`${fileInputRef.toString()}-error`}>
          {error || localError}
        </p>
      )}
    </div>
  );
}