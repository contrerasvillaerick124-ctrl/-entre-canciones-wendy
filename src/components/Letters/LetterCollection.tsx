import { useEffect, useMemo, useRef, useState } from 'react';
import type { TouchEvent as ReactTouchEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { useCartas } from '../../hooks/useCartas';
import { toCartaPublica, type CartaPublica } from '../../lib/adapters';
import { LetterEnvelope } from './LetterEnvelope';
import { LetterViewer } from './LetterViewer';
import { PublicState } from '../public/PublicState';
import type { EnvelopeVariant } from './variants/types';
import '../../styles/anim/letters.css';
import '../../styles/anim/letters-variants.css';

interface LetterCollectionProps {
  cartaInicialId?: string | null;
  onCartaAbierta?: () => void;
  onEscucharCancion?: (songId: string) => void;
}

const VARIANTES: EnvelopeVariant[] = ['rosa', 'carmesi', 'girasol', 'tulipan', 'iris', 'lirio'];
const TIEMPO_APERTURA_MS = 2400;
const TIEMPO_CIERRE_MS = 900;
const EASING: [number, number, number, number] = [0.22, 1, 0.36, 1];

type FaseLectura = 'sobre' | 'apertura' | 'lectura' | 'cierre' | 'fin';

function claveOrden(semilla: number, id: string): number {
  let h = (semilla * 1e9) | 0;
  for (let i = 0; i < id.length; i++) h = (Math.imul(h, 31) + id.charCodeAt(i)) | 0;
  return h >>> 0;
}

function permutarDisenos(semilla: number): EnvelopeVariant[] {
  return [...VARIANTES].sort((a, b) => claveOrden(semilla + 0.37, a) - claveOrden(semilla + 0.37, b));
}

export function LetterCollection({
  cartaInicialId = null,
  onCartaAbierta,
  onEscucharCancion,
}: LetterCollectionProps = {}) {
  const { data: cartas, loading, error, refetch } = useCartas();
  const reducirMovimiento = useReducedMotion();
  const [semilla, setSemilla] = useState(() => Math.random());
  const [ultimoDiseno, setUltimoDiseno] = useState<EnvelopeVariant | null>(null);
  const [idInicialOrden, setIdInicialOrden] = useState(cartaInicialId);
  const cartaInicialNotificadaRef = useRef(false);
  const [ciclo, setCiclo] = useState(0);
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<FaseLectura>(cartaInicialId ? 'apertura' : 'sobre');
  const touchXRef = useRef<number | null>(null);

  const cartasDisponibles = useMemo<CartaPublica[]>(
    () => (cartas ?? []).map((carta) => toCartaPublica(carta)),
    [cartas]
  );

  /* Orden aleatorio por visita, estable aunque se recarguen datos. */
  const ordenBarajado = useMemo(
    () => [...cartasDisponibles].sort((a, b) => claveOrden(semilla, a.id) - claveOrden(semilla, b.id)),
    [cartasDisponibles, semilla]
  );
  const ordenCartas = useMemo(() => {
    const posicion = idInicialOrden ? ordenBarajado.findIndex((carta) => carta.id === idInicialOrden) : -1;
    return posicion > 0 ? [...ordenBarajado.slice(posicion), ...ordenBarajado.slice(0, posicion)] : ordenBarajado;
  }, [ordenBarajado, idInicialOrden]);

  /* Los 6 diseños se reparten sin repetir el mismo seguido. */
  const disenos = useMemo(() => {
    const base = permutarDisenos(semilla + ciclo * 0.13);
    if (base.length > 1 && base[0] === ultimoDiseno) [base[0], base[1]] = [base[1], base[0]];
    return base;
  }, [semilla, ciclo, ultimoDiseno]);

  const actual = ordenCartas[indice] ?? null;
  const actualId = actual?.id;
  const varianteActual = disenos[indice % disenos.length] ?? 'rosa';
  const mostrarFaseDeDatos = !reducirMovimiento && (loading || Boolean(error));
  const datosListos = !loading && !error && ordenCartas.length > 0;
  const puedeNavegar = fase === 'sobre' && ordenCartas.length > 1;

  useEffect(() => {
    if (!idInicialOrden || cartaInicialNotificadaRef.current || actualId !== idInicialOrden) return;
    cartaInicialNotificadaRef.current = true;
    onCartaAbierta?.();
  }, [actualId, idInicialOrden, onCartaAbierta]);

  useEffect(() => {
    if (fase !== 'apertura' || !actual || loading || error) return;
    const timer = window.setTimeout(() => setFase('lectura'), reducirMovimiento ? 10 : TIEMPO_APERTURA_MS);
    return () => window.clearTimeout(timer);
  }, [fase, actual, loading, error, reducirMovimiento]);

  useEffect(() => {
    if (fase !== 'cierre') return;
    const timer = window.setTimeout(() => {
      const siguiente = indice + 1;
      if (siguiente >= ordenCartas.length) {
        setFase('fin');
      } else {
        setIndice(siguiente);
        setFase('sobre');
      }
    }, reducirMovimiento ? 10 : TIEMPO_CIERRE_MS);
    return () => window.clearTimeout(timer);
  }, [fase, indice, ordenCartas.length, reducirMovimiento]);

  const irA = (delta: number) => {
    if (!puedeNavegar) return;
    setIndice((i) => (i + delta + ordenCartas.length) % ordenCartas.length);
  };

  useEffect(() => {
    if (fase !== 'sobre') return;
    const alPulsar = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') irA(-1);
      if (event.key === 'ArrowRight') irA(1);
    };
    window.addEventListener('keydown', alPulsar);
    return () => window.removeEventListener('keydown', alPulsar);
  });

  const manejarTouchStart = (event: ReactTouchEvent<HTMLDivElement>) => {
    touchXRef.current = event.touches[0]?.clientX ?? null;
  };

  const manejarTouchEnd = (event: ReactTouchEvent<HTMLDivElement>) => {
    if (touchXRef.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? touchXRef.current) - touchXRef.current;
    touchXRef.current = null;
    if (delta > 45) irA(-1);
    if (delta < -45) irA(1);
  };

  const manejarAbrir = () => {
    if (fase !== 'sobre' || !actual) return;
    cartaInicialNotificadaRef.current = true;
    onCartaAbierta?.();
    setFase('apertura');
  };

  const manejarCerrar = () => {
    if (!actual || fase !== 'lectura') return;
    onCartaAbierta?.();
    setFase('cierre');
  };

  const volverALeer = () => {
    setUltimoDiseno(disenos[(Math.max(0, ordenCartas.length - 1)) % disenos.length] ?? null);
    setIdInicialOrden(null);
    cartaInicialNotificadaRef.current = true;
    onCartaAbierta?.();
    setIndice(0);
    setSemilla(Math.random());
    setCiclo((valor) => valor + 1);
    setFase('sobre');
  };

  void mostrarFaseDeDatos;
  return (
    <section className="letter-collection" aria-label="Colección de cartas">
      <div className="collection-contenido">
        <header className="collection-header">
          <h1 className="collection-titulo">Mis cartas</h1>
          <p className="collection-subtitulo">Sobres de correspondencia para Wendy.</p>
        </header>

        <PublicState loading={loading} error={error} empty={datosListos === false} onRetry={refetch}>
          <AnimatePresence mode="wait" initial={false}>
            {fase === 'fin' ? (
              <motion.div
                key={`fin-${ciclo}`}
                className="letter-finish"
                initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducirMovimiento ? 0.01 : 0.55, ease: EASING }}
              >
                <span className="letter-finish-mark" aria-hidden="true">✿</span>
                <p>Eso fue todo por ahora</p>
                <button type="button" onClick={volverALeer}>Volver a leer</button>
              </motion.div>
            ) : actual ? (
              <motion.div
                key={`stage-${ciclo}`}
                className="letter-single-stage"
                data-phase={fase}
                initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -18 }}
                transition={{ duration: reducirMovimiento ? 0.01 : 0.45, ease: EASING }}
                onTouchStart={manejarTouchStart}
                onTouchEnd={manejarTouchEnd}
              >
                <p className="letter-counter" aria-live="polite">{indice + 1} de {ordenCartas.length}</p>

                {ordenCartas.length > 1 && fase === 'sobre' && (
                  <button type="button" className="letter-nav letter-nav--prev" onClick={() => irA(-1)} aria-label="Sobre anterior">
                    <ChevronLeft size={26} aria-hidden="true" />
                  </button>
                )}

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${actual.id}-${indice}-${ciclo}`}
                    className={`letter-single-envelope ${fase === 'sobre' ? 'en-reposo' : ''}`}
                    initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -46, rotate: -1.4, scale: 0.96 }}
                    animate={reducirMovimiento ? { opacity: 1 } : { opacity: 1, y: 0, rotate: 0, scale: 1 }}
                    exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -44, rotate: 2.4, scale: 0.95 }}
                    transition={reducirMovimiento ? { duration: 0.01 } : { duration: 0.85, ease: EASING }}
                  >
                    <LetterEnvelope
                      carta={actual}
                      abierta={fase === 'apertura' || fase === 'lectura'}
                      onAbrir={manejarAbrir}
                      tamano="grande"
                      variant={varianteActual}
                      reducirMovimiento={Boolean(reducirMovimiento)}
                      deshabilitado={fase !== 'sobre'}
                    />
                  </motion.div>
                </AnimatePresence>

                {ordenCartas.length > 1 && fase === 'sobre' && (
                  <button type="button" className="letter-nav letter-nav--next" onClick={() => irA(1)} aria-label="Sobre siguiente">
                    <ChevronRight size={26} aria-hidden="true" />
                  </button>
                )}
              </motion.div>
            ) : null}
          </AnimatePresence>
        </PublicState>

        <AnimatePresence initial={false} mode="wait">
          {fase === 'lectura' && actual && (
            <LetterViewer
              key={actual.id}
              carta={actual}
              imagenUrl={actual.imagenUrl?.trim() || null}
              contador={`${indice + 1} de ${ordenCartas.length}`}
              variant={varianteActual}
              onCerrar={manejarCerrar}
              onEscucharCancion={onEscucharCancion}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
