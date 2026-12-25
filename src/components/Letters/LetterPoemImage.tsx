import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface LetterPoemImageProps {
  src: string;
  alt: string;
}

export function LetterPoemImage({ src, alt }: LetterPoemImageProps) {
  const reducirMovimiento = useReducedMotion();
  const [estado, setEstado] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [intento, setIntento] = useState(0);
  const [ampliada, setAmpliada] = useState(false);

  const reintentar = () => {
    setEstado('loading');
    setIntento((actual) => actual + 1);
  };

  return (
    <>
      <div className={`poem-image-frame ${estado === 'loaded' ? 'cargada' : ''}`} aria-busy={estado === 'loading'}>
        {estado === 'loading' && <div className="poem-image-skeleton" role="status" aria-label="Cargando poema" />}
        {estado === 'error' ? (
          <div className="poem-image-error" role="alert">
            <p>No se pudo cargar el poema.</p>
            <button type="button" onClick={reintentar}>Reintentar</button>
          </div>
        ) : (
          <>
            <img
              key={`${src}-${intento}`}
              src={src}
              alt={alt}
              className={`poem-image ${estado === 'loaded' ? 'visible' : ''}`}
              decoding="async"
              onLoad={() => setEstado('loaded')}
              onError={() => setEstado('error')}
            />
            {estado === 'loaded' && (
              <button type="button" className="poem-image-expand" onClick={() => setAmpliada(true)} aria-label="Ampliar poema">
                Ampliar
              </button>
            )}
          </>
        )}
      </div>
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
            <button type="button" className="poem-image-zoom-close" aria-label="Cerrar poema ampliado" onClick={() => setAmpliada(false)}>×</button>
            <motion.img
              src={src}
              alt={alt}
              className="poem-image-zoom-img"
              decoding="async"
              initial={reducirMovimiento ? false : { scale: 0.97 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.97 }}
              transition={{ duration: reducirMovimiento ? 0.01 : 0.3 }}
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
