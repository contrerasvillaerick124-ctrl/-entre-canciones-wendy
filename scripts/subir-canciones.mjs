import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CSV_PATH = path.join(ROOT_DIR, 'scripts', 'canciones.csv');
const AUDIO_DIR = 'C:\\Users\\jack\\Downloads\\wendy';
const BUCKET = 'audio';
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const args = process.argv.slice(2);

function usage() {
  console.error('Uso: node scripts/subir-canciones.mjs --dry-run | --subir');
  process.exit(1);
}

if (args.length !== 1 || !['--dry-run', '--subir'].includes(args[0])) usage();

const dryRun = args[0] === '--dry-run';

function parseCsvLine(line) {
  const fields = [];
  let field = '';
  let quoted = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"' && quoted && line[i + 1] === '"') {
      field += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === ',' && !quoted) {
      fields.push(field);
      field = '';
    } else {
      field += char;
    }
  }
  fields.push(field);
  return fields;
}

function normalizeMatch(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

function makeStorageKey(artist, title) {
  const slug = `${artist}-${title}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
  return `${slug}.mp3`;
}

function parseFilename(filename) {
  const withoutExtension = filename
    .replace(/\.mp3$/i, '')
    .replace(/_\d+kbps$/i, '')
    .replace(/\([^)]*\)|\[[^\]]*\]/g, '')
    .trim();
  const match = withoutExtension.match(/^(.+?)\s*[-–—]\s*(.+)$/);
  if (!match) return null;
  return { artist: match[1].trim(), title: match[2].trim() };
}

function readSongsCsv() {
  const contents = fs.readFileSync(CSV_PATH, 'utf8').replace(/^\uFEFF/, '');
  const [headerLine, ...lines] = contents.split(/\r?\n/).filter((line) => line.trim());
  if (!headerLine) throw new Error(`CSV vacío: ${CSV_PATH}`);

  const headers = parseCsvLine(headerLine).map((value) => value.trim());
  const indexes = Object.fromEntries(headers.map((name, index) => [name, index]));
  for (const required of ['titulo', 'artista', 'orden']) {
    if (indexes[required] === undefined) throw new Error(`Falta la columna "${required}" en canciones.csv`);
  }

  return lines.map((line, index) => {
    const fields = parseCsvLine(line);
    const song = {
      titulo: (fields[indexes.titulo] ?? '').trim(),
      artista: (fields[indexes.artista] ?? '').trim(),
      orden: Number.parseInt(fields[indexes.orden] ?? '', 10),
    };
    if (!song.titulo || !song.artista || !Number.isInteger(song.orden)) {
      throw new Error(`Fila CSV inválida en la línea ${index + 2}`);
    }
    return song;
  });
}

function loadEnvLocal() {
  const envPath = path.join(ROOT_DIR, '.env.local');
  const raw = fs.readFileSync(envPath, 'utf8');
  const env = {};
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const equalsAt = trimmed.indexOf('=');
    if (equalsAt < 1) continue;
    const name = trimmed.slice(0, equalsAt).trim();
    let value = trimmed.slice(equalsAt + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    env[name] = value;
  }
  return env;
}

function formatSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function printTable(headers, rows) {
  console.log(`| ${headers.join(' | ')} |`);
  console.log(`| ${headers.map(() => '---').join(' | ')} |`);
  for (const row of rows) console.log(`| ${row.map((value) => String(value ?? '').replaceAll('|', '\\|')).join(' | ')} |`);
}

async function main() {
  if (!fs.existsSync(AUDIO_DIR)) throw new Error(`No existe la carpeta de audios: ${AUDIO_DIR}`);
  if (!fs.existsSync(CSV_PATH)) throw new Error(`No existe el CSV: ${CSV_PATH}`);

  const csvSongs = readSongsCsv();
  const songsByKey = new Map();
  for (const song of csvSongs) {
    const key = `${normalizeMatch(song.artista)}|${normalizeMatch(song.titulo)}`;
    if (songsByKey.has(key)) throw new Error(`Canción duplicada en CSV: ${song.artista} - ${song.titulo}`);
    songsByKey.set(key, song);
  }

  const files = fs.readdirSync(AUDIO_DIR, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.mp3'))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, 'es'));

  const plans = files.map((filename) => {
    const fullPath = path.join(AUDIO_DIR, filename);
    const size = fs.statSync(fullPath).size;
    const parsed = parseFilename(filename);
    const song = parsed
      ? songsByKey.get(`${normalizeMatch(parsed.artist)}|${normalizeMatch(parsed.title)}`)
      : undefined;
    return {
      filename,
      fullPath,
      size,
      parsed,
      song,
      storageKey: song ? makeStorageKey(song.artista, song.titulo) : '',
      status: !song ? 'sin emparejar' : size > MAX_FILE_BYTES ? 'omitido: supera 20 MB' : 'listo',
    };
  });

  const keyOwners = new Map();
  for (const plan of plans.filter((item) => item.song && item.size <= MAX_FILE_BYTES)) {
    const owner = keyOwners.get(plan.storageKey);
    if (owner) {
      plan.status = 'falló: clave duplicada';
      owner.status = 'falló: clave duplicada';
    } else {
      keyOwners.set(plan.storageKey, plan);
    }
  }

  if (dryRun) {
    console.log('MODO PRUEBA: no se subirá ni modificará nada en Supabase.');
    printTable(
      ['archivo', 'titulo / artista', 'clave', 'tamaño', 'resultado'],
      plans.map((plan) => [
        plan.filename,
        plan.song ? `${plan.song.titulo} / ${plan.song.artista}` : 'sin emparejar',
        plan.storageKey || '—',
        formatSize(plan.size),
        plan.status,
      ])
    );
    console.log(`\nMP3 encontrados: ${plans.length}; emparejados listos: ${plans.filter((p) => p.status === 'listo').length}; sin emparejar: ${plans.filter((p) => p.status === 'sin emparejar').length}; sobre 20 MB: ${plans.filter((p) => p.status === 'omitido: supera 20 MB').length}.`);
    return;
  }

  const env = loadEnvLocal();
  const supabaseUrl = env.VITE_SUPABASE_URL;
  const anonKey = env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) {
    throw new Error('Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env.local');
  }

  const supabase = createClient(supabaseUrl, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  const results = [];

  for (const plan of plans) {
    if (plan.status !== 'listo') {
      results.push({ ...plan, publicUrl: '', error: plan.status });
      continue;
    }

    let publicUrl = '';
    try {
      const file = fs.readFileSync(plan.fullPath);
      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(plan.storageKey, file, { contentType: 'audio/mpeg', upsert: true });
      if (uploadError) throw new Error(`Storage: ${uploadError.message}`);

      publicUrl = supabase.storage.from(BUCKET).getPublicUrl(plan.storageKey).data.publicUrl;

      const { data: existing, error: selectError } = await supabase
        .from('canciones')
        .select('id')
        .eq('titulo', plan.song.titulo)
        .eq('artista', plan.song.artista)
        .maybeSingle();
      if (selectError) throw new Error(`SELECT previo: ${selectError.message}`);

      let songId;
      if (existing) {
        const { data, error } = await supabase
          .from('canciones')
          .update({ audio_url: publicUrl })
          .eq('id', existing.id)
          .select('id')
          .single();
        if (error) throw new Error(`UPDATE: ${error.message}`);
        songId = data.id;
      } else {
        const { data, error } = await supabase
          .from('canciones')
          .insert({
            titulo: plan.song.titulo,
            artista: plan.song.artista,
            audio_url: publicUrl,
            orden: plan.song.orden,
            publicado: true,
            favorita: false,
          })
          .select('id')
          .single();
        if (error) throw new Error(`INSERT: ${error.message}`);
        songId = data.id;
      }

      const { data: verified, error: verifyError } = await supabase
        .from('canciones')
        .select('id, titulo, artista, audio_url, orden, publicado, favorita')
        .eq('id', songId)
        .single();
      if (verifyError) throw new Error(`SELECT de verificación: ${verifyError.message}`);
      if (verified.audio_url !== publicUrl) throw new Error('SELECT de verificación: audio_url no coincide');

      results.push({ ...plan, status: 'subido OK', publicUrl, error: '' });
    } catch (error) {
      results.push({
        ...plan,
        status: 'falló',
        publicUrl,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  console.log('\nRESULTADO DE CARGA');
  printTable(
    ['archivo', 'estado', 'URL pública', 'error'],
    results.map((result) => [result.filename, result.status, result.publicUrl || '—', result.error || '—'])
  );
  console.log(`\nSubidos y verificados: ${results.filter((result) => result.status === 'subido OK').length}/${results.length}.`);
}

main().catch((error) => {
  console.error(`Error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});