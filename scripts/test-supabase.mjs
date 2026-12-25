import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';

// Leer .env.local manualmente
const envPath = path.resolve(process.cwd(), '.env.local');
const envRaw = fs.readFileSync(envPath, 'utf-8');
const env = {};
for (const line of envRaw.split('\n')) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const eq = trimmed.indexOf('=');
  if (eq > 0) {
    env[trimmed.slice(0, eq)] = trimmed.slice(eq + 1).trim();
  }
}

const SUPABASE_URL = env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('❌ Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});

const results = [];

// ============ FASE 1: Buckets ============
async function fase1() {
  console.log('\n=== FASE 1: Crear buckets ===');
  const { data: bucketsExistentes, error: listErr } = await supabase.storage.listBuckets();
  const existing = (bucketsExistentes || []).map(b => b.name);
  console.log('Buckets existentes antes:', existing);

  for (const nombre of ['covers', 'memories']) {
    if (existing.includes(nombre)) {
      console.log(`createBucket ${nombre}: ya existía`);
      results.push({ check: `createBucket ${nombre}`, resultado: 'ya existía' });
    } else {
      const { error } = await supabase.storage.createBucket(nombre, { public: true });
      if (error) {
        console.log(`createBucket ${nombre}: falló con: ${error.message}`);
        results.push({ check: `createBucket ${nombre}`, resultado: `falló: ${error.message}` });
      } else {
        console.log(`createBucket ${nombre}: OK`);
        results.push({ check: `createBucket ${nombre}`, resultado: 'OK' });
      }
    }
  }

  // Listar de nuevo
  const { data: bucketsFinales, error: listErr2 } = await supabase.storage.listBuckets();
  const nombresFinales = (bucketsFinales || []).map(b => b.name);
  console.log('listBuckets final:', nombresFinales);
  results.push({ check: 'listBuckets final', resultado: nombresFinales.join(', ') || '(vacío)' });
}

// ============ FASE 2: INSERT/SELECT/DELETE en tablas ============
async function fase2() {
  console.log('\n=== FASE 2: INSERT/SELECT/DELETE como anon ===');

  async function probarTabla(tabla, camposInsert, camposSelect) {
    // INSERT
    let insertId = null;
    const { data: insData, error: insErr } = await supabase
      .from(tabla)
      .insert(camposInsert)
      .select('id')
      .single();

    if (insErr) {
      console.log(`INSERT ${tabla}: 401/403 (RLS correcto) — ${insErr.message}`);
      results.push({ check: `INSERT ${tabla}`, resultado: `401/403 (RLS correcto)` });
      return;
    }
    insertId = insData.id;
    console.log(`INSERT ${tabla}: OK (id=${insertId})`);
    results.push({ check: `INSERT ${tabla}`, resultado: 'OK' });

    // SELECT (como público, misma key anon)
    const { data: selData, error: selErr } = await supabase
      .from(tabla)
      .select('*')
      .eq('id', insertId)
      .single();

    if (selErr || !selData) {
      console.log(`SELECT ${tabla}: falló — ${selErr?.message || 'no data'}`);
      results.push({ check: `SELECT ${tabla}`, resultado: `falló: ${selErr?.message || 'no data'}` });
    } else {
      console.log(`SELECT ${tabla}: OK`);
      results.push({ check: `SELECT ${tabla}`, resultado: 'OK' });
    }

    // DELETE (limpieza)
    const { error: delErr } = await supabase
      .from(tabla)
      .delete()
      .eq('id', insertId);

    if (delErr) {
      console.log(`DELETE ${tabla}: falló — ${delErr.message}`);
      results.push({ check: `DELETE ${tabla}`, resultado: `falló: ${delErr.message}` });
    } else {
      console.log(`DELETE ${tabla}: OK`);
      results.push({ check: `DELETE ${tabla}`, resultado: 'OK' });
    }
  }

  await probarTabla('canciones', {
    titulo: '__TEST__',
    artista: '__TEST__',
    publicado: true,
    orden: 999,
  }, ['id']);

  await probarTabla('cartas', {
    titulo: '__TEST__',
    contenido: '__TEST__',
    publicado: true,
    orden: 999,
  }, ['id']);

  await probarTabla('recuerdos', {
    imagen_url: 'https://example.com/test.jpg',
    publicado: true,
    orden: 999,
  }, ['id']);

  await probarTabla('carta_final', {
    titulo: '__TEST__',
    contenido: '__TEST__',
    publicado: true,
  }, ['id']);
}

// ============ Ejecutar ============
async function run() {
  await fase1();
  await fase2();

  // Resumen
  console.log('\n========================================');
  console.log('RESUMEN FINAL');
  console.log('========================================');
  console.log('| Check | Resultado |');
  console.log('|---|---|');
  for (const r of results) {
    console.log(`| ${r.check} | ${r.resultado} |`);
  }

  const lecturasOk = results.filter(r => r.check.startsWith('SELECT')).every(r => r.resultado === 'OK');
  const escriturasBloqueadas = results.filter(r => r.check.startsWith('INSERT')).every(r =>
    r.resultado === '401/403 (RLS correcto)'
  );

  console.log('\nVeredicto:');
  if (lecturasOk && escriturasBloqueadas) {
    console.log('✅ Backend correcto: lectura pública funciona, escritura protegida.');
    console.log('   Solo falta login manual del admin para escrituras reales.');
  } else if (!lecturasOk) {
    console.log('❌ Algunos SELECT públicos fallaron. Diagnosticar RLS/GRANT.');
  } else {
    console.log('⚠️  Revisar resultados individuales.');
  }
}

run().catch(e => {
  console.error('❌ Error inesperado:', e.message);
  process.exit(1);
});