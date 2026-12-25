import { useCallback, useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { uploadAudio, createCancion } from '../../lib/api';
import { parseFileName } from '../../lib/importFileName';
import type { ImportRow } from '../../lib/importFileName';
import { useCanciones } from '../../hooks/useCanciones';
import { ImportTable } from './ImportTable';

const ACCEPT = '.mp3,.m4a,.wav,audio/mpeg,audio/mp4,audio/x-m4a,audio/wav';

export function Importar() {
  const { data: canciones, refetch } = useCanciones({ incluirNoPublicados: true });
  const [rows, setRows] = useState<ImportRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const [total, setTotal] = useState(0);
  const [resumen, setResumen] = useState<{ ok: number; error: number } | null>(null);

  const addFiles = useCallback((files: FileList | File[]) => {
    const nuevas: ImportRow[] = Array.from(files).map((file) => {
      const { titulo, artista } = parseFileName(file.name);
      return {
        id: crypto.randomUUID(),
        file,
        titulo,
        artista,
        estado: 'pendiente',
        error: null,
        publicUrl: null,
      };
    });
    setRows((prev) => [...prev, ...nuevas]);
    setResumen(null);
  }, []);

  const updateRow = useCallback((id: string, patch: Partial<ImportRow>) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, ...patch } : row)));
  }, []);

  const removeRow = useCallback((id: string) => {
    setRows((prev) => prev.filter((row) => row.id !== id));
  }, []);

  const baseOrden = (canciones ?? []).reduce((max, c) => Math.max(max, c.orden), 0) + 1;

  const importar = async () => {
    const validas = rows.filter(
      (row) => row.estado !== 'ok' && row.titulo.trim() && row.artista.trim(),
    );
    if (validas.length === 0) return;

    setBusy(true);
    setResumen(null);
    setTotal(validas.length);
    setProgreso(0);

    let ok = 0;
    let error = 0;

    for (let i = 0; i < validas.length; i++) {
      const row = validas[i];
      updateRow(row.id, { estado: 'subiendo', error: null });
      try {
        const { publicUrl, error: uploadError } = await uploadAudio(row.file);
        if (uploadError || !publicUrl) throw new Error(uploadError ?? 'No se pudo subir el audio.');
        const { error: createError } = await createCancion({
          titulo: row.titulo.trim(),
          artista: row.artista.trim(),
          audio_url: publicUrl,
          favorita: false,
          publicado: false,
          orden: baseOrden + i,
          portada_url: null,
          carta_id: null,
          enlace_spotify: null,
          enlace_youtube: null,
          dedicatoria: '',
        });
        if (createError) throw new Error(createError);
        updateRow(row.id, { estado: 'ok', publicUrl });
        ok++;
      } catch (err) {
        updateRow(row.id, {
          estado: 'error',
          error: err instanceof Error ? err.message : 'Error desconocido',
        });
        error++;
      }
      setProgreso(i + 1);
    }

    setResumen({ ok, error });
    setBusy(false);
    await refetch();
  };

  const completas = rows.filter(
    (row) => row.estado !== 'ok' && row.titulo.trim() && row.artista.trim(),
  );

  return (
    <div className="admin-importar">
      <header className="admin-page-header">
        <h1 className="admin-page-title">Importar canciones</h1>
        <p className="admin-page-subtitle">
          Arrastra varios MP3/M4A/WAV. Se suben al bucket audio y se crean con publicado=false.
        </p>
      </header>

      <div
        className="admin-importar__dropzone"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          addFiles(e.dataTransfer.files);
        }}
        onClick={() => document.getElementById('import-file')?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') document.getElementById('import-file')?.click();
        }}
      >
        <input
          id="import-file"
          type="file"
          accept={ACCEPT}
          multiple
          hidden
          onChange={(e) => addFiles(e.target.files ?? [])}
        />
        <Upload size={32} aria-hidden="true" />
        <p>Arrastra archivos aquí o haz clic para seleccionar</p>
        <p className="admin-importar__hint">MP3, M4A o WAV · máx. 20 MB cada uno</p>
      </div>

      {busy && (
        <div className="admin-importar__progress" role="status" aria-live="polite">
          <Loader2 size={16} className="admin-importar__spinner" aria-hidden="true" />
          <span>Subiendo e importando… {progreso}/{total}</span>
        </div>
      )}

      {rows.length > 0 && (
        <>
          <ImportTable rows={rows} onChange={updateRow} onRemove={removeRow} />
          <div className="admin-importar__actions">
            <button
              type="button"
              className="admin-btn admin-btn--primary"
              onClick={importar}
              disabled={busy || completas.length === 0}
            >
              {busy ? 'Importando…' : `Subir e importar ${completas.length}`}
            </button>
            <button
              type="button"
              className="admin-btn admin-btn--secondary"
              onClick={() => setRows([])}
              disabled={busy}
            >
              Limpiar
            </button>
          </div>
        </>
      )}

      {resumen && (
        <div className={`admin-alert ${resumen.error === 0 ? 'admin-alert--success' : 'admin-alert--error'}`} role="status">
          Importadas: {resumen.ok}. Con errores: {resumen.error}.
        </div>
      )}
    </div>
  );
}
