/* Utilidades para la carga múltiple de fotos de un álbum. */

export interface FotoPendiente {
  id: string;
  archivo: File;
  nombre: string;
  caption: string;
  fecha: string;
  estado: 'pendiente' | 'procesando' | 'subido' | 'error';
  error: string | null;
  recuerdoId: string | null;
}

export const TIPOS_PERMITIDOS = ['image/jpeg', 'image/png', 'image/webp'];
const LIMITE_BYTES = 5 * 1024 * 1024;
const ANCHO_MAXIMO = 1800;

/** Extrae fecha ("2024-05-12") y nota del nombre "2024-05-12 Nota.jpg", si coincide. */
export function parsearNombreArchivo(nombre: string): { caption: string; fecha: string } {
  const coincide = /^(\d{4}-\d{2}-\d{2})[ _-]+(.+)\.(jpe?g|png|webp)$/i.exec(nombre.trim());
  if (!coincide) return { caption: '', fecha: '' };
  const [, fecha, texto] = coincide;
  const parsed = new Date(`${fecha}T00:00:00`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== fecha) {
    return { caption: '', fecha: '' };
  }
  return { fecha, caption: texto.replace(/[_-]+/g, ' ').trim() };
}

function cargarImagen(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('No se pudo leer la imagen.'));
    };
    img.src = url;
  });
}

/** Redimensiona en cliente si supera 5 MB o 1800 px de ancho; WebP 0.85. */
export async function prepararImagen(file: File): Promise<File> {
  let img: HTMLImageElement;
  try {
    img = await cargarImagen(file);
  } catch {
    return file; /* El posterior upload informará del error. */
  }
  if (file.size <= LIMITE_BYTES && img.naturalWidth <= ANCHO_MAXIMO) return file;

  const escala = Math.min(1, ANCHO_MAXIMO / Math.max(1, img.naturalWidth));
  const ancho = Math.max(1, Math.round(img.naturalWidth * escala));
  const alto = Math.max(1, Math.round(img.naturalHeight * escala));
  const canvas = document.createElement('canvas');
  canvas.width = ancho;
  canvas.height = alto;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo procesar la imagen.');
  ctx.drawImage(img, 0, 0, ancho, alto);

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/webp', 0.85)
  );
  if (!blob) throw new Error('No se pudo convertir la imagen.');
  const base = file.name.replace(/\.[^.]+$/, '');
  return new File([blob], `${base}.webp`, { type: 'image/webp' });
}
