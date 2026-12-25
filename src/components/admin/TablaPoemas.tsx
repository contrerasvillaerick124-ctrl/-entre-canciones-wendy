import { CheckCircle2, Loader2, X, XCircle } from 'lucide-react';
import type { PoemaImportRow } from './poemImportTypes';

interface TablaPoemasProps {
  rows: PoemaImportRow[];
  disabled?: boolean;
  esDuplicado: (row: PoemaImportRow) => boolean;
  onChange: (id: string, patch: Partial<PoemaImportRow>) => void;
  onRemove?: (id: string) => void;
}

function estadoLabel(row: PoemaImportRow, duplicate: boolean): string {
  if (row.estado === 'Preparando') return 'Preparando…';
  if (row.estado === 'Subiendo') return 'Subiendo…';
  if (row.estado === 'Listo') return 'Listo';
  if (row.estado === 'Omitida') return 'Ya existe · omitida';
  if (row.estado === 'Error') return `Error: ${row.error ?? 'No se pudo importar'}`;
  return duplicate && !row.permitirDuplicado ? 'Ya existe · se omitirá' : 'Pendiente';
}

export function TablaPoemas({ rows, disabled = false, esDuplicado, onChange, onRemove }: TablaPoemasProps) {
  return (
    <div className="admin-table__wrapper admin-poemas-table-wrap">
      <table className="admin-table admin-poemas-table">
        <thead>
          <tr>
            <th>Imagen</th>
            <th>Título</th>
            <th>Subtítulo</th>
            <th>Orden</th>
            <th>Estado</th>
            <th>Duplicado</th>
            {onRemove && <th><span className="admin-poemas-sr-only">Quitar</span></th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const duplicate = esDuplicado(row);
            const locked = disabled || row.estado === 'Subiendo' || row.estado === 'Listo' || row.estado === 'Omitida';
            return (
              <tr key={row.id} className={`admin-poemas-row admin-poemas-row--${row.estado.toLocaleLowerCase()}`}>
                <td>
                  <div className="admin-poemas-thumb-wrap">
                    <img className="admin-poemas-thumb" src={row.previewUrl} alt={`Miniatura de ${row.titulo}`} />
                    {row.optimizada && <span className="admin-poemas-optimized" title="Se optimizó a WebP">WebP</span>}
                  </div>
                  <span className="admin-poemas-filename" title={row.originalFile.name}>{row.originalFile.name}</span>
                </td>
                <td>
                  <input
                    className="admin-input admin-poemas-input"
                    value={row.titulo}
                    onChange={(event) => onChange(row.id, { titulo: event.target.value })}
                    disabled={locked}
                    aria-label={`Título para ${row.originalFile.name}`}
                  />
                </td>
                <td>
                  <input
                    className="admin-input admin-poemas-input"
                    value={row.subtitulo}
                    onChange={(event) => onChange(row.id, { subtitulo: event.target.value })}
                    disabled={locked}
                    aria-label={`Subtítulo para ${row.originalFile.name}`}
                    placeholder="Opcional"
                  />
                </td>
                <td>
                  <input
                    className="admin-input admin-poemas-order"
                    type="number"
                    min={0}
                    value={row.orden}
                    onChange={(event) => onChange(row.id, { orden: Number(event.target.value) || 0 })}
                    disabled={locked}
                    aria-label={`Orden para ${row.titulo}`}
                  />
                </td>
                <td className="admin-poemas-status" role="status">
                  {row.estado === 'Subiendo' && <Loader2 size={16} className="admin-importar__spinner" aria-hidden="true" />}
                  {row.estado === 'Listo' && <CheckCircle2 size={16} aria-hidden="true" />}
                  {row.estado === 'Error' && <XCircle size={16} aria-hidden="true" />}
                  <span>{estadoLabel(row, duplicate)}</span>
                </td>
                <td>
                  {duplicate ? (
                    <label className="admin-poemas-duplicate">
                      <input
                        type="checkbox"
                        checked={row.permitirDuplicado}
                        disabled={locked}
                        onChange={(event) => onChange(row.id, { permitirDuplicado: event.target.checked })}
                      />
                      <span>Crear igual</span>
                    </label>
                  ) : <span className="admin-poemas-muted">—</span>}
                </td>
                {onRemove && (
                  <td className="admin-poemas-remove-cell">
                    <button
                      type="button"
                      className="admin-table__action-btn admin-table__action-btn--danger"
                      onClick={() => onRemove(row.id)}
                      disabled={locked}
                      aria-label={`Quitar ${row.titulo || row.originalFile.name}`}
                      title="Quitar fila"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
