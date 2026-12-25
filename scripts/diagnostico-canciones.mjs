import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENV_PATH = path.join(ROOT, '.env.local');
const env = Object.fromEntries(
  fs.readFileSync(ENV_PATH, 'utf8')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const equalsAt = line.indexOf('=');
      if (equalsAt < 1) return ['', ''];
      const key = line.slice(0, equalsAt).trim();
      const value = line.slice(equalsAt + 1).trim().replace(/^(['"])(.*)\1$/, '$2');
      return [key, value];
    })
    .filter(([key]) => key)
);

const url = env.VITE_SUPABASE_URL;
const anonKey = env.VITE_SUPABASE_ANON_KEY;
if (!url || !anonKey) {
  console.error('Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env.local');
  process.exit(1);
}

const supabase = createClient(url, anonKey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});

function printError(label, error) {
  console.error(`\n${label}: ERROR`);
  console.error(JSON.stringify({
    message: error?.message ?? null,
    code: error?.code ?? null,
    details: error?.details ?? null,
    hint: error?.hint ?? null,
  }, null, 2));
}

function printSongs(label, songs, error) {
  if (error) {
    printError(label, error);
    return false;
  }
  const rows = songs ?? [];
  const withAudio = rows.filter((song) => Boolean(song.audio_url));
  console.log(`\n${label}: OK; filas=${rows.length}; con audio_url=${withAudio.length}`);
  for (const song of rows) {
    console.log(`${song.orden} | ${song.artista} — ${song.titulo} | audio_url=${song.audio_url ? 'sí' : 'no'}`);
  }
  return true;
}

console.log('1) Consulta exacta de getCanciones(): select(*, carta:cartas(id, titulo)), order(orden ASC), publicado=true');
const { data: exactSongs, error: exactError } = await supabase
  .from('canciones')
  .select('*, carta:cartas(id, titulo)')
  .order('orden', { ascending: true })
  .eq('publicado', true);
const exactOk = printSongs('Consulta exacta', exactSongs, exactError);

console.log('\n2) Consulta de control sin join (para distinguir GRANT de relación ambigua)');
const { data: baseSongs, error: baseError } = await supabase
  .from('canciones')
  .select('*')
  .order('orden', { ascending: true })
  .eq('publicado', true);
printSongs('Consulta sin join', baseSongs, baseError);

let cancionesVerificadas = exactOk ? exactSongs ?? [] : [];
if (!exactOk && !baseError) {
  console.log('\n3) Prueba con la FK explícita fk_canciones_carta');
  const { data: explicitSongs, error: explicitError } = await supabase
    .from('canciones')
    .select('*, carta:cartas!fk_canciones_carta(id, titulo)')
    .order('orden', { ascending: true })
    .eq('publicado', true);
  if (printSongs('Consulta con FK explícita', explicitSongs, explicitError)) {
    cancionesVerificadas = explicitSongs ?? [];
  }
}

if (cancionesVerificadas.length > 0) {
  console.log('\n4) HEAD de los audio_url devueltos (esperado: 200 y audio/mpeg)');
  for (const song of cancionesVerificadas.filter((item) => item.audio_url)) {
    try {
      const response = await fetch(song.audio_url, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '(sin content-type)';
      console.log(`${response.status} | ${contentType} | ${song.artista} — ${song.titulo}`);
    } catch (error) {
      console.log(`ERROR | ${error instanceof Error ? error.message : String(error)} | ${song.artista} — ${song.titulo}`);
    }
  }
}

const totalEsperado = 16;
const audioCompleto = cancionesVerificadas.length === totalEsperado
  && cancionesVerificadas.every((song) => Boolean(song.audio_url));
if (baseError || !audioCompleto) process.exitCode = 1;
