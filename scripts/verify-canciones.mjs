import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';

const envPath = path.resolve(process.cwd(), '.env.local');
const env = Object.fromEntries(
  fs
    .readFileSync(envPath, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const i = line.indexOf('=');
      return [line.slice(0, i), line.slice(i + 1).trim()];
    })
);

const SUPABASE_URL = env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});

const { data: canciones, error } = await supabase
  .from('canciones')
  .select('id,titulo,artista,publicado,audio_url,favorita,orden')
  .order('orden', { ascending: true });

if (error) {
  console.log('ERROR_CONSULTA', error.message);
  process.exit(1);
}

const rows = canciones ?? [];

const total = rows.length;
const publicadas = rows.filter((c) => c.publicado).length;
const conAudio = rows.filter((c) => Boolean(c.audio_url)).length;
const favoritas = rows.filter((c) => c.favorita).length;

console.log('=== RESUMEN ===');
console.log(`TOTAL ${total}`);
console.log(`PUBLICADAS ${publicadas}`);
console.log(`CON_AUDIO ${conAudio}`);
console.log(`FAVORITAS ${favoritas}`);

console.log('\n=== LISTA ===');
for (const c of rows) {
  console.log(
    `${c.publicado ? 'P' : 'N'} | audio=${Boolean(c.audio_url) ? 'si' : 'no'} | ${c.titulo ?? ''} | ${c.artista ?? ''}`
  );
}

console.log('\n=== DUPLICADOS POR TITULO+ARTISTA ===');
const conteo = new Map();
for (const c of rows) {
  const key = `${(c.titulo ?? '').trim().toLowerCase()}::${(c.artista ?? '').trim().toLowerCase()}`;
  if (!conteo.has(key)) conteo.set(key, []);
  conteo.get(key).push(c);
}
let hayDuplicados = false;
for (const [key, grupo] of conteo) {
  if (grupo.length > 1) {
    hayDuplicados = true;
    console.log(`DUPLICADO "${grupo[0].titulo}" / "${grupo[0].artista}" (${grupo.length} filas):`);
    for (const c of grupo) {
      console.log(`  id=${c.id} publicado=${c.publicado} audio=${Boolean(c.audio_url)} favorita=${c.favorita} orden=${c.orden}`);
    }
  }
}
if (!hayDuplicados) console.log('(ninguno)');

console.log('\n=== FILAS RARAS ===');
let hayRaras = false;
for (const c of rows) {
  const titulo = c.titulo ?? '';
  if (titulo.trim() === '' || titulo === '00_00') {
    hayRaras = true;
    console.log(`RARA id=${c.id} titulo="${titulo}" artista="${c.artista}" publicado=${c.publicado} audio=${Boolean(c.audio_url)} favorita=${c.favorita}`);
  }
}
if (!hayRaras) console.log('(ninguna)');

console.log('\n=== HEAD audio_url ===');
const urls = rows.filter((c) => Boolean(c.audio_url)).map((c) => c.audio_url);
let hayFallas = false;
for (const url of urls) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    const ct = res.headers.get('content-type') ?? '';
    const ok = res.status === 200 && ct.includes('audio/mpeg');
    if (!ok) {
      hayFallas = true;
      console.log(`FALLO ${res.status} ${ct} ${url}`);
    } else {
      console.log(`OK ${res.status} ${ct} ${url}`);
    }
  } catch (e) {
    hayFallas = true;
    console.log(`ERROR ${e instanceof Error ? e.message : String(e)} ${url}`);
  }
}
if (!hayFallas) console.log('(todos OK)');
