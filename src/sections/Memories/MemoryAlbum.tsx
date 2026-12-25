/* ==========================================================================
   ENTRE CANCIONES, WENDY - Seccion 05: Nuestros Recuerdos

   Album fotografico con estilo Polaroid sobre mesa de papel marfil.
   Agrupado por mes y ano, con visor ampliado y reverso ("dar la vuelta").
   Demo solo en desarrollo con ?demo=1.
   ========================================================================== */

import { useState, useMemo } from 'react';
import { Calendar } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

import { useRecuerdos } from '../../hooks/useRecuerdos';
import { toRecuerdoPublico, type RecuerdoPublico } from '../../lib/adapters';
import { MemoryCard } from '../../components/Memories/MemoryCard';
import { MemoryViewer } from '../../components/Memories/MemoryViewer';
import { PublicState } from '../../components/public/PublicState';
import '../../styles/anim/memories.css';

const DEMO_RECUERDOS: RecuerdoPublico[] = [
  {
    id: 'demo-recuerdo-01',
    titulo: 'Tarde en el parque',
    descripcion: 'Demo',
    fecha: '2024-03-10',
    imagen: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="250"><rect width="200" height="250" fill="#e8dcc5"/><text x="50%" y="50%" font-size="14" fill="#8a8496" text-anchor="middle">Foto de ejemplo</text></svg>',
    alternativa: 'Foto de ejemplo',
    anotacion: 'Una primavera cualquiera.',
    publicado: true,
    orden: 1,
  },
  {
    id: 'demo-recuerdo-02',
    titulo: 'Cafe de la esquina',
    descripcion: 'Demo',
    fecha: '2024-05-22',
    imagen: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="250"><rect width="200" height="250" fill="#e9dff0"/><text x="50%" y="50%" font-size="14" fill="#8a8496" text-anchor="middle">Foto de ejemplo</text></svg>',
    alternativa: 'Foto de ejemplo',
    anotacion: 'Aroma y charla.',
    publicado: true,
    orden: 2,
  },
  {
    id: 'demo-recuerdo-03',
    titulo: 'Lluvia en la ventana',
    descripcion: 'Demo',
    fecha: '2024-07-03',
    imagen: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="250"><rect width="200" height="250" fill="#f4d7db"/><text x="50%" y="50%" font-size="14" fill="#8a8496" text-anchor="middle">Foto de ejemplo</text></svg>',
    alternativa: 'Foto de ejemplo',
    anotacion: 'Gotitas y silencio.',
    publicado: true,
    orden: 3,
  },
  {
    id: 'demo-recuerdo-04',
    titulo: 'Sin fecha',
    descripcion: 'Demo',
    imagen: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="250"><rect width="200" height="250" fill="#d8c9b5"/><text x="50%" y="50%" font-size="14" fill="#8a8496" text-anchor="middle">Foto de ejemplo</text></svg>',
    alternativa: 'Foto de ejemplo',
    anotacion: 'Un momento sin etiqueta.',
    publicado: true,
    orden: 4,
    fecha: null,
  },
  {
    id: 'demo-recuerdo-05',
    titulo: 'Paseo nocturno',
    descripcion: 'Demo',
    fecha: '2024-11-18',
    imagen: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="250"><rect width="200" height="250" fill="#c5a9c8"/><text x="50%" y="50%" font-size="14" fill="#fff" text-anchor="middle">Foto de ejemplo</text></svg>',
    alternativa: 'Foto de ejemplo',
    anotacion: 'Faroles y pasos.',
    publicado: true,
    orden: 5,
  },
  {
    id: 'demo-recuerdo-06',
    titulo: 'Atardecer',
    descripcion: 'Demo',
    fecha: '2024-12-01',
    imagen: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="250"><rect width="200" height="250" fill="#f7f3ee"/><text x="50%" y="50%" font-size="14" fill="#8a8496" text-anchor="middle">Foto de ejemplo</text></svg>',
    alternativa: 'Foto de ejemplo',
    anotacion: 'Luz dorada.',
    publicado: true,
    orden: 6,
  },
];

function etiquetaMes(fecha: string | null): string | null {
  if (!fecha) return null;
  return new Date(fecha).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
}

