/* ==========================================================================
   ENTRE CANCIONES, WENDY - Navegacion principal
   
   Estructura de navegacion compartida por todas las secciones.
   Discreta, accesible, con estados de foco visibles.
   ========================================================================== */

import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Music, Mail, Image, ArrowRight } from 'lucide-react';

import { NAVEGACION } from '../../data/settings';
import '../../styles/anim/navigation.css';
import '../../styles/anim/public-states.css';

export type Seccion = 'inicio' | 'musica' | 'cartas' | 'recuerdos' | 'carta-final';

interface NavegacionItem {
  id: Seccion;
  label: string;
  icon: React.ElementType;
}

const ITEMS: NavegacionItem[] = [
  { id: 'inicio', label: NAVEGACION.inicio, icon: Menu },
  { id: 'musica', label: NAVEGACION.musica, icon: Music },
  { id: 'cartas', label: NAVEGACION.cartas, icon: Mail },
  { id: 'recuerdos', label: NAVEGACION.recuerdos, icon: Image },
  { id: 'carta-final', label: NAVEGACION.cartaFinal, icon: ArrowRight },
];

interface NavProps {
  seccionActiva: Seccion;
  enPortada: boolean;
  onCambiarSeccion: (seccion: Seccion) => void;
  onEntrar: () => void;
}

export const Nav = forwardRef<HTMLElement, NavProps>(
  (
    { seccionActiva, enPortada, onCambiarSeccion, onEntrar },
    ref
  ) => {
    const reducirMovimiento = useReducedMotion();
    const [seccionPendiente, setSeccionPendiente] = useState<Seccion | null>(null);
    const [faseCortina, setFaseCortina] = useState<'cubrir' | 'revelar' | null>(null);
    const listaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const lista = listaRef.current;
      if (!lista) return;
      const activo = lista.querySelector<HTMLElement>('.nav-item.activo');
      if (!activo) return;
      if (lista.scrollWidth <= lista.clientWidth + 8) return;
      activo.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reducirMovimiento ? 'auto' : 'smooth' });
    }, [seccionActiva, reducirMovimiento]);

    const manejarClick = useCallback(
      (id: Seccion) => () => {
        if ((id === seccionActiva && (id !== 'inicio' || enPortada)) || faseCortina) return;
        if (reducirMovimiento) {
          onCambiarSeccion(id);
          return;
        }
        setSeccionPendiente(id);
        setFaseCortina('cubrir');
      },
      [enPortada, faseCortina, onCambiarSeccion, reducirMovimiento, seccionActiva]
    );

    const finalizarCortina = useCallback(() => {
      if (faseCortina === 'cubrir' && seccionPendiente) {
        onCambiarSeccion(seccionPendiente);
        setFaseCortina('revelar');
      } else if (faseCortina === 'revelar') {
        setFaseCortina(null);
        setSeccionPendiente(null);
      }
    }, [faseCortina, onCambiarSeccion, seccionPendiente]);

    return (
      <>
      <motion.nav
        ref={ref}
        aria-label="Navegacion principal"
        className="nav"
        data-en-portada={enPortada}
        initial={false}
        animate={{
          backgroundColor: enPortada ? 'rgba(52, 48, 68, 0)' : '#fffdf9',
          borderColor: enPortada ? 'rgba(52, 48, 68, 0)' : '#dcd4c8',
        }}
        transition={{ duration: reducirMovimiento ? 0.01 : 0.45, ease: 'easeInOut' }}
      >
        <div className="nav-contenedor">
          {!enPortada ? (
            <button
              type="button"
              aria-label="Volver al inicio"
              onClick={manejarClick('inicio')}
              className="nav-logo"
            >
              WENDY
            </button>
          ) : (
            <span className="nav-logo">WENDY</span>
          )}

          <div className="nav-lista" ref={listaRef}>
            {ITEMS.map((item) => {
              const activo = seccionActiva === item.id;
              const Icono = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={activo}
                  disabled={Boolean(faseCortina)}
                  className={`nav-item ${activo ? 'activo' : ''}`}
                  onClick={manejarClick(item.id)}
                >
                  {activo && <motion.span className="nav-indicador-activo" layoutId="nav-indicador-activo" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                  <Icono className="nav-icon" aria-hidden="true" />
                  <span className="nav-texto">{item.label}</span>
                </button>
              );
            })}
          </div>

          {enPortada ? (
            <button
              type="button"
              aria-label="Entrar a la experiencia"
              onClick={onEntrar}
              className="nav-entrar"
            >
              {NAVEGACION.entrar} <span aria-hidden="true">→</span>
            </button>
          ) : null}
        </div>
      </motion.nav>
      <AnimatePresence initial={false}>
        {faseCortina && (
          <motion.div
            key="transicion-seccion"
            className="nav-transicion-overlay"
            initial={{ opacity: 0, backgroundColor: '#343044' }}
            animate={faseCortina === 'cubrir'
              ? { opacity: 1, backgroundColor: '#343044' }
              : { opacity: 0, backgroundColor: '#f7f3ee' }}
            exit={{ opacity: 0 }}
            transition={{ duration: faseCortina === 'cubrir' ? 0.28 : 0.72, ease: [0.65, 0, 0.35, 1] }}
            onAnimationComplete={finalizarCortina}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
      </>
    );
  }
);

Nav.displayName = 'Nav';
