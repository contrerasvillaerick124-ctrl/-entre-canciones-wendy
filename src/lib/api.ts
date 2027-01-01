import { supabase } from './supabase';
import { mapSupabaseError } from './errors';
import type {
  Cancion,
  CancionInsert,
  CancionUpdate,
  Carta,
  CartaInsert,
  CartaUpdate,
  Album,
  AlbumInsert,
  AlbumUpdate,
  Recuerdo,
  RecuerdoInsert,
  RecuerdoUpdate,
  CartaFinal,
  CartaFinalUpdate,
  CancionConCarta,
  CartaConCancion,
} from '../types/database';

type PromiseLike<T> = Promise<T> | { then: (onfulfilled: (value: T) => void) => void };

async function handleRequest<T>(promise: PromiseLike<{ data: T | null; error: unknown }>): Promise<{ data: T | null; error: string | null }> {
  try {
    const { data, error } = await promise;
    if (error) return { data: null, error: mapSupabaseError(error) };
    return { data, error: null };
  } catch (e) {
    return { data: null, error: mapSupabaseError(e) };
  }
}

async function handleArrayRequest<T>(promise: PromiseLike<{ data: T[] | null; error: unknown }>): Promise<{ data: T[]; error: string | null }> {
  try {
    const { data, error } = await promise;
    if (error) return { data: [], error: mapSupabaseError(error) };
    return { data: data ?? [], error: null };
  } catch (e) {
    return { data: [], error: mapSupabaseError(e) };
  }
}

async function handleDeleteRequest(promise: PromiseLike<{ error: unknown }>): Promise<{ error: string | null }> {
  try {
    const { error } = await promise;
    if (error) return { error: mapSupabaseError(error) };
    return { error: null };
  } catch (e) {
    return { error: mapSupabaseError(e) };
  }
}

const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_FILE_SIZE = 5 * 1024 * 1024;

function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return 'Formato de archivo no permitido.';
  }
  if (file.size > MAX_FILE_SIZE) {
    return 'El archivo es demasiado grande (máx. 5 MB).';
  }
  return null;
}

function getFileExtension(file: File): string {
  const name = file.name;
  const lastDot = name.lastIndexOf('.');
  return lastDot >= 0 ? name.slice(lastDot + 1).toLowerCase() : 'jpg';
}

/* ====================== CANCIONES ====================== */

export async function getCanciones(incluirNoPublicados = false): Promise<{ data: CancionConCarta[]; error: string | null }> {
  let query = supabase
    .from('canciones')
    .select('*, carta:cartas!fk_canciones_carta(id, titulo)')
    .order('orden', { ascending: true });

  if (!incluirNoPublicados) {
    query = query.eq('publicado', true);
  }

  return handleArrayRequest<CancionConCarta>(query);
}

export async function getCancionById(id: string): Promise<{ data: CancionConCarta | null; error: string | null }> {
  return handleRequest<CancionConCarta>(
    supabase.from('canciones').select('*, carta:cartas!fk_canciones_carta(*)').eq('id', id).maybeSingle()
  );
}

export async function createCancion(payload: CancionInsert): Promise<{ data: Cancion | null; error: string | null }> {
  return handleRequest<Cancion>(
    supabase.from('canciones').insert(payload).select('*').single()
  );
}

export async function updateCancion(id: string, payload: CancionUpdate): Promise<{ data: Cancion | null; error: string | null }> {
  return handleRequest<Cancion>(
    supabase.from('canciones').update(payload).eq('id', id).select('*').single()
  );
}

export async function deleteCancion(id: string): Promise<{ error: string | null }> {
  return handleDeleteRequest(supabase.from('canciones').delete().eq('id', id));
}

/* ====================== CARTAS ====================== */

export async function getCartas(incluirNoPublicados = false): Promise<{ data: CartaConCancion[]; error: string | null }> {
  let query = supabase
    .from('cartas')
    .select('*, cancion:canciones!fk_cartas_cancion(id, titulo, artista)')
    .order('orden', { ascending: true });

  if (!incluirNoPublicados) {
    query = query.eq('publicado', true);
  }

  return handleArrayRequest<CartaConCancion>(query);
}

export async function getCartaById(id: string): Promise<{ data: CartaConCancion | null; error: string | null }> {
  return handleRequest<CartaConCancion>(
    supabase.from('cartas').select('*, cancion:canciones!fk_cartas_cancion(*)').eq('id', id).maybeSingle()
  );
}

export async function createCarta(payload: CartaInsert): Promise<{ data: Carta | null; error: string | null }> {
  return handleRequest<Carta>(
    supabase.from('cartas').insert(payload).select('*').single()
  );
}

export async function updateCarta(id: string, payload: CartaUpdate): Promise<{ data: Carta | null; error: string | null }> {
  return handleRequest<Carta>(
    supabase.from('cartas').update(payload).eq('id', id).select('*').single()
  );
}

