import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';

const DIR = process.argv[2];
const SUBIR = process.argv.includes('--subir');
if (!DIR) {
  console.error('Uso: node scripts/subir-poemas.mjs "C:\\ruta\\poemas" [--subir]');
  process.exit(1);
}

const env = Object.fromEntries(
  fs.readFileSync('.env.local', 'utf8')
    .split(/\r?\n/)
    .filter(l => l.trim() && !l.trim().startsWith('#'))
    .map(l => {
      const i = l.indexOf('=');
      return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^['"]|['"]$/g, '')];
    })
);

const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY, {
  auth: { persistSession: false }
});

const MIME = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

const slug = s =>
  s.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const archivos = fs.readdirSync(DIR).filter(f => MIME[path.extname(f).toLowerCase()]).sort();
console.log(`${archivos.length} imágenes encontradas\n`);

const { data: existentes } = await supabase.from('cartas').select('titulo');
const yaHay = new Set((existentes ?? []).map(c => c.titulo.toLowerCase()));

let orden = 0;
for (const f of archivos) {
  const ext = path.extname(f).toLowerCase();
  const base = path.basename(f, ext);
  const m = base.match(/^\s*(\d+)[\s._-]+(.*)$/);
  const titulo = (m ? m[2] : base).replace(/[_-]+/g, ' ').trim();
  orden = m ? parseInt(m[1], 10) : orden + 1;
  const key = `${slug(titulo)}-${Math.random().toString(36).slice(2, 7)}${ext}`;
  const size = (fs.statSync(path.join(DIR, f)).size / 1048576).toFixed(2);

  if (yaHay.has(titulo.toLowerCase())) {
    console.log(`OMITIDO (ya existe): ${titulo}`);
    continue;
  }

  console.log(`${SUBIR ? 'SUBIENDO' : 'DRY-RUN'}: ${f} -> "${titulo}" | orden ${orden} | ${size} MB`);
  if (!SUBIR) continue;

  const { error: e1 } = await supabase.storage
    .from('poemas')
    .upload(key, fs.readFileSync(path.join(DIR, f)), { contentType: MIME[ext], upsert: false });

  if (e1) {
    console.log(`  ERROR subida: ${e1.message}`);
    continue;
  }

  const { data: pub } = supabase.storage.from('poemas').getPublicUrl(key);
  const { error: e2 } = await supabase.from('cartas').insert({
    titulo,
    imagen_url: pub.publicUrl,
    contenido: null,
    orden,
    publicado: true
  });

  console.log(e2 ? `  ERROR fila: ${e2.message}` : '  OK');
}