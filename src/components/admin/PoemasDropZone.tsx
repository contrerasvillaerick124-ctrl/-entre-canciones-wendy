import { useRef, useState } from 'react';
import { ImagePlus } from 'lucide-react';

interface PoemasDropZoneProps {
  onFiles: (files: File[]) => void;
  disabled?: boolean;
  preparando?: boolean;
}

export function PoemasDropZone({ onFiles, disabled = false, preparando = false }: PoemasDropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [arrastrando, setArrastrando] = useState(false);

  const abrirSelector = () => {
    if (!disabled) inputRef.current?.click();
  };

  const enviarArchivos = (files: FileList | File[]) => {
    if (disabled) return;
    const lista = Array.from(files);
    if (lista.length > 0) onFiles(lista);
  };

  return (
    <div
      className={`admin-poemas-dropzone${arrastrando ? ' admin-poemas-dropzone--dragging' : ''}${disabled ? ' admin-poemas-dropzone--disabled' : ''}`}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="Seleccionar o soltar varias imágenes de poemas"
      aria-disabled={disabled}
      onClick={abrirSelector}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          abrirSelector();
        }
      }}
      onDragEnter={(event) => { event.preventDefault(); if (!disabled) setArrastrando(true); }}
      onDragOver={(event) => event.preventDefault()}
      onDragLeave={(event) => {
        if (event.currentTarget === event.target) setArrastrando(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setArrastrando(false);
        enviarArchivos(event.dataTransfer.files);
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        multiple
        hidden
        disabled={disabled}
        onChange={(event) => {
          enviarArchivos(event.currentTarget.files ?? []);
          event.currentTarget.value = '';
        }}
      />
      <span className="admin-poemas-dropzone__icon"><ImagePlus size={28} aria-hidden="true" /></span>
      <strong>{preparando ? 'Preparando imágenes…' : 'Arrastra aquí varios poemas'}</strong>
      <span>o toca para seleccionar · JPG, PNG o WebP</span>
      <small>Si superan 5 MB o 1600 px de ancho, se optimizan en este dispositivo.</small>
    </div>
  );
}
