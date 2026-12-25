const MAX_BYTES = 5 * 1024 * 1024;
const MAX_WIDTH = 1600;
const MIME_OK = new Set(['image/jpeg', 'image/png', 'image/webp']);

export interface ParsedPoemName {
  titulo: string;
  ordenExtraido: number | null;
}

export interface PreparedPoemImage {
  file: File;
  width: number;
  height: number;
  optimizada: boolean;
}

export function parsePoemFilename(filename: string): ParsedPoemName {
  const base = filename.replace(/\.[^.]+$/, '').trim();
  const numbered = base.match(/^\s*(\d{1,4})(?:\s*[-_.]\s*|\s+)(.*)$/);
  const ordenExtraido = numbered ? Number(numbered[1]) : null;
  const texto = (numbered ? numbered[2] : base)
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const titulo = texto ? texto[0].toLocaleUpperCase('es') + texto.slice(1) : base || 'Poema sin título';
  return { titulo, ordenExtraido: Number.isFinite(ordenExtraido) ? ordenExtraido : null };
}

export function normalizePoemTitle(title: string): string {
  return title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('es');
}

export function poemaStorageKey(title: string, suffix: string, extension: string): string {
  const slug = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
  return `poema-${slug || 'sin-titulo'}-${suffix}.${extension}`;
}

function fileExtension(file: File): string {
  return file.name.split('.').pop()?.toLowerCase() ?? '';
}

function supportedImage(file: File): boolean {
  return MIME_OK.has(file.type) || ['jpg', 'jpeg', 'png', 'webp'].includes(fileExtension(file));
}

function canvasToWebp(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error('No se pudo redimensionar la imagen en este navegador.'));
        return;
      }
      if (blob.type !== 'image/webp') {
        reject(new Error('Este navegador no pudo codificar WebP.'));
        return;
      }
      resolve(blob);
    }, 'image/webp', 0.85);
  });
}

export async function preparePoemImage(file: File): Promise<PreparedPoemImage> {
  if (!supportedImage(file)) throw new Error('Formato no válido: usa JPG, PNG o WebP.');
  if (file.size === 0) throw new Error('El archivo está vacío.');

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('No se pudo leer la imagen.');
  }

  try {
    const width = bitmap.width;
    const height = bitmap.height;
    const optimizada = file.size > MAX_BYTES || width > MAX_WIDTH;
    if (!optimizada) return { file, width, height, optimizada: false };

    const factor = Math.min(1, MAX_WIDTH / width);
    const nuevoAncho = Math.max(1, Math.round(width * factor));
    const nuevoAlto = Math.max(1, Math.round(height * factor));
    const canvas = document.createElement('canvas');
    canvas.width = nuevoAncho;
    canvas.height = nuevoAlto;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('No se pudo preparar el lienzo para redimensionar.');
    context.drawImage(bitmap, 0, 0, nuevoAncho, nuevoAlto);

    const webp = await canvasToWebp(canvas);
    if (webp.size > MAX_BYTES) {
      throw new Error('La imagen WebP sigue superando 5 MB; exporta una versión más ligera.');
    }
    const nombre = file.name.replace(/\.[^.]+$/, '') || 'poema';
    const preparada = new File([webp], `${nombre}.webp`, { type: 'image/webp', lastModified: file.lastModified });
    return { file: preparada, width: nuevoAncho, height: nuevoAlto, optimizada: true };
  } finally {
    bitmap.close();
  }
}
