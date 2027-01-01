import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LetterPoemImageProps {
  src: string;
  alt: string;
}

/* Poema como imagen completa: ancho 100%, alto natural y sin recortes.
   Un toque amplía a pantalla completa; otro toque cierra. */
export function LetterPoemImage({ src, alt }: LetterPoemImageProps) {
  const reducirMovimiento = useReducedMotion();
  const [estado, setEstado] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [intento, setIntento] = useState(0);
  const [ampliada, setAmpliada] = useState(false);

  const reintentar = () => {
    setEstado('loading');
    setIntento((actual) => actual + 1);
  };

  useEffect(() => {
    if (!ampliada) return;
    const alPulsar = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        setAmpliada(false);
      }
    };
    window.addEventListener('keydown', alPulsar, true);
    return () => window.removeEventListener('keydown', alPulsar, true);
  }, [ampliada]);

  return (
    <>
      <div className={`poem-image-frame ${estado === 'loaded' ? 'cargada' : ''}`} aria-busy={estado === 'loading'}>
        {estado === 'loading' && (
          <div className="poem-image-skeleton" role="status" aria-label="Cargando poema" />
        )}
        {estado === 'error' ? (
          <div className="poem-image-error" role="alert">
            <p>No se pudo cargar el poema.</p>
            <button type="button" onClick={reintentar}>Reintentar</button>
          </div>
        ) : (
          <img
            key={`${src}-${intento}`}
            src={src}
            alt={alt}
            className={`poem-image ${estado === 'loaded' ? 'visible' : ''}`}
            loading="lazy"
            decoding="async"
            role="button"
            tabIndex={estado === 'loaded' ? 0 : -1}
            aria-label={estado === 'loaded' ? 'Ampliar poema a pantalla completa' : undefined}
            onClick={() => estado === 'loaded' && setAmpliada(true)}
            onKeyDown={(event) => {
              if (estado !== 'loaded') return;
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                setAmpliada(true);
              }
            }}
            onLoad={() => setEstado('loaded')}
            onError={() => setEstado('error')}
          />
        )}
      </div>

      {createPortal(
      <AnimatePresence>
        {ampliada && (
          <motion.div
            className="poem-image-zoom"
            role="dialog"
            aria-modal="true"
            aria-label={`Poema ampliado: ${alt}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducirMovimiento ? 0.01 : 0.25 }}
            onClick={() => setAmpliada(false)}
          >
            <button
              type="button"
              className="poem-image-zoom-close"
              aria-label="Cerrar poema ampliado"
              onClick={(event) => {
                event.stopPropagation();
                setAmpliada(false);
              }}
            >
              ×
            </button>
            <img
              key={`zoom-${src}-${intento}`}
              src={src}
              alt={alt}
              className="poem-image-zoom-img"
              decoding="async"
              onClick={() => setAmpliada(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </>
  );
}
