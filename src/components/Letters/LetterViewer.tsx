/* ==========================================================================
   ENTRE CANCIONES, WENDY - Componente LetterViewer
   
   Carta abierta como hoja física: fondo marfil, textura discreta de papel,
   márgenes cómodos, título, fecha, contenido con saltos de párrafo, y opción
   para cerrar. La fuente manuscrita Caveat solo para una anotación corta o
   firma al final, nunca para párrafos largos.
   
   Si la carta tiene songId, muestra referencia musical con acción escuchar.
   ========================================================================== */

import { useEffect, useRef } from 'react';
import { Music } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

import type { CartaPublica } from '../../lib/adapters';
import '../../styles/anim/letters.css';
import '../../styles/anim/letters-variants.css';
import { LetterPoemImage } from './LetterPoemImage';

interface LetterViewerProps {
  carta: CartaPublica;
  onCerrar: () => void;
  onEscucharCancion?: (songId: string) => void;
  imagenUrl?: string | null;
  esDemo?: boolean;
}

export function LetterViewer({
  carta,
  onCerrar,
  onEscucharCancion,
  imagenUrl = null,
  esDemo = false,
}: LetterViewerProps) {
  const reducirMovimiento = useReducedMotion();
  const duracionApertura = reducirMovimiento ? 0.01 : 0.8;
  const dialogoRef = useRef<HTMLElement>(null);
  const botonCerrarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const focoAnterior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => botonCerrarRef.current?.focus(), 0);
    return () => {
      window.clearTimeout(timer);
      if (focoAnterior?.isConnected) focoAnterior.focus({ preventScroll: true });
    };
  }, []);

  const manejarTeclado = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onCerrar();
      return;
    }
    if (event.key !== 'Tab' || !dialogoRef.current) return;
    const focusables = Array.from(dialogoRef.current.querySelectorAll<HTMLElement>(
      'button:not(:disabled):not([tabindex="-1"]), a[href], input:not(:disabled), [tabindex]:not([tabindex="-1"])'
    ));
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  /* Conservar saltos de párrafo como saltos de línea visuales */
  const parrafos = carta.contenido.split('\n');

  /* Referencia musical desde los datos de Supabase (adaptador) */
  const cancionRelacionada = carta.songId
    ? {
        id: carta.songId,
        titulo: carta.cancion_titulo ?? '',
        artista: carta.cancion_artista ?? '',
        portada: undefined,
        url: '',
      }
    : undefined;

  const manejarEscuchar = () => {
    if (cancionRelacionada?.id && onEscucharCancion) {
      onEscucharCancion(cancionRelacionada.id);
    }
  };

  return (
    <motion.section
      className="letter-viewer"
      aria-label={`Carta abierta: ${carta.titulo}`}
      role="dialog"
      aria-modal="true"
      ref={dialogoRef}
      onKeyDown={manejarTeclado}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducirMovimiento ? 0.01 : 0.45 }}
    >
      <div className="letter-viewer-contenedor">
        {/* Sobre cerrado de fondo (pista visual de que estamos dentro de una carta) */}
        <motion.div className="letter-viewer-fondo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: duracionApertura }} />

        {/* Hoja de carta */}
        <motion.article
          className="hoja-carta"
          initial={{ opacity: 0, y: 72, scale: 0.94, rotateX: -7 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
          exit={{ opacity: 0, y: 56, scale: 0.97, rotateX: 4 }}
          transition={{ duration: duracionApertura, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: '50% 100%', transformPerspective: 1200 }}
        >
          <header className="hoja-cabecera">
            <button
              ref={botonCerrarRef}
              type="button"
              className="btn-cerrar-hoja"
              aria-label={`Cerrar carta: ${carta.titulo}`}
              onClick={onCerrar}
            >
              Cerrar
            </button>
            {carta.fecha && (
              <time className="hoja-fecha">{carta.fecha}</time>
            )}
          </header>

          <h1 className="hoja-titulo">{carta.titulo}</h1>

          {carta.descripcion && (
            <p className="hoja-subtitulo">{carta.descripcion}</p>
          )}

          {esDemo && <span className="letter-demo-mark">Ejemplo · vista de desarrollo</span>}

          {imagenUrl ? (
            <LetterPoemImage src={imagenUrl} alt={carta.titulo} />
          ) : carta.contenido.trim() ? (
            <div className="hoja-contenido">
              {parrafos.map((parrafo, i) => (
                <p key={i} className="hoja-parrafo">{parrafo}</p>
              ))}
            </div>
          ) : (
            <p className="letter-content-empty">Esta carta todavía no tiene poema.</p>
          )}

          {/* Referencia musical (si la carta tiene songId) */}
          {cancionRelacionada && (
            <div className="hoja-referencia-musical">
              <div className="referencia-musical-portada">
                <div className="referencia-portada-placeholder" />
              </div>
              <div className="referencia-musical-info">
                <p className="referencia-musical-label">
                  <Music size={14} aria-hidden="true" /> Esta carta está relacionada con:
                </p>
                <p className="referencia-musical-titulo">{cancionRelacionada.titulo}</p>
                <p className="referencia-musical-artista">{cancionRelacionada.artista}</p>
              </div>
              <button
                type="button"
                className={`btn-escuchar-cancion no-disponible`}
                onClick={manejarEscuchar}
                disabled
                aria-label={
                  cancionRelacionada.titulo
                    ? `Escuchar ${cancionRelacionada.titulo}`
                    : 'Fuente de audio no disponible'
                }
              >
                Contenido pendiente
              </button>
            </div>
          )}

          {/* Decoración floral sutil (línea divisoria) */}
          <div className="hoja-divisor" aria-hidden="true" />

          {/* Anotación manuscrita corta opcional (Caveat, no párrafos) */}
          {carta.descripcion && (
            <p className="hoja-anotacion">
              — {carta.descripcion.split(' ').slice(0, 6).join(' ')}…
            </p>
          )}
        </motion.article>
      </div>

      <button
        type="button"
        className="letter-viewer-fondo-cerrar"
        aria-label="Cerrar carta"
        tabIndex={-1}
        onClick={onCerrar}
      />
    </motion.section>
  );
}
