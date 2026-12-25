import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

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

interface CartaDemo extends CartaPublica {
  esDemo: true;
}

const VARIANTES: EnvelopeVariant[] = ['classic', 'linen', 'pocket', 'lavender', 'watercolor'];
const CARTAS_DEMO: CartaDemo[] = [
  { id: 'demo-classic', titulo: 'Sobre clásico', descripcion: 'Una muestra de los sobres', contenido: 'Ejemplo de poema.\nTexto de muestra para desarrollo.', fecha: undefined, imagen: undefined, songId: undefined, cancion_titulo: null, cancion_artista: null, publicada: true, orden: 1, esDemo: true },
  { id: 'demo-linen', titulo: 'Cinta de lino', descripcion: 'La segunda variante', contenido: 'Ejemplo de poema.\nTexto de muestra para desarrollo.', fecha: undefined, imagen: undefined, songId: undefined, cancion_titulo: null, cancion_artista: null, publicada: true, orden: 2, esDemo: true },
  { id: 'demo-pocket', titulo: 'Bolsillo lavanda', descripcion: 'La tercera variante', contenido: 'Ejemplo de poema.\nTexto de muestra para desarrollo.', fecha: undefined, imagen: undefined, songId: undefined, cancion_titulo: null, cancion_artista: null, publicada: true, orden: 3, esDemo: true },
  { id: 'demo-lavender', titulo: 'Rama de lavanda', descripcion: 'La cuarta variante', contenido: 'Ejemplo de poema.\nTexto de muestra para desarrollo.', fecha: undefined, imagen: undefined, songId: undefined, cancion_titulo: null, cancion_artista: null, publicada: true, orden: 4, esDemo: true },
  { id: 'demo-watercolor', titulo: 'Acuarela', descripcion: 'La quinta variante', contenido: 'Ejemplo de poema.\nTexto de muestra para desarrollo.', fecha: undefined, imagen: undefined, songId: undefined, cancion_titulo: null, cancion_artista: null, publicada: true, orden: 5, esDemo: true },
];

type CartaEnLista =
  | { carta: CartaPublica; esDemo: false }
  | { carta: CartaDemo; esDemo: true };

type FaseLectura = 'sobre' | 'apertura' | 'lectura' | 'cierre' | 'fin';
const TIEMPO_APERTURA_MS = 2600;
const TIEMPO_CIERRE_MS = 1300;

function barajar<T>(entrada: readonly T[], ciclo = 0): T[] {
  const resultado = [...entrada];
  for (let i = resultado.length - 1; i > 0; i -= 1) {
    const j = (Math.floor(Math.random() * (i + 1)) + ciclo) % (i + 1);
    [resultado[i], resultado[j]] = [resultado[j], resultado[i]];
  }
  return resultado;
}

function barajarDiseños(ultimo: EnvelopeVariant | null, ciclo: number): EnvelopeVariant[] {
  const resultado = barajar(VARIANTES, ciclo);
  if (resultado.length > 1 && resultado[0] === ultimo) {
    const distinto = resultado.findIndex((variante, index) => index > 0 && variante !== ultimo);
    [resultado[0], resultado[distinto]] = [resultado[distinto], resultado[0]];
  }
  return resultado;
}

