import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import type { Route } from './routes';
import { speaker } from '../lib/speech';

interface Nav {
  route: Route;
  depth: number;
  push: (r: Route) => void;
  replace: (r: Route) => void;
  back: () => void;
  home: () => void;
}

const NavCtx = createContext<Nav | null>(null);

/** Back handlers registered by overlays (modals, gates, celebrations). Last registered wins. */
const backHandlers: Array<() => boolean> = [];

/** Registers a handler for the Android back button while `active`. Return true when handled. */
export function useBackHandler(active: boolean, handler: () => boolean | void) {
  const ref = useRef(handler);
  ref.current = handler;
  useEffect(() => {
    if (!active) return;
    const fn = () => ref.current() !== false;
    backHandlers.push(fn);
    return () => {
      const i = backHandlers.lastIndexOf(fn);
      if (i >= 0) backHandlers.splice(i, 1);
    };
  }, [active]);
}

function runBackHandlers(): boolean {
  for (let i = backHandlers.length - 1; i >= 0; i--) {
    if (backHandlers[i]()) return true;
  }
  return false;
}

export function NavProvider({ children }: { children: ReactNode }) {
  const [stack, setStack] = useState<Route[]>([{ name: 'home' }]);
  const stackRef = useRef(stack);
  stackRef.current = stack;
  const native = Capacitor.isNativePlatform();

  const scrollTop = () => requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }));

  const push = useCallback(
    (r: Route) => {
      speaker.stop();
      setStack((s) => [...s, r]);
      if (!native) history.pushState({ depth: stackRef.current.length + 1 }, '');
      scrollTop();
    },
    [native],
  );

  const replace = useCallback((r: Route) => {
    speaker.stop();
    setStack((s) => [...s.slice(0, -1), r]);
    scrollTop();
  }, []);

  const popInternal = useCallback(() => {
    speaker.stop();
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
    scrollTop();
  }, []);

  const back = useCallback(() => {
    if (runBackHandlers()) return;
    if (stackRef.current.length <= 1) return;
    if (!native) history.back();
    else popInternal();
  }, [native, popInternal]);

  const home = useCallback(() => {
    speaker.stop();
    const extra = stackRef.current.length - 1;
    setStack([{ name: 'home' }]);
    if (!native && extra > 0) history.go(-extra);
    scrollTop();
  }, [native]);

  // Android hardware back button.
  useEffect(() => {
    if (!native) return;
    const handle = App.addListener('backButton', () => {
      if (runBackHandlers()) return;
      if (stackRef.current.length > 1) popInternal();
      else void App.minimizeApp();
    });
    return () => {
      void handle.then((h) => h.remove());
    };
  }, [native, popInternal]);

  // Browser back button (web preview / development).
  useEffect(() => {
    if (native) return;
    history.replaceState({ depth: 1 }, '');
    const onPop = () => {
      if (runBackHandlers()) {
        history.pushState({ depth: stackRef.current.length }, '');
        return;
      }
      popInternal();
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [native, popInternal]);

  const value = useMemo<Nav>(
    () => ({ route: stack[stack.length - 1], depth: stack.length, push, replace, back, home }),
    [stack, push, replace, back, home],
  );
  return <NavCtx.Provider value={value}>{children}</NavCtx.Provider>;
}

export function useNav(): Nav {
  const v = useContext(NavCtx);
  if (!v) throw new Error('useNav outside NavProvider');
  return v;
}
