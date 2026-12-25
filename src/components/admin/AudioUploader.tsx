import { useState } from 'react';
import { X, Upload, Loader2 } from 'lucide-react';
import { useUpload } from '../../hooks/useUpload';

interface AudioUploaderProps {
  value: string | null;
  onChange: (url: string | null) => void;
  label?: string;
  hint?: string;
  error?: string;
}

const ACCEPT = 'audio/mpeg,audio/mp4,audio/x-m4a,audio/wav,audio/wave,.mp3,.m4a,.wav';
const MAX_SIZE = 20 * 1024 * 1024;

export function AudioUploader({ value, onChange, label = 'Audio', hint, error }: AudioUploaderProps) {
  const { upload, uploading } = useUpload();
  const [localError, setLocalError] = useState<string | null>(null);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const inputId = `upload-audio-${crypto.randomUUID().slice(0, 8)}`;

  const handleFileSelect = async (file: File) => {
    setLocalError(null);
    if (file.size > MAX_SIZE) {
      setLocalError('Archivo demasiado grande (máx. 20 MB).');
      return;
    }
    setSelectedName(file.name);
    const { url, error: uploadError } = await upload(file, 'audio');
    if (uploadError) {
      setLocalError(uploadError);
      setSelectedName(null);
    } else if (url) {
      onChange(url);
    }
  };

  const handleRemove = () => {
    onChange(null);
    setSelectedName(null);
    setLocalError(null);
  };

  const displayName = selectedName ?? (value ? 'Audio configurado' : null);

  return (
    <div className={`admin-audio-uploader ${error || localError ? 'admin-audio-uploader--error' : ''}`}>
      {label && <label className="admin-audio-uploader__label">{label}</label>}

      <div
        className="admin-audio-uploader__dropzone"
        onClick={() => document.getElementById(inputId)?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') document.getElementById(inputId)?.click(); }}
      >
        <input
          id={inputId}
          type="file"
          accept={ACCEPT}
          className="admin-audio-uploader__input"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFileSelect(file);
          }}
          disabled={uploading}
        />

        {uploading ? (
          <div className="admin-audio-uploader__progress" role="status" aria-live="polite">
            <Loader2 className="admin-audio-uploader__spinner" size={20} aria-hidden="true" />
            <span>Subiendo {selectedName ?? '…'}…</span>
          </div>
        ) : value ? (
          <div className="admin-audio-uploader__preview">
            <audio controls preload="none" src={value} className="admin-audio-uploader__player" />
            <button
              type="button"
              className="admin-audio-uploader__remove"
              onClick={(e) => { e.stopPropagation(); handleRemove(); }}
              aria-label="Quitar audio"
              disabled={uploading}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <div className="admin-audio-uploader__empty">
            <Upload className="admin-audio-uploader__icon" size={32} aria-hidden="true" />
            <p className="admin-audio-uploader__text">
              {displayName ? displayName : 'Haz clic o arrastra para subir audio'}
            </p>
            {hint && !value && <p className="admin-audio-uploader__hint">{hint}</p>}
          </div>
        )}
      </div>

      {(error || localError) && (
        <p className="admin-audio-uploader__error" role="alert">
          {error || localError}
        </p>
      )}
    </div>
  );
}
