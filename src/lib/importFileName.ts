export interface ParsedName {
  titulo: string;
  artista: string;
}

export interface ImportRow {
  id: string;
  file: File;
  titulo: string;
  artista: string;
  estado: 'pendiente' | 'subiendo' | 'ok' | 'error';
  error: string | null;
  publicUrl: string | null;
}

const STRIP_PATTERNS: RegExp[] = [
  /\s*_(?:256kbps|320kbps|192kbps)\s*$/i,
  /\s*\(\s*(?:video oficial|visualizador oficial|official video|official lyric video|letra|mtv unplugged)\s*\)/gi,
  /\s*\[\s*(?:video oficial|visualizador oficial|official video|official lyric video|letra|mtv unplugged)\s*\]/gi,
];

export function parseFileName(fileName: string): ParsedName {
  let base = fileName.replace(/\.[^.]+$/, '');
  for (const pattern of STRIP_PATTERNS) base = base.replace(pattern, '');
  base = base.trim();

  const separator = base.match(/^(.+?)\s*[-\u2014]\s*(.+)$/);
  if (separator) {
    return { titulo: separator[2].trim(), artista: separator[1].trim() };
  }
  return { titulo: base.trim(), artista: '' };
}
