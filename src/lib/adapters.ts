import type { Album, CancionConCarta, CartaConCancion, Recuerdo, CartaFinal } from '../types/database';
import type { CancionActiva } from '../hooks/useAudioPlayer';

export interface CancionPublica extends CancionActiva {
  enlace_spotify: string | null;
  enlace_youtube: string | null;
  dedicatoria: string | null;
  carta_id: string | null;
  orden: number;
  carta_titulo: string | null;
  audio_url: string | null;
  favorita: boolean;
  publicado: boolean;
}

export interface CartaPublica {
  id: string;
  titulo: string;
  descripcion: string | undefined;
  imagenUrl?: string | null;
  imagen: string | undefined;
  contenido: string;
  fecha: string | undefined;
  songId: string | undefined;
  cancion_titulo: string | null;
  cancion_artista: string | null;
  publicada: boolean;
  orden: number;
}

export interface RecuerdoPublico {
  id: string;
  titulo: string;
  descripcion: string | undefined;
  fecha: string | null;
  imagen: string;
  alternativa: string | undefined;
  anotacion: string | undefined;
  albumId: string | null;
  publicado: boolean;
  orden: number;
}

export interface AlbumPublico {
  id: string;
  titulo: string;
  subtitulo: string | null;
  portadaUrl: string | null;
  fotos: RecuerdoPublico[];
}

export interface CartaFinalPublica {
  id: string;
  titulo: string;
  subtitulo: string | null;
  fecha: string | null;
  contenido: string;
  despedida: string | null;
  firma: string | null;
  publicada: boolean;
}

export function toCancionActiva(c: CancionPublica): CancionActiva {
  return {
    id: c.id,
    titulo: c.titulo,
    artista: c.artista,
    portada: c.portada ?? undefined,
    url: c.audio_url ?? '',
    proveedor: 'nativo',
  };
}

export function toCancionPublica(c: CancionConCarta): CancionPublica {
  return {
    id: c.id,
    titulo: c.titulo,
    artista: c.artista,
    portada: c.portada_url ?? undefined,
    url: '',
    proveedor: 'nativo',
    enlace_spotify: c.enlace_spotify,
    enlace_youtube: c.enlace_youtube,
    dedicatoria: c.dedicatoria,
    carta_id: c.carta_id,
    orden: c.orden,
    carta_titulo: c.carta?.titulo ?? null,
    audio_url: c.audio_url,
    favorita: c.favorita,
    publicado: Boolean(c.publicado),
  };
}

export function toCartaPublica(c: CartaConCancion): CartaPublica {
  return {
    id: c.id,
    titulo: c.titulo,
    descripcion: c.subtitulo ?? undefined,
    fecha: undefined,
    imagen: undefined,
    imagenUrl: c.imagen_url ?? null,
    contenido: c.contenido ?? '',
    songId: c.cancion_id ?? undefined,
    cancion_titulo: c.cancion?.titulo ?? null,
    cancion_artista: c.cancion?.artista ?? null,
    publicada: c.publicado,
    orden: c.orden,
  };
}

export function toRecuerdoPublico(r: Recuerdo): RecuerdoPublico {
  return {
    id: r.id,
    titulo: r.caption ?? '',
    descripcion: r.caption ?? undefined,
    fecha: r.fecha,
    imagen: r.imagen_url,
    alternativa: r.caption ?? undefined,
    anotacion: undefined,
    albumId: r.album_id ?? null,
    publicado: r.publicado,
    orden: r.orden,
  };
}

export function toAlbumPublico(album: Album, fotos: RecuerdoPublico[]): AlbumPublico {
  return {
    id: album.id,
    titulo: album.titulo,
    subtitulo: album.subtitulo,
    portadaUrl: album.portada_url ?? fotos[0]?.imagen ?? null,
    fotos,
  };
}

export function toCartaFinalPublica(cf: CartaFinal): CartaFinalPublica {
  return {
    id: cf.id,
    titulo: cf.titulo,
    subtitulo: null,
    fecha: null,
    contenido: cf.contenido,
    despedida: null,
    firma: null,
    publicada: cf.publicado,
  };
}
