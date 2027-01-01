import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useIntroState } from './useIntroState';
import { WI_TEXT, WI_TIMINGS, type IntroScene } from './welcomeConfig';
import { SceneAwakening } from './scenes/SceneAwakening';
import { ScenePostcard } from './scenes/ScenePostcard';
import { SceneQuestion } from './scenes/SceneQuestion';
import { ScenePortal } from './scenes/ScenePortal';
import { SceneFinalMessage } from './scenes/SceneFinalMessage';
import { IntroButton } from './components/IntroButton';
import './intro.css';

interface WelcomeIntroProps {
  onStartAudio: () => void;
  preloadImages?: string[];
}

export function WelcomeIntro({ onStartAudio, preloadImages = [] }: WelcomeIntroProps) {
  const reduce = useReducedMotion();
  const { scene, visible, finish, goTo } = useIntroState();
  const audioStartedRef = useRef(false);
  const autoRef = useRef<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  const clearAuto = useCallback(() => {
    if (autoRef.current !== null) {
      window.clearTimeout(autoRef.current);
      autoRef.current = null;
    }
  }, []);

  const startAudioOnce = useCallback(() => {
    if (audioStartedRef.current) return;
    audioStartedRef.current = true;
    try {
      onStartAudio();
    } catch {
      /* no bloquear la experiencia */
    }
  }, [onStartAudio]);

  const beginLeave = useCallback(() => {
    clearAuto();
    setLeaving(true);
  }, [clearAuto]);

  const handleSkip = useCallback(() => {
    clearAuto();
    finish();
  }, [clearAuto, finish]);

  const next = useCallback((target: IntroScene) => {
    clearAuto();
    goTo(target);
  }, [clearAuto, goTo]);

  // Auto-avance solo en escena 1
  useEffect(() => {
    if (!visible || scene !== 'awakening' || leaving) return;
    clearAuto();
    autoRef.current = window.setTimeout(() => {
      goTo('postcard');
    }, WI_TIMINGS.scene1AutoAdvanceMs);
    return clearAuto;
  }, [visible, scene, leaving, clearAuto, goTo]);

  // Portal: avanza solo al mensaje final tras la animación
  useEffect(() => {
    if (!visible || scene !== 'portal' || leaving) return;
    const t = window.setTimeout(() => {
      goTo('final');
    }, reduce ? 800 : 2600);
    return () => window.clearTimeout(t);
  }, [visible, scene, leaving, goTo, reduce]);

  // Escena final: sostiene y luego disuelve
  useEffect(() => {
    if (!visible || scene !== 'final' || leaving) return;
    const t = window.setTimeout(() => {
      beginLeave();
    }, WI_TIMINGS.scene5HoldMs);
    return () => window.clearTimeout(t);
  }, [visible, scene, leaving, beginLeave]);

  // Bloquear scroll mientras la intro está visible
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  // Precarga de imágenes (portadas/álbum) mientras corre la intro
  useEffect(() => {
    if (!visible) return;
    const imgs: HTMLImageElement[] = [];
    preloadImages.filter(Boolean).slice(0, 4).forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      imgs.push(img);
    });
    return () => { imgs.length = 0; };
  }, [visible, preloadImages]);

  // Botón pregunta: gesto de usuario -> audio síncrono -> portal
  const handleQuestionAccept = useCallback(() => {
    startAudioOnce();
    next('portal');
  }, [startAudioOnce, next]);

  if (!visible || scene === 'done') return null;

  return (
    <motion.div
      className="wi-root"
      role="dialog"
      aria-label="Bienvenida"
      aria-modal="true"
      initial={reduce ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: reduce ? 0.01 : (leaving ? WI_TIMINGS.scene5FadeMs / 1000 : 0.6), ease: 'easeInOut' }}
      style={{ pointerEvents: leaving ? 'none' : 'auto' }}
      onAnimationComplete={() => { if (leaving) finish(); }}
    >
      <div className="wi-skip">
        <IntroButton onClick={handleSkip} className="wi-skip__btn">
          {WI_TEXT.skip}
        </IntroButton>
      </div>

      <div className="wi-scene-wrap" aria-live="polite">
        <AnimatePresence mode="wait">
          {scene === 'awakening' && (
            <motion.div key="awakening" className="wi-scene-shell" exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.01 : 0.6 }}>
              <SceneAwakening onContinue={() => next('postcard')} />
            </motion.div>
          )}
          {scene === 'postcard' && (
            <motion.div key="postcard" className="wi-scene-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.01 : 0.7 }}>
              <ScenePostcard onContinue={() => next('question')} />
            </motion.div>
          )}
          {scene === 'question' && (
            <motion.div key="question" className="wi-scene-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.01 : 0.7 }}>
              <SceneQuestion onAccept={handleQuestionAccept} />
            </motion.div>
          )}
          {scene === 'portal' && (
            <motion.div key="portal" className="wi-scene-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.01 : 0.8 }}>
              <ScenePortal onDone={() => next('final')} />
            </motion.div>
          )}
          {scene === 'final' && (
            <motion.div key="final" className="wi-scene-shell" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.01 : 0.8 }}>
              <SceneFinalMessage />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
