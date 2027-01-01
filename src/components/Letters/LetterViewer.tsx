/* ==========================================================================
   ENTRE CANCIONES, WENDY - Componente LetterViewer

   Panel fijo centrado con scroll propio. El poema (imagen) se muestra entero:
   ancho 100%, alto automático y sin recortes; si es muy alto se hace scroll
   dentro del panel. Cabecera sticky con Cerrar, contador y fecha.
   ========================================================================== */

import { useEffect, useRef } from 'react';
import { Music } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

import type { CartaPublica } from '../../lib/adapters';
import '../../styles/anim/letters.css';
import '../../styles/anim/letters-variants.css';
import { LetterPoemImage } from './LetterPoemImage';
import {
  CarmesiRamaCarta,
  GirasolRamaCarta,
  IrisRamaCarta,
  LirioRamaCarta,
  RosaRamaCarta,
  TulipanRamaCarta,
} from './variants/DecoracionCarta';
import type { EnvelopeVariant } from './variants/types';

interface LetterViewerProps {
  carta: CartaPublica;
  onCerrar: () => void;
  onEscucharCancion?: (songId: string) => void;
  imagenUrl?: string | null;
  contador?: string;
  variant?: EnvelopeVariant;
}

export function LetterViewer({
  carta,
  onCerrar,
  onEscucharCancion,
  imagenUrl = null,
  contador,
  variant,
}: LetterViewerProps) {
  const reducirMovimiento = useReducedMotion();
  const tema = variant ?? null;
  const dialogoRef = useRef<HTMLElement>(null);
  const botonCerrarRef = useRef<HTMLButtonElement>(null);
  const esPoema = Boolean(imagenUrl);

  useEffect(() => {
    const focoAnterior = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => botonCerrarRef.current?.focus(), 0);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = overflowAnterior;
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
    )).filter((el) => el.getClientRects().length > 0);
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

  const parrafos = carta.contenido.split('\n');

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
      transition={{ duration: reducirMovimiento ? 0.01 : 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        className="letter-viewer-fondo-cerrar"
        aria-label="Cerrar carta"
        tabIndex={-1}
        onClick={onCerrar}
      />

      <motion.article
        className={`hoja-carta ${esPoema ? 'hoja-carta--poema' : ''} ${tema ? `hoja-carta--${tema}` : ''}`}
        initial={reducirMovimiento ? { opacity: 0 } : esPoema ? { opacity: 0 } : { opacity: 0, y: 48, scale: 0.96 }}
        animate={esPoema ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
        exit={reducirMovimiento ? { opacity: 0 } : esPoema ? { opacity: 0, y: 70 } : { opacity: 0, y: 56, scale: 0.97 }}
        transition={{ duration: reducirMovimiento ? 0.01 : esPoema ? 0.75 : 0.8, ease: [0.22, 1, 0.36, 1] }}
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
          <div className="hoja-cabecera__meta">
            {contador && <span className="hoja-contador" aria-live="polite">{contador}</span>}
            {carta.fecha && <time className="hoja-fecha">{carta.fecha}</time>}
          </div>
        </header>

        <div className="hoja-carta__cuerpo">
          <h1 className="hoja-titulo">{carta.titulo}</h1>

          {carta.descripcion && (
            <p className="hoja-subtitulo">{carta.descripcion}</p>
          )}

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

          {!esPoema && cancionRelacionada && (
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
                className="btn-escuchar-cancion no-disponible"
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

          {!esPoema && <div className="hoja-divisor" aria-hidden="true" />}

          {carta.descripcion && !esPoema && (
            <p className="hoja-anotacion">
              — {carta.descripcion.split(' ').slice(0, 6).join(' ')}…
            </p>
          )}

          {tema && (
            <div className="hoja-carta__decor" aria-hidden="true">
              {tema === 'lirio' && (
                <>
                  <LirioRamaCarta className="hoja-decor hoja-decor--izq" />
                  <LirioRamaCarta className="hoja-decor hoja-decor--der" />
                </>
              )}
              {tema === 'rosa' && (
                <>
                  <RosaRamaCarta className="hoja-decor hoja-decor--izq" />
                  <RosaRamaCarta className="hoja-decor hoja-decor--der" />
                </>
              )}
              {tema === 'tulipan' && (
                <>
                  <TulipanRamaCarta className="hoja-decor hoja-decor--izq" />
                  <TulipanRamaCarta className="hoja-decor hoja-decor--der" />
                </>
              )}
              {tema === 'iris' && (
                <>
                  <IrisRamaCarta className="hoja-decor hoja-decor--izq" />
                  <IrisRamaCarta className="hoja-decor hoja-decor--der" />
                </>
              )}
              {tema === 'girasol' && <GirasolRamaCarta className="hoja-decor hoja-decor--centro" />}
              {tema === 'carmesi' && <CarmesiRamaCarta className="hoja-decor hoja-decor--der" />}
            </div>
          )}
        </div>
      </motion.article>
    </motion.section>
  );
}