export function MemoryAlbum() {
  const [searchParams] = useSearchParams();
  const { data: recuerdos, loading, error, refetch } = useRecuerdos();
  const demo = import.meta.env.DEV && searchParams.get('demo') === '1';
  const lista: RecuerdoPublico[] = demo ? DEMO_RECUERDOS : (recuerdos ?? []).map(toRecuerdoPublico);
  const [abierto, setAbierto] = useState<RecuerdoPublico | null>(null);

  const abrir = (r: RecuerdoPublico) => setAbierto(r);
  const cerrar = () => setAbierto(null);

  const indiceActual = abierto ? lista.findIndex((r) => r.id === abierto.id) : -1;
  const tieneAnterior = indiceActual > 0;
  const tieneSiguiente = indiceActual >= 0 && indiceActual < lista.length - 1;

  const irAnterior = () => {
    if (indiceActual > 0) setAbierto(lista[indiceActual - 1]);
  };
  const irSiguiente = () => {
    if (indiceActual < lista.length - 1) setAbierto(lista[indiceActual + 1]);
  };

  /* Agrupacion por mes y ano. Sin fecha va al final, grupo "Sin fecha". */
  const grupos = useMemo(() => {
    const mapa = new Map<string, { etiqueta: string; fecha: string | null; items: RecuerdoPublico[] }>();
    for (const r of lista) {
      const f = r.fecha;
      const key = f ? f.slice(0, 7) : null;
      if (!mapa.has(key ?? 'sin-fecha')) {
        mapa.set(key ?? 'sin-fecha', { etiqueta: etiquetaMes(f) ?? 'Sin fecha', fecha: f, items: [] });
      }
      mapa.get(key ?? 'sin-fecha')!.items.push(r);
    }
    return Array.from(mapa.entries()).sort((a, b) => {
      const fa = a[1].fecha;
      const fb = b[1].fecha;
      if (!fa && !fb) return 0;
      if (!fa) return 1; /* sin fecha al final */
      if (!fb) return -1;
      return fa.localeCompare(fb);
    });
  }, [lista]);

  const recuerdosConFecha = lista.filter((r) => r.fecha).sort((a, b) => (a.fecha ?? '').localeCompare(b.fecha ?? ''));

  return (
    <section className="memory-album" aria-label="Album de recuerdos">
      <div className="contenedor">
        <header className="album-header">
          <h1 className="album-titulo">Nuestros recuerdos</h1>
          <p className="album-subtitulo">Pequeños momentos que merecen quedarse.</p>
        </header>

        {recuerdosConFecha.length > 0 && !demo && (
          <div className="album-linea-temporal" aria-label="Linea temporal de recuerdos">
            <div className="linea-temporal-eje" />
            {recuerdosConFecha.map((r) => (
              <button
                key={r.id}
                type="button"
                className="linea-temporal-punto"
                onClick={() => setAbierto(r)}
                aria-label={`${r.titulo}, ${new Date(r.fecha ?? '').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}`}
              >
                <span className="punto-marcador" aria-hidden="true" />
                <span className="punto-fecha">
                  <Calendar size={10} aria-hidden="true" />
                  {new Date(r.fecha ?? '').toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' })}
                </span>
              </button>
            ))}
          </div>
        )}

        <PublicState loading={loading} error={error} empty={lista.length === 0} onRetry={refetch}>
          {grupos.map(([key, grupo]) => (
            <section key={key} className="grupo-mes">
              <h2 className="grupo-fecha">{grupo.etiqueta}</h2>
              <div className="album-grid" role="list" aria-label={grupo.etiqueta}>
                {grupo.items.map((recuerdo, i) => (
                  <div key={recuerdo.id} className="album-item" role="listitem">
                    <MemoryCard
                      recuerdo={recuerdo}
                      onClick={() => abrir(recuerdo)}
                      indice={i}
                      esPlaceholder={false}
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </PublicState>

        <MemoryViewer
          recuerdo={abierto}
          onCerrar={cerrar}
          onAnterior={irAnterior}
          onSiguiente={irSiguiente}
          tieneAnterior={tieneAnterior}
          tieneSiguiente={tieneSiguiente}
        />
      </div>
    </section>
  );
}