export async function deleteCarta(id: string): Promise<{ error: string | null }> {
  return handleDeleteRequest(supabase.from('cartas').delete().eq('id', id));
}

/* ====================== ÁLBUMES ====================== */

export async function getAlbumes(incluirNoPublicados = false): Promise<{ data: Album[]; error: string | null }> {
  let query = supabase
    .from('albumes')
    .select('*')
    .order('orden', { ascending: true })
    .order('titulo', { ascending: true });

  if (!incluirNoPublicados) {
    query = query.eq('publicado', true);
  }

  return handleArrayRequest<Album>(query);
}

export async function createAlbum(payload: AlbumInsert): Promise<{ data: Album | null; error: string | null }> {
  return handleRequest<Album>(
    supabase.from('albumes').insert(payload).select('*').single()
  );
}

export async function updateAlbum(id: string, payload: AlbumUpdate): Promise<{ data: Album | null; error: string | null }> {
  return handleRequest<Album>(
    supabase.from('albumes').update(payload).eq('id', id).select('*').single()
  );
}

export async function deleteAlbum(id: string): Promise<{ error: string | null }> {
  return handleDeleteRequest(supabase.from('albumes').delete().eq('id', id));
}

/* ====================== RECUERDOS ====================== */

export async function getRecuerdos(incluirNoPublicados = false): Promise<{ data: Recuerdo[]; error: string | null }> {
  let query = supabase
    .from('recuerdos')
    .select('*')
    .order('orden', { ascending: true })
    .order('fecha', { ascending: false, nullsFirst: false });

  if (!incluirNoPublicados) {
    query = query.eq('publicado', true);
  }

  return handleArrayRequest<Recuerdo>(query);
}

export async function createRecuerdo(payload: RecuerdoInsert): Promise<{ data: Recuerdo | null; error: string | null }> {
  return handleRequest<Recuerdo>(
    supabase.from('recuerdos').insert(payload).select('*').single()
  );
}

export async function updateRecuerdo(id: string, payload: RecuerdoUpdate): Promise<{ data: Recuerdo | null; error: string | null }> {
  return handleRequest<Recuerdo>(
    supabase.from('recuerdos').update(payload).eq('id', id).select('*').single()
  );
}

export async function deleteRecuerdo(id: string): Promise<{ error: string | null }> {
  return handleDeleteRequest(supabase.from('recuerdos').delete().eq('id', id));
}

/* ====================== CARTA FINAL ====================== */

export async function getCartaFinal(): Promise<{ data: CartaFinal | null; error: string | null }> {
  return handleRequest<CartaFinal>(
    supabase.from('carta_final').select('*').limit(1).maybeSingle()
  );
}

export async function upsertCartaFinal(payload: CartaFinalUpdate): Promise<{ data: CartaFinal | null; error: string | null }> {
  const { data: existing } = await supabase.from('carta_final').select('id').limit(1).maybeSingle();

  if (existing) {
    return handleRequest<CartaFinal>(
      supabase.from('carta_final').update(payload).eq('id', existing.id).select('*').single()
    );
  }

  return handleRequest<CartaFinal>(
    supabase.from('carta_final').insert({ id: 'carta-final-01', ...payload }).select('*').single()
  );
}

/* ====================== STORAGE ====================== */

export interface UploadResult {
  publicUrl: string | null;
  error: string | null;
}

export async function uploadImage(file: File, bucket: 'covers' | 'memories' | 'poemas'): Promise<UploadResult> {
  const validationError = validateImageFile(file);
  if (validationError) return { publicUrl: null, error: validationError };

  const ext = getFileExtension(file);
  const path = `${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (uploadError) return { publicUrl: null, error: mapSupabaseError(uploadError) };

  const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(path);
  return { publicUrl: urlData.publicUrl, error: null };
}

const ALLOWED_AUDIO_MIME_TYPES = ['audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/wav', 'audio/wave'];
const MAX_AUDIO_SIZE = 20 * 1024 * 1024;

function validateAudioFile(file: File): string | null {
  const allowedExt = ['mp3', 'm4a', 'wav'];
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  const mimeOk = ALLOWED_AUDIO_MIME_TYPES.includes(file.type);
  const extOk = allowedExt.includes(ext);
  if (!mimeOk && !extOk) {
    return 'Formato de audio no permitido. Usa MP3, M4A o WAV.';
  }
  if (file.size > MAX_AUDIO_SIZE) {
    return 'El archivo de audio es demasiado grande (máx. 20 MB).';
  }
  return null;
}

export async function uploadAudio(file: File): Promise<UploadResult> {
  const validationError = validateAudioFile(file);
  if (validationError) return { publicUrl: null, error: validationError };

  const ext = getFileExtension(file);
  const path = `${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage.from('audio').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });

  if (uploadError) return { publicUrl: null, error: mapSupabaseError(uploadError) };

  const { data: urlData } = supabase.storage.from('audio').getPublicUrl(path);
  return { publicUrl: urlData.publicUrl, error: null };
}