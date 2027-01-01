/* ==========================================================================
   ENTRE CANCIONES, WENDY - Tipos de base de datos (Supabase)
   Ajustados al schema SQL 01-11 ejecutado en Supabase.
   Nombres de campo en snake_case exactamente como en las columnas SQL.
   ========================================================================== */

export type ProveedorAudio = 'nativo' | 'spotify' | 'youtube';

/* ----- CANCIONES ----- */
export interface Cancion {
  id: string;
  titulo: string;
  artista: string;
  portada_url: string | null;
  audio_url: string | null;
  favorita: boolean;
  enlace_spotify: string | null;
  enlace_youtube: string | null;
  dedicatoria: string | null;
  carta_id: string | null;
  orden: number;
  publicado: boolean;
  created_at: string;
  updated_at: string;
}

/* ----- CARTAS ----- */
export interface Carta {
  id: string;
  titulo: string;
  subtitulo: string | null;
  imagen_url: string | null;
  contenido: string | null;
  cancion_id: string | null;
  orden: number;
  publicado: boolean;
  created_at: string;
  updated_at: string;
}

/* ----- ÁLBUMES ----- */
export interface Album {
  id: string;
  titulo: string;
  subtitulo: string | null;
  portada_url: string | null;
  orden: number;
  publicado: boolean;
  created_at: string;
  updated_at: string;
}

/* ----- RECUERDOS ----- */
export interface Recuerdo {
  id: string;
  imagen_url: string;
  caption: string | null;
  fecha: string | null;
  album_id: string | null;
  orden: number;
  publicado: boolean;
  created_at: string;
  updated_at: string;
}

/* ----- CARTA FINAL (singleton) ----- */
export interface CartaFinal {
  id: string;
  titulo: string;
  contenido: string;
  publicado: boolean;
  updated_at: string;
}

/* ----- PERFIL ADMIN ----- */
export interface AdminProfile {
  user_id: string;
  email: string;
  nombre: string | null;
  created_at: string;
}

/* ----- TIPOS DERIVADOS (con relaciones) ----- */
export interface CancionConCarta extends Cancion {
  carta: { id: string; titulo: string } | null;
}

export interface CartaConCancion extends Carta {
  cancion: { id: string; titulo: string; artista: string } | null;
}

/* ----- PAYLOADS PARA MUTACIONES (sin campos generados por DB) ----- */
export type CancionInsert = Omit<Cancion, 'id' | 'created_at' | 'updated_at'>;
export type CancionUpdate = Partial<CancionInsert>;

export type CartaInsert = Omit<Carta, 'id' | 'created_at' | 'updated_at'>;
export type CartaUpdate = Partial<CartaInsert>;

export type AlbumInsert = Omit<Album, 'id' | 'created_at' | 'updated_at'>;
export type AlbumUpdate = Partial<AlbumInsert>;

export type RecuerdoInsert = Omit<Recuerdo, 'id' | 'created_at' | 'updated_at'>;
export type RecuerdoUpdate = Partial<RecuerdoInsert>;

export type CartaFinalUpdate = Omit<CartaFinal, 'id' | 'updated_at'>;

/* ----- TIPO DATABASE PARA createClient<Database> ----- */
/* Estructura compatible con @supabase/supabase-js tipos generados */
export interface Database {
  public: {
    Tables: {
      canciones: {
        Row: Cancion;
        Insert: CancionInsert;
        Update: CancionUpdate;
      };
      cartas: {
        Row: Carta;
        Insert: CartaInsert;
        Update: CartaUpdate;
      };
      albumes: {
        Row: Album;
        Insert: AlbumInsert;
        Update: AlbumUpdate;
      };
      recuerdos: {
        Row: Recuerdo;
        Insert: RecuerdoInsert;
        Update: RecuerdoUpdate;
      };
      carta_final: {
        Row: CartaFinal;
        Insert: Omit<CartaFinal, 'id' | 'updated_at'>;
        Update: CartaFinalUpdate;
      };
      perfiles_admin: {
        Row: AdminProfile;
        Insert: Omit<AdminProfile, 'created_at'>;
        Update: Partial<Omit<AdminProfile, 'created_at'>>;
      };
    };
    Views: {
      canciones_con_carta: {
        Row: Cancion & { carta_id: string | null; carta_titulo: string | null; carta_publicada: boolean | null };
      };
    };
    Functions: {
      es_admin: {
        Args: Record<never, never>;
        Returns: boolean;
      };
    };
    Enums: {
      proveedor_audio: ProveedorAudio;
    };
  };
}

/* ----- RESPUESTAS TIPIFICADAS ----- */
export interface ApiResponse<T> {
  data: T | null;
  error: Error | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  count: number;
  error: Error | null;
}