import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, DragEvent } from 'react';
import { Upload, Loader2, RotateCcw, Check, AlertCircle } from 'lucide-react';
import { useAlbumes } from '../../hooks/useAlbumes';
import { useToast } from '../../components/admin/Toast';
import { AdminPageHeader } from '../../components/admin/AdminPageHeader';
import { Input, Select } from '../../components/admin/FormField';
import { createRecuerdo, getRecuerdos, updateRecuerdo, updateAlbum, uploadImage } from '../../lib/api';
import {
  parsearNombreArchivo,
  prepararImagen,
  TIPOS_PERMITIDOS,
  type FotoPendiente,
} from '../../components/admin/photoBatch';
import '../../styles/anim/admin-albumes.css';

function estadoTexto(estado: FotoPendiente['estado']): string {
  if (estado === 'procesando') return 'Subiendo…';
  if (estado === 'subido') return 'Subida';
  if (estado === 'error') return 'Error';
  return 'Pendiente';
}

function Miniatura({ archivo }: { archivo: File }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    const objectUrl = URL.createObjectURL(archivo);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [archivo]);
  if (!url) return <div className="admin-subir-album__mini" aria-hidden="true" />;
  return <img src={url} alt="" className="admin-subir-album__mini" />;
}

export function SubirAlbum() {
  const { data: albumes, refetch: recargarAlbumes, create: crearAlbum } = useAlbumes({ incluirNoPublicados: true });
  const { showToast } = useToast();
  const inputRef = useRef<HTMLInputElement>(null);

  const [modo, setModo] = useState<'elegir' | 'crear'>('elegir');
  const [albumElegido, setAlbumElegido] = useState('');
  const [nuevoTitulo, setNuevoTitulo] = useState('');
  const [nuevoSubtitulo, setNuevoSubtitulo] = useState('');
  const [filas, setFilas] = useState<FotoPendiente[]>([]);
  const [arrastrando, setArrastrando] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const [albumIdActivo, setAlbumIdActivo] = useState<string | null>(null);

  const actualizarFila = (id: string, cambios: Partial<FotoPendiente>) => {
    setFilas(prev => prev.map(f => (f.id === id ? { ...f, ...cambios } : f)));
  };

  const agregarArchivos = (archivos: File[]) => {
    const validos = archivos.filter(f => TIPOS_PERMITIDOS.includes(f.type));
    if (validos.length < archivos.length) {
      showToast('Algunos archivos no son JPG, PNG ni WebP y se omitieron.', 'error');
    }
    const nuevas: FotoPendiente[] = validos.map(archivo => {
      const { caption, fecha } = parsearNombreArchivo(archivo.name);
      return {
        id: crypto.randomUUID(),
        archivo,
        nombre: archivo.name,
        caption,
        fecha,
        estado: 'pendiente',
        error: null,
        recuerdoId: null,
      };
    });
    setFilas(prev => [...prev, ...nuevas]);
    setProgreso(0);
  };

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) agregarArchivos(Array.from(e.target.files));
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setArrastrando(false);
    if (e.dataTransfer.files.length) agregarArchivos(Array.from(e.dataTransfer.files));
  };

  const publicar = async (albumId: string) => {
    const { data: recuerdosDelAlbum } = await getRecuerdos(true);
    const ids = recuerdosDelAlbum.filter(r => r.album_id === albumId && !r.publicado).map(r => r.id);
    let publicados = 0;
    for (const id of ids) {
      const { error } = await updateRecuerdo(id, { publicado: true });
      if (!error) publicados++;
    }
    if (publicados > 0) {
      await updateAlbum(albumId, { publicado: true });
      await recargarAlbumes();
    }
    return publicados;
  };

  const procesar = async (pendientes: FotoPendiente[], albumId: string) => {
    if (pendientes.length === 0) {
      showToast('No hay fotos pendientes por subir.', 'success');
      return;
    }
    setProcesando(true);
    const total = pendientes.length;
    let completadas = 0;
    let conError = 0;

    for (const fila of pendientes) {
      actualizarFila(fila.id, { estado: 'procesando', error: null });
      try {
        const imagen = await prepararImagen(fila.archivo);
        const { publicUrl, error: uploadError } = await uploadImage(imagen, 'memories');
        if (uploadError || !publicUrl) throw new Error(uploadError || 'Error al subir la imagen.');
        const { data: recuerdo, error: insertError } = await createRecuerdo({
          imagen_url: publicUrl,
          caption: fila.caption.trim() || null,
          fecha: fila.fecha || null,
          album_id: albumId,
          orden: filas.findIndex(f => f.id === fila.id),
          publicado: false,
        });
        if (insertError || !recuerdo) throw new Error(insertError || 'Error al guardar el recuerdo.');
        actualizarFila(fila.id, { estado: 'subido', recuerdoId: recuerdo.id });
      } catch (err) {
        actualizarFila(fila.id, {
          estado: 'error',
          error: err instanceof Error ? err.message : 'Error inesperado',
        });
        conError++;
      }
      completadas++;
      setProgreso(Math.round((completadas / total) * 100));
    }

    const publicados = await publicar(albumId);
    setProcesando(false);
    if (publicados > 0) showToast(`${publicados} ${publicados === 1 ? 'foto publicada' : 'fotos publicadas'}.`, 'success');
    if (conError > 0) showToast(`${conError} fotos no se pudieron subir. Puedes reintentarlas.`, 'error');
  };

  const iniciarCarga = async () => {
    if (procesando) return;
    if (filas.length === 0) {
      showToast('Arrastra o selecciona al menos una foto.', 'error');
      return;
    }
    let albumId = albumIdActivo;
    if (!albumId) {
      if (modo === 'crear') {
        const titulo = nuevoTitulo.trim();
        if (!titulo) {
          showToast('Escribe el título del nuevo álbum.', 'error');
          return;
        }
        const { data: album, error } = await crearAlbum({
          titulo,
          subtitulo: nuevoSubtitulo.trim() || null,
          portada_url: null,
          orden: albumes.length,
          publicado: false,
        });
        if (error || !album) {
          showToast(error || 'No se pudo crear el álbum.', 'error');
          return;
        }
        albumId = album.id;
      } else {
        if (!albumElegido) {
          showToast('Elige un álbum.', 'error');
          return;
        }
        albumId = albumElegido;
      }
      setAlbumIdActivo(albumId);
    }
    await procesar(filas.filter(f => f.estado !== 'subido'), albumId);
  };

  const reintentarFallidos = async () => {
    if (!albumIdActivo || procesando) return;
    await procesar(filas.filter(f => f.estado === 'error'), albumIdActivo);
  };

  const fallidos = filas.filter(f => f.estado === 'error').length;
  const subidos = filas.filter(f => f.estado === 'subido').length;

  return (
    <div className="admin-subir-album">
      <AdminPageHeader
        title="Subir álbum"
        subtitle="Crea o elige un álbum y sube varias fotos a la vez."
      />

      <div className="admin-subir-album__bloque">
        <h2>1. Álbum</h2>
        <div className="admin-subir-album__modos">
          <label>
            <input type="radio" name="modo-album" checked={modo === 'elegir'} onChange={() => setModo('elegir')} disabled={procesando} />
            Elegir existente
          </label>
          <label>
            <input type="radio" name="modo-album" checked={modo === 'crear'} onChange={() => setModo('crear')} disabled={procesando} />
            Crear nuevo
          </label>
        </div>
        {modo === 'elegir' ? (
          <Select value={albumElegido} onChange={e => setAlbumElegido(e.target.value)} disabled={procesando}>
            <option value="">Selecciona un álbum…</option>
            {albumes.map(album => (
              <option key={album.id} value={album.id}>{album.titulo}</option>
            ))}
          </Select>
        ) : (
          <div className="admin-subir-album__campos">
            <Input value={nuevoTitulo} onChange={e => setNuevoTitulo(e.target.value)} placeholder="Título del álbum" disabled={procesando} />
            <Input value={nuevoSubtitulo} onChange={e => setNuevoSubtitulo(e.target.value)} placeholder="Subtítulo (opcional)" disabled={procesando} />
          </div>
        )}
      </div>

      <div className="admin-subir-album__bloque">
        <h2>2. Fotos</h2>
        <div
          className={`admin-subir-album__dropzone ${arrastrando ? 'admin-subir-album__dropzone--activo' : ''}`}
          onDragOver={e => { e.preventDefault(); setArrastrando(true); }}
          onDragLeave={() => setArrastrando(false)}
          onDrop={handleDrop}
          onClick={() => !procesando && inputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click(); }}
        >
          <Upload size={28} aria-hidden="true" />
          <p>Arrastra varias fotos aquí o haz clic para seleccionarlas</p>
          <span>JPG, PNG o WebP · se redimensionan automáticamente si superan 5 MB o 1800 px</span>
          <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={handleInput} />
        </div>
        <p className="admin-subir-album__pista">
          Nombre tipo <code>2024-05-12 Nota.jpg</code> rellena fecha y nota automáticamente (opcional).
        </p>
      </div>

      {filas.length > 0 && (
        <div className="admin-subir-album__bloque">
          <h2>3. Revisar y subir ({filas.length})</h2>
          <div className="admin-subir-album__progreso" role="progressbar" aria-valuenow={progreso} aria-valuemin={0} aria-valuemax={100}>
            <div style={{ width: `${progreso}%` }} />
          </div>
          <ul className="admin-subir-album__lista">
            {filas.map(fila => (
              <li key={fila.id} className={`admin-subir-album__fila admin-subir-album__fila--${fila.estado}`}>
                <Miniatura archivo={fila.archivo} />
                <div className="admin-subir-album__detalles">
                  <strong>{fila.nombre}</strong>
                  <div className="admin-subir-album__entradas">
                    <Input
                      value={fila.caption}
                      onChange={e => actualizarFila(fila.id, { caption: e.target.value })}
                      placeholder="Nota (opcional)"
                      disabled={procesando || fila.estado === 'subido'}
                    />
                    <Input
                      type="date"
                      value={fila.fecha}
                      onChange={e => actualizarFila(fila.id, { fecha: e.target.value })}
                      disabled={procesando || fila.estado === 'subido'}
                    />
                  </div>
                  {fila.error && <span className="admin-subir-album__error">{fila.error}</span>}
                </div>
                <span className="admin-subir-album__estado">
                  {fila.estado === 'subido' ? <Check size={17} aria-hidden="true" /> : fila.estado === 'error' ? <AlertCircle size={17} aria-hidden="true" /> : null}
                  {estadoTexto(fila.estado)}
                </span>
              </li>
            ))}
          </ul>
          <div className="admin-subir-album__acciones">
            <button type="button" className="admin-btn admin-btn--primary" onClick={iniciarCarga} disabled={procesando}>
              {procesando ? <Loader2 size={16} aria-hidden="true" className="admin-btn__spinner" /> : null}
              {procesando ? 'Subiendo…' : albumIdActivo ? 'Subir restantes y publicar' : 'Subir y publicar'}
            </button>
            {fallidos > 0 && !procesando && (
              <button type="button" className="admin-btn admin-btn--secondary" onClick={reintentarFallidos}>
                <RotateCcw size={16} aria-hidden="true" />
                Reintentar fallidos ({fallidos})
              </button>
            )}
            {subidos > 0 && <span className="admin-subir-album__resumen">{subidos} de {filas.length} subidas</span>}
          </div>
        </div>
      )}
    </div>
  );
}
