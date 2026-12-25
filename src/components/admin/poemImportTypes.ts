export type PoemaEstado = 'Preparando' | 'Pendiente' | 'Subiendo' | 'Listo' | 'Error' | 'Omitida';

export interface PoemaImportRow {
  id: string;
  originalFile: File;
  uploadFile: File;
  previewUrl: string;
  titulo: string;
  subtitulo: string;
  orden: number;
  estado: PoemaEstado;
  error: string | null;
  permitirDuplicado: boolean;
  storageKey: string | null;
  suffix: string;
  optimizada: boolean;
  preparada: boolean;
  width: number | null;
  height: number | null;
}
