import { useState } from 'react';
import { Calendar } from 'lucide-react';

import { useRecuerdos } from '../../hooks/useRecuerdos';
import { toRecuerdoPublico } from '../../lib/adapters';
import { MemoryCard } from './MemoryCard';
import { MemoryViewer } from './MemoryViewer';
import { PublicState } from '../public/PublicState';
import '../../styles/anim/memories.css';

export function MemoryAlbum() {
  const { data: recuerdos, loading, error, refetch } = useRecuerdos();
  const lista = (recuerdos ?? []).map(toRecuerdoPublico);
  const [abierto, setAbierto] = useState<typeof lista[0] | null>(null);

  const abrir = (r: typeof lista[0]) => setAbierto(r);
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

  const variaciones: Array<{ rotacion: number; desplazamientoY: number }> = [
    { rotacion: -2, desplazamientoY: 0 },
    { rotacion: 1.5, desplazamientoY: -8 },
    { rotacion: -1, desplazamientoY: 6 },
    { rotacion: 0.5, desplazamientoY: -4 },
    { rotacion: -3, desplazamientoY: 2 },
    { rotacion: 2, desplazamientoY: -6 },
    { rotacion: -0.5, desplazamientoY: 4 },
    { rotacion: 1, desplazamientoY: -2 },
  ];

  const recuerdosConFecha = lista.filter((r) => r.fecha).sort((a, b) => (a.fecha ?? '').localeCompare(b.fecha ?? ''));

  return (
    <section className="memory-album" aria-label="Album de recuerdos">
      <div className="contenedor">
        <header className="album-header">
          <h1 className="album-titulo">Nuestros recuerdos</h1>
          <p className="album-subtitulo">Pequeños momentos que merecen quedarse.</p>
        </header>

        {recuerdosConFecha.length > 0 && (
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
          <div className="album-paginas">
            <div className="album-grid" role="list" aria-label="Coleccion de fotografias">
              {lista.map((recuerdo, i) => {
                const variacion = variaciones[i % variaciones.length];
                return (
                  <div
                    key={recuerdo.id}
                    className="album-item"
                    role="listitem"
                    style={{
                      transform: `rotate(${variacion.rotacion}deg) translateY(${variacion.desplazamientoY}px)`,
                    }}
                  >
                    <MemoryCard
                      recuerdo={recuerdo as never}
                      onClick={() => abrir(recuerdo)}
                      indice={i}
                      esPlaceholder={false}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </PublicState>

        <MemoryViewer
          recuerdo={abierto as never}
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
