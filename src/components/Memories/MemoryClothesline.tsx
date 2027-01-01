/* ==========================================================================
   ENTRE CANCIONES, WENDY - MemoryClothesline

   Tendedero reutilizable: recibe una lista de fotos y dibuja los hilos con
   pinzas, el visor ampliado y el contador. Orden aleatorio una vez por montaje.
   ========================================================================== */

import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { LayoutGroup } from 'framer-motion';

import type { RecuerdoPublico } from '../../lib/adapters';
import { Clothesline } from './Clothesline';
import { MemoryCard } from './MemoryCard';
import { MemoryViewer } from './MemoryViewer';
import '../../styles/anim/memories.css';

function useFotosPorHilo(): number {
  const [porHilo, setPorHilo] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches ? 2 : 4
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const actualizar = () => setPorHilo(mq.matches ? 2 : 4);
    mq.addEventListener('change', actualizar);
    return () => mq.removeEventListener('change', actualizar);
  }, []);

  return porHilo;
}

function claveOrden(semilla: number, id: string): number {
  let h = (semilla * 1e9) | 0;
  for (let i = 0; i < id.length; i++) {
    h = (Math.imul(h, 31) + id.charCodeAt(i)) | 0;
  }
  return h >>> 0;
}

function caidaDelHilo(posicion: number, total: number): number {
  if (total <= 1) return 12;
  const normalizado = (posicion / (total - 1)) * 2 - 1;
  return Math.round(20 * (1 - normalizado * normalizado));
}

interface MemoryClotheslineProps {
  lista: RecuerdoPublico[];
}

export function MemoryClothesline({ lista }: MemoryClotheslineProps) {
  const porHilo = useFotosPorHilo();
  const [semilla] = useState(() => Math.random());
  const [abierto, setAbierto] = useState<RecuerdoPublico | null>(null);

  /* Baraja una sola vez por montaje, estable aunque recarguen datos. */
  const ordenada = useMemo(
    () => [...lista].sort((a, b) => claveOrden(semilla, a.id) - claveOrden(semilla, b.id)),
    [lista, semilla]
  );

  const hilos = useMemo(() => {
    const grupos: RecuerdoPublico[][] = [];
    for (let i = 0; i < ordenada.length; i += porHilo) {
      grupos.push(ordenada.slice(i, i + porHilo));
    }
    return grupos;
  }, [ordenada, porHilo]);

  const indiceActual = abierto ? ordenada.findIndex((r) => r.id === abierto.id) : -1;

  return (
    <LayoutGroup>
      <div className="mem-tendedero__hilos">
        <div className="mem-hilos">
          {hilos.map((fotos, fila) => (
            <div key={fila} className="mem-linea">
              <Clothesline />
              <div className="mem-linea__fotos">
                {fotos.map((recuerdo, posicion) => (
                  <div
                    key={recuerdo.id}
                    className="mem-linea__hueco"
                    style={{ '--mem-caida': `${caidaDelHilo(posicion, fotos.length)}px` } as CSSProperties}
                  >
                    <MemoryCard
                      recuerdo={recuerdo}
                      onClick={() => setAbierto(recuerdo)}
                      indice={fila * porHilo + posicion}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <MemoryViewer
        recuerdo={abierto}
        onCerrar={() => setAbierto(null)}
        onAnterior={() => { if (indiceActual > 0) setAbierto(ordenada[indiceActual - 1]); }}
        onSiguiente={() => { if (indiceActual < ordenada.length - 1) setAbierto(ordenada[indiceActual + 1]); }}
        tieneAnterior={indiceActual > 0}
        tieneSiguiente={indiceActual >= 0 && indiceActual < ordenada.length - 1}
        contador={indiceActual >= 0 ? `${indiceActual + 1} de ${ordenada.length}` : undefined}
      />
    </LayoutGroup>
  );
}
