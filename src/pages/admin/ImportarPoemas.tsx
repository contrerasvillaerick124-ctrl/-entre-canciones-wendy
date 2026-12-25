import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Loader2, RefreshCw, Upload } from 'lucide-react';
import { useCartas } from '../../hooks/useCartas';
import { useToast } from '../../components/admin/Toast';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { PoemasDropZone } from '../../components/admin/PoemasDropZone';
import { TablaPoemas } from '../../components/admin/TablaPoemas';
import { supabase } from '../../lib/supabase';
import { normalizePoemTitle, parsePoemFilename, poemaStorageKey, preparePoemImage } from '../../components/admin/poemImage';
import type { PoemaImportRow } from '../../components/admin/poemImportTypes';
import '../../styles/anim/admin-poemas.css';

interface Resumen {
  subidas: number;
  omitidas: number;
  fallidas: number;
}

function makeSuffix(): string {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 7).toLowerCase();
}

export function ImportarPoemas() {
  const { data: cartas, loading: cargandoCartas, refetch, create } = useCartas({ incluirNoPublicados: true });
  const { showToast } = useToast();
  const [rows, setRows] = useState<PoemaImportRow[]>([]);
  const [publicar, setPublicar] = useState(true);
  const [preparando, setPreparando] = useState(false);
  const [ocupado, setOcupado] = useState(false);
  const [progreso, setProgreso] = useState({ hechos: 0, total: 0 });
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const previewsRef = useRef(new Set<string>());

  useEffect(() => () => {
    for (const url of previewsRef.current) URL.revokeObjectURL(url);
    previewsRef.current.clear();
  }, []);

  const actualizar = useCallback((id: string, patch: Partial<PoemaImportRow>) => {
    setRows((actuales) => actuales.map((row) => row.id === id ? { ...row, ...patch } : row));
  }, []);

  const agregarArchivos = useCallback(async (files: File[]) => {
    if (files.length === 0 || ocupado) return;
    const baseOrden = (cartas ?? []).reduce((max, carta) => Math.max(max, carta.orden), 0) + rows.length + 1;
    const nuevas = files.map((originalFile, index): PoemaImportRow => {
      const parsed = parsePoemFilename(originalFile.name);
      const previewUrl = URL.createObjectURL(originalFile);
      previewsRef.current.add(previewUrl);
      return {
        id: crypto.randomUUID(),
        originalFile,
        uploadFile: originalFile,
        previewUrl,
        titulo: parsed.titulo,
        subtitulo: '',
        orden: parsed.ordenExtraido ?? baseOrden + index,
        estado: 'Preparando',
        error: null,
        permitirDuplicado: false,
        storageKey: null,
        suffix: makeSuffix(),
        optimizada: false,
        preparada: false,
        width: null,
        height: null,
      };
    });
    setRows((actuales) => [...actuales, ...nuevas]);
    setResumen(null);
    setPreparando(true);
    await Promise.all(nuevas.map(async (row) => {
      try {
        const imagen = await preparePoemImage(row.originalFile);
        actualizar(row.id, {
          uploadFile: imagen.file,
          width: imagen.width,
          height: imagen.height,
          optimizada: imagen.optimizada,
          preparada: true,
          estado: 'Pendiente',
          error: null,
        });
      } catch (error) {
        actualizar(row.id, {
          estado: 'Error',
          error: error instanceof Error ? error.message : 'No se pudo preparar la imagen.',
        });
      }
    }));
    setPreparando(false);
  }, [actualizar, cartas, ocupado, rows.length]);

  const duplicadosEnLote = useMemo(() => {
    const existentes = new Set((cartas ?? []).map((carta) => normalizePoemTitle(carta.titulo)));
    const vistos = new Set<string>();
    const duplicados = new Set<string>();
    for (const row of rows) {
      const titulo = normalizePoemTitle(row.titulo);
      if (!titulo) continue;
      if (existentes.has(titulo) || vistos.has(titulo)) duplicados.add(row.id);
      vistos.add(titulo);
    }
    return duplicados;
  }, [cartas, rows]);

  const esDuplicado = (row: PoemaImportRow) => duplicadosEnLote.has(row.id);

  const quitarFila = (id: string) => {
    const row = rows.find((item) => item.id === id);
    if (row) {
      URL.revokeObjectURL(row.previewUrl);
      previewsRef.current.delete(row.previewUrl);
    }
    setRows((actuales) => actuales.filter((item) => item.id !== id));
  };

  const prepararFallidos = async (): Promise<PoemaImportRow[]> => {
    const fallidos = rows.filter((row) => row.estado === 'Error' && !row.preparada);
    const yaPreparados = rows
      .filter((row) => row.estado === 'Error' && row.preparada)
      .map((row) => ({ ...row, estado: 'Pendiente' as const, error: null }));
    yaPreparados.forEach((row) => actualizar(row.id, { estado: 'Pendiente', error: null }));
    if (fallidos.length === 0) return yaPreparados;
    setPreparando(true);
    const preparados = await Promise.all(fallidos.map(async (row) => {
      try {
        const imagen = await preparePoemImage(row.originalFile);
        const preparada = { ...row, uploadFile: imagen.file, width: imagen.width, height: imagen.height, optimizada: imagen.optimizada, preparada: true, estado: 'Pendiente' as const, error: null };
        actualizar(row.id, preparada);
        return preparada;
      } catch (error) {
        const conError = { ...row, error: error instanceof Error ? error.message : 'No se pudo preparar la imagen.' };
        actualizar(row.id, { error: conError.error });
        return conError;
      }
    }));
    setPreparando(false);
    return [...yaPreparados, ...preparados.filter((row) => row.preparada)];
  };

  const procesarFilas = async (filas: PoemaImportRow[]) => {
    if (ocupado || filas.length === 0) return;
    setOcupado(true);
    setResumen(null);
    setProgreso({ hechos: 0, total: filas.length });
    let subidas = 0;
    let omitidas = 0;
    let fallidas = 0;
    const titulosYaVistos = new Set((cartas ?? []).map((carta) => normalizePoemTitle(carta.titulo)));

    for (let index = 0; index < filas.length; index += 1) {
      const row = filas[index];
      const normalizado = normalizePoemTitle(row.titulo);
      if ((titulosYaVistos.has(normalizado) || esDuplicado(row)) && !row.permitirDuplicado) {
        actualizar(row.id, { estado: 'Omitida', error: null });
        omitidas += 1;
        setProgreso({ hechos: index + 1, total: filas.length });
        continue;
      }

      actualizar(row.id, { estado: 'Subiendo', error: null });
      try {
        const extension = row.uploadFile.type === 'image/webp' ? 'webp' : row.uploadFile.name.split('.').pop()?.toLowerCase() || 'jpg';
        const storageKey = row.storageKey ?? poemaStorageKey(row.titulo, row.suffix, extension);
        actualizar(row.id, { storageKey });
        const { error: uploadError } = await supabase.storage
          .from('poemas')
          .upload(storageKey, row.uploadFile, { contentType: row.uploadFile.type, cacheControl: '3600', upsert: true });
        if (uploadError) throw new Error(`Storage: ${uploadError.message}`);
        const imageUrl = supabase.storage.from('poemas').getPublicUrl(storageKey).data.publicUrl;
        const { error: createError } = await create({
          titulo: row.titulo.trim(),
          subtitulo: row.subtitulo.trim() || null,
          imagen_url: imageUrl,
          contenido: null,
          cancion_id: null,
          orden: row.orden,
          publicado: publicar,
        });
        if (createError) throw new Error(`Carta: ${createError}`);
        titulosYaVistos.add(normalizado);
        actualizar(row.id, { estado: 'Listo', error: null });
        subidas += 1;
      } catch (error) {
        const mensaje = error instanceof Error ? error.message : 'Error desconocido al importar.';
        actualizar(row.id, { estado: 'Error', error: mensaje });
        fallidas += 1;
      }
      setProgreso({ hechos: index + 1, total: filas.length });
    }

    setResumen({ subidas, omitidas, fallidas });
    setOcupado(false);
    await refetch();
    if (subidas > 0) showToast(`Poemas importados: ${subidas}`, 'success');
  };

  const importarPendientes = () => {
    const pendientes = rows.filter((row) => row.estado === 'Pendiente' && row.titulo.trim());
    void procesarFilas(pendientes);
  };

  const reintentarFallidos = async () => {
    const listos = await prepararFallidos();
    if (listos.length === 0) showToast('No hay imágenes listas para reintentar.', 'error');
    else void procesarFilas(listos);
  };

  const limpiar = () => {
    for (const url of previewsRef.current) URL.revokeObjectURL(url);
    previewsRef.current.clear();
    setRows([]);
    setResumen(null);
  };

  const importables = rows.filter((row) => row.estado === 'Pendiente' && row.titulo.trim()).length;
  const fallidos = rows.some((row) => row.estado === 'Error');

  return (
    <div className="admin-poemas-import">
      <AdminPageHeader title="Importar poemas" subtitle="Carga imágenes de poemas en lote. Los archivos se optimizan localmente antes de subirlos." />
      <PoemasDropZone onFiles={agregarArchivos} disabled={ocupado || preparando} preparando={preparando} />

      <label className="admin-poemas-publish">
        <input type="checkbox" checked={publicar} onChange={(event) => setPublicar(event.target.checked)} disabled={ocupado} />
        <span>Publicar al importar</span>
      </label>

      {rows.length > 0 && (
        <TablaPoemas rows={rows} disabled={ocupado || preparando} esDuplicado={esDuplicado} onChange={actualizar} onRemove={quitarFila} />
      )}

      {ocupado && (
        <div className="admin-poemas-progress" role="status" aria-live="polite">
          <div className="admin-poemas-progress__label"><Loader2 size={17} className="admin-importar__spinner" aria-hidden="true" /> Importando {progreso.hechos}/{progreso.total}</div>
          <progress value={progreso.hechos} max={progreso.total} aria-label="Progreso de importación" />
        </div>
      )}

      {rows.length > 0 && (
        <div className="admin-poemas-actions">
          <button type="button" className="admin-btn admin-btn--primary" onClick={importarPendientes} disabled={ocupado || preparando || cargandoCartas || importables === 0}>
            <Upload size={17} aria-hidden="true" /> Importar {importables} poemas
          </button>
          {fallidos && (
            <button type="button" className="admin-btn admin-btn--secondary" onClick={reintentarFallidos} disabled={ocupado || preparando}>
              <RefreshCw size={16} aria-hidden="true" /> Reintentar fallidos
            </button>
          )}
          <button type="button" className="admin-btn admin-btn--secondary" onClick={limpiar} disabled={ocupado || preparando}>Limpiar</button>
        </div>
      )}

      {resumen && (
        <div className="admin-alert admin-alert--success admin-poemas-summary" role="status">
          <p>Listos: {resumen.subidas} · Omitidos por duplicado: {resumen.omitidas} · Fallidos: {resumen.fallidas}</p>
          <Link to="/cartas" className="admin-btn admin-btn--secondary">Ver Mis cartas <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      )}
    </div>
  );
}