export function LetterCollection({
  cartaInicialId = null,
  onCartaAbierta,
  onEscucharCancion,
}: LetterCollectionProps = {}) {
  const { data: cartas, loading, error, refetch } = useCartas();
  const [searchParams] = useSearchParams();
  const reducirMovimiento = useReducedMotion();
  const demoSolicitada = searchParams.get('demo') === '1';
  const esDemo = import.meta.env.DEV && demoSolicitada;
  const [ultimoDiseño, setUltimoDiseño] = useState<EnvelopeVariant | null>(null);
  const [idInicialOrden, setIdInicialOrden] = useState(cartaInicialId);
  const cartaInicialNotificadaRef = useRef(false);
  const [ciclo, setCiclo] = useState(0);
  const [indice, setIndice] = useState(0);
  const [fase, setFase] = useState<FaseLectura>(cartaInicialId ? 'apertura' : 'sobre');
  const cartasDisponibles = useMemo<CartaEnLista[]>(() => esDemo
    ? CARTAS_DEMO.map((carta) => ({ carta, esDemo: true }))
    : (cartas ?? []).map((carta) => ({ carta: toCartaPublica(carta), esDemo: false })), [cartas, esDemo]);
  const ordenBarajado = useMemo(() => barajar(cartasDisponibles, ciclo), [cartasDisponibles, ciclo]);
  const ordenCartas = useMemo(() => {
    const posicion = idInicialOrden ? ordenBarajado.findIndex(({ carta }) => carta.id === idInicialOrden) : -1;
    return posicion > 0 ? [...ordenBarajado.slice(posicion), ...ordenBarajado.slice(0, posicion)] : ordenBarajado;
  }, [ordenBarajado, idInicialOrden]);
  const diseñosMezclados = useMemo(() => barajarDiseños(ultimoDiseño, ciclo), [ciclo, ultimoDiseño]);
  const actual = ordenCartas[indice] ?? null;
  const actualId = actual?.carta.id;
  const varianteActual = diseñosMezclados[indice % diseñosMezclados.length] ?? VARIANTES[0];
  const mostrarCarga = !esDemo && loading;
  const mostrarError = !esDemo && !loading && Boolean(error);
  const mostrarFaseDeDatos = mostrarCarga || mostrarError;

  useEffect(() => {
    if (!idInicialOrden || cartaInicialNotificadaRef.current || actualId !== idInicialOrden) return;
    cartaInicialNotificadaRef.current = true;
    onCartaAbierta?.();
  }, [actualId, idInicialOrden, onCartaAbierta]);

  useEffect(() => {
    if (fase !== 'apertura' || !actual || mostrarFaseDeDatos) return;
    const timer = window.setTimeout(() => setFase('lectura'), reducirMovimiento ? 10 : TIEMPO_APERTURA_MS);
    return () => window.clearTimeout(timer);
  }, [fase, actual, mostrarFaseDeDatos, reducirMovimiento]);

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

  const manejarAbrir = () => {
    if (fase !== 'sobre' || !actual) return;
    cartaInicialNotificadaRef.current = true;
    onCartaAbierta?.();
    setFase('apertura');
  };

  const manejarCerrar = () => {
    if (!actual || fase !== 'lectura') return;
    cartaInicialNotificadaRef.current = true;
    onCartaAbierta?.();
    setFase('cierre');
  };

  const volverALeer = () => {
    setUltimoDiseño(varianteActual);
    setIdInicialOrden(null);
    cartaInicialNotificadaRef.current = true;
    onCartaAbierta?.();
    setIndice(0);
    setCiclo((valor) => valor + 1);
    setFase('sobre');
  };

  return (
    <section className="letter-collection" aria-label="Colección de cartas">
      <div className="collection-contenido">
        <header className="collection-header">
          <h2 className="collection-titulo">Mis cartas</h2>
          <p className="collection-subtitulo">Sobres de correspondencia para Wendy.</p>
        </header>

        {mostrarCarga && (
          <div className="letter-loading-stage" role="status" aria-label="Cargando cartas">
            <div className="letter-envelope-skeleton" />
            <div className="letter-skeleton-label" />
          </div>
        )}

        {mostrarError && error && (
          <PublicState loading={false} error={error} empty={false} onRetry={refetch} />
        )}

        {!mostrarFaseDeDatos && ordenCartas.length === 0 && (
          <PublicState loading={false} error={null} empty onRetry={refetch} />
        )}

        {!mostrarFaseDeDatos && ordenCartas.length > 0 && (
          <AnimatePresence mode="wait" initial={false}>
            {fase === 'fin' ? (
              <motion.div
                key={`fin-${ciclo}`}
                className="letter-finish"
                initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducirMovimiento ? 0.01 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="letter-finish-mark" aria-hidden="true">✿</span>
                <p>Eso fue todo por ahora</p>
                <button type="button" onClick={volverALeer}>Volver a leer</button>
              </motion.div>
            ) : actual && (
              <motion.div
                key={`stage-${ciclo}`}
                className="letter-single-stage"
                data-phase={fase}
                initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -18 }}
                transition={{ duration: reducirMovimiento ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="letter-counter" aria-live="polite">{indice + 1} de {ordenCartas.length}</p>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${actual.carta.id}-${ciclo}`}
                    className={`letter-single-envelope ${fase === 'sobre' ? 'en-reposo' : ''}`}
                    initial={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -38, rotate: -1.3, scale: 0.97 }}
                    animate={reducirMovimiento ? { opacity: 1 } : { opacity: 1, y: 0, rotate: 0, scale: 1 }}
                    exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: -42, rotate: 3, scale: 0.96 }}
                    transition={reducirMovimiento ? { duration: 0.01 } : { duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <LetterEnvelope
                      carta={actual.carta}
                      abierta={fase === 'apertura' || fase === 'lectura'}
                      onAbrir={manejarAbrir}
                      onCerrar={manejarCerrar}
                      tamano="grande"
                      variant={varianteActual}
                      esDemo={actual.esDemo}
                      reducirMovimiento={Boolean(reducirMovimiento)}
                      deshabilitado={fase !== 'sobre'}
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        <AnimatePresence initial={false} mode="wait">
          {fase === 'lectura' && actual && (
            <LetterViewer
              key={actual.carta.id}
              carta={actual.carta}
              imagenUrl={actual.carta.imagenUrl?.trim() || null}
              esDemo={actual.esDemo}
              onCerrar={manejarCerrar}
              onEscucharCancion={onEscucharCancion}
            />
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
