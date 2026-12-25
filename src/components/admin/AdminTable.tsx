import type { ReactNode } from 'react';

interface Column<T> {
  key: string;
  header: string;
  render: (item: T, index: number) => ReactNode;
  className?: string;
}

interface AdminTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  emptyIcon?: ReactNode;
  rowKey: (item: T) => string;
  onRowClick?: (item: T) => void;
}

export function AdminTable<T>({
  columns,
  data,
  loading = false,
  emptyMessage = 'No hay elementos.',
  emptyIcon,
  rowKey,
  onRowClick,
}: AdminTableProps<T>) {
  if (loading) {
    return (
      <div className="admin-table__wrapper">
        <div className="admin-table__skeleton">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="admin-table__skeleton-row">
              {columns.map((col) => (
                <div key={col.key} className="admin-table__skeleton-cell" />
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="admin-table__empty">
        {emptyIcon && <div className="admin-table__empty-icon" aria-hidden="true">{emptyIcon}</div>}
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="admin-table__wrapper">
      <table className="admin-table" role="grid">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} scope="col" className={col.className}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={rowKey(item)}
              className={onRowClick ? 'admin-table__row--clickable' : ''}
              onClick={() => onRowClick?.(item)}
            >
              {columns.map((col) => (
                <td key={col.key} className={col.className}>
                  {col.render(item, index)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}