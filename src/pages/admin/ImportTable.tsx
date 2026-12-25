import { Loader2, CheckCircle2, XCircle, X } from 'lucide-react';
import type { ImportRow } from '../../lib/importFileName';

interface ImportTableProps {
  rows: ImportRow[];
  onChange: (id: string, patch: Partial<ImportRow>) => void;
  onRemove: (id: string) => void;
}

export function ImportTable({ rows, onChange, onRemove }: ImportTableProps) {
  const locked = (estado: ImportRow['estado']) => estado === 'subiendo' || estado === 'ok';

  return (
    <div className="admin-importar__table-wrap">
      <table className="admin-table admin-importar__table">
        <thead>
          <tr>
            <th>Archivo</th>
            <th>Título*</th>
            <th>Artista*</th>
            <th>Estado</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className={row.estado === 'error' ? 'admin-importar__row--error' : ''}>
              <td>{row.file.name}</td>
              <td>
                <input
                  value={row.titulo}
                  onChange={(e) => onChange(row.id, { titulo: e.target.value })}
                  disabled={locked(row.estado)}
                  aria-label={`Título de ${row.file.name}`}
                />
              </td>
              <td>
                <input
                  value={row.artista}
                  onChange={(e) => onChange(row.id, { artista: e.target.value })}
                  disabled={locked(row.estado)}
                  aria-label={`Artista de ${row.file.name}`}
                />
              </td>
              <td>
                {row.estado === 'subiendo' && (
                  <>
                    <Loader2 size={16} className="admin-importar__spinner" aria-hidden="true" /> Subiendo…
                  </>
                )}
                {row.estado === 'ok' && (
                  <>
                    <CheckCircle2 size={16} aria-hidden="true" /> Importada
                  </>
                )}
                {row.estado === 'error' && (
                  <>
                    <XCircle size={16} aria-hidden="true" /> {row.error}
                  </>
                )}
                {row.estado === 'pendiente' && <span>Pendiente</span>}
              </td>
              <td>
                <button
                  type="button"
                  className="admin-table__action-btn admin-table__action-btn--danger"
                  onClick={() => onRemove(row.id)}
                  disabled={row.estado === 'subiendo'}
                  aria-label={`Quitar ${row.file.name}`}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
