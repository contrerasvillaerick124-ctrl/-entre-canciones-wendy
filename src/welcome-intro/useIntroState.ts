import { useCallback, useMemo, useState } from 'react';
import { WI_STORAGE_KEY, type IntroScene } from './welcomeConfig';

type StorageKind = 'local' | 'session' | 'memory';

function getStorage(kind: StorageKind): Storage | null {
  try {
    if (kind === 'local') return window.localStorage;
    if (kind === 'session') return window.sessionStorage;
  } catch {
    return null;
  }
  return null;
}

function readSeen(): boolean {
  const local = getStorage('local');
  const session = getStorage('session');
  try {
    if (local?.getItem(WI_STORAGE_KEY) === '1') return true;
    if (session?.getItem(WI_STORAGE_KEY) === '1') return true;
  } catch {
    return false;
  }
  return false;
}

function writeSeen() {
  const local = getStorage('local');
  const session = getStorage('session');
  try {
    local?.setItem(WI_STORAGE_KEY, '1');
    return;
  } catch {
    /* fallback abajo */
  }
  try {
    session?.setItem(WI_STORAGE_KEY, '1');
  } catch {
    /* memoria solamente */
  }
}

function clearSeen() {
  const local = getStorage('local');
  const session = getStorage('session');
  try {
    local?.removeItem(WI_STORAGE_KEY);
  } catch {
    /* noop */
  }
  try {
    session?.removeItem(WI_STORAGE_KEY);
  } catch {
    /* noop */
  }
}

export function useIntroState() {
  const forced = useMemo(() => {
    try {
      return new URLSearchParams(window.location.search).get('intro') === '1';
    } catch {
      return false;
    }
  }, []);

  const [scene, setScene] = useState<IntroScene>(() => {
    if (forced) return 'awakening';
    return readSeen() ? 'done' : 'awakening';
  });
  const [visible, setVisible] = useState(() => (forced ? true : !readSeen()));

  const finish = useCallback(() => {
    writeSeen();
    setScene('done');
    setVisible(false);
  }, []);

  const replay = useCallback(() => {
    clearSeen();
    setScene('awakening');
    setVisible(true);
  }, []);

  const goTo = useCallback((next: IntroScene) => {
    setScene(next);
  }, []);

  return { scene, visible, forced, finish, replay, goTo, setVisible };
}