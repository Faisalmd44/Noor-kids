import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';
import { loadJSON, removeKey, saveJSON } from '../lib/storage';
import { DEFAULT_SETTINGS, normalizeSettings, type Settings } from '../lib/settings';
import { emptyProgress, normalizeProgress, type Award, type Progress } from '../lib/progress';
import { dayKey } from '../lib/dates';
import { freshScreenTime, tickScreenTime, type ScreenTimeState } from '../lib/screenTime';
import { audio } from '../lib/audioService';
import { buddyClip, speechClip } from '../lib/clips';
import { setSfxEnabled } from '../lib/sfx';
import { S, type StringKey } from '../i18n/strings';
import { isRtl, type Lang, type T4 } from '../i18n/types';

export interface Celebration {
  id: number;
  stars: number;
  badges: string[];
  sticker?: string;
  message?: T4 | string;
}

interface Store {
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  progress: Progress;
  /** Applies a pure progress update and celebrates any rewards it produced. */
  award: (fn: (p: Progress) => Award, opts?: { message?: T4 | string; quiet?: boolean }) => Award;
  resetProgress: () => void;
  screenTime: ScreenTimeState;
  setScreenTime: Dispatch<SetStateAction<ScreenTimeState>>;
  celebration: Celebration | null;
  celebrate: (c: Omit<Celebration, 'id'>) => void;
  dismissCelebration: () => void;
  lang: Lang;
  /** Translate a UI string with optional {placeholders}. */
  tr: (key: StringKey, vars?: Record<string, string | number>) => string;
  /** Pick the current language from a content string. */
  l: (text: T4) => string;
  /** Speak text in the UI language (voice only, no recording). */
  speakText: (text: string) => Promise<boolean>;
  /** Noor's phrase: bundled buddy recording if present, otherwise spoken text. */
  sayBuddy: (key: StringKey, vars?: Record<string, string | number>) => Promise<boolean>;
}

const Ctx = createContext<Store | null>(null);

export const COLORING_PREFIX = 'coloring:';

function format(s: string, vars?: Record<string, string | number>) {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => normalizeSettings(loadJSON('settings', DEFAULT_SETTINGS)));
  const [progress, setProgress] = useState<Progress>(() => normalizeProgress(loadJSON('progress', null)));
  const [screenTime, setScreenTime] = useState<ScreenTimeState>(() =>
    loadJSON<ScreenTimeState>('screen-time', freshScreenTime(dayKey())),
  );
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const celebrationId = useRef(0);

  useEffect(() => void saveJSON('settings', settings), [settings]);
  useEffect(() => void saveJSON('progress', progress), [progress]);
  useEffect(() => void saveJSON('screen-time', screenTime), [screenTime]);

  // Keep engines and document direction in sync with settings.
  useEffect(() => {
    audio.enabled = settings.voiceOn;
    audio.voiceRate = settings.speechRate;
    if (!settings.voiceOn) audio.stop();
    setSfxEnabled(settings.soundFx);
    const root = document.documentElement;
    root.lang = settings.lang === 'hing' ? 'en-IN' : settings.lang;
    root.dir = isRtl(settings.lang) ? 'rtl' : 'ltr';
    root.dataset.age = settings.age;
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((s) => normalizeSettings({ ...s, ...patch }));
  }, []);

  const celebrate = useCallback((c: Omit<Celebration, 'id'>) => {
    setCelebration({ ...c, id: ++celebrationId.current });
  }, []);

  const award = useCallback(
    (fn: (p: Progress) => Award, opts?: { message?: T4 | string; quiet?: boolean }) => {
      const result = fn(progressRef.current);
      progressRef.current = result.progress;
      setProgress(result.progress);
      const rewarded = result.starsGained > 0 || result.newBadges.length > 0 || !!result.newSticker;
      if (!opts?.quiet && (rewarded || opts?.message)) {
        celebrate({
          stars: Math.max(0, result.starsGained),
          badges: result.newBadges,
          sticker: result.newSticker,
          message: opts?.message,
        });
      }
      return result;
    },
    [celebrate],
  );

  const resetProgress = useCallback(() => {
    const fresh = emptyProgress();
    progressRef.current = fresh;
    setProgress(fresh);
    try {
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const k = localStorage.key(i);
        if (k?.startsWith('noor-kids:' + COLORING_PREFIX)) localStorage.removeItem(k);
      }
    } catch {
      /* ignore */
    }
    removeKey('screen-time');
    setScreenTime(freshScreenTime(dayKey()));
  }, []);

  const lang = settings.lang;
  const tr = useCallback((key: StringKey, vars?: Record<string, string | number>) => format(S[key][lang] ?? S[key].en, vars), [lang]);
  const l = useCallback((text: T4) => text[lang] || text.en, [lang]);
  const speakText = useCallback((text: string) => audio.play(speechClip(text, lang), { id: 'ui' }), [lang]);
  const sayBuddy = useCallback(
    (key: StringKey, vars?: Record<string, string | number>) => audio.play(buddyClip(key, lang, tr(key, vars)), { id: 'buddy' }),
    [lang, tr],
  );

  const value = useMemo<Store>(
    () => ({
      settings,
      updateSettings,
      progress,
      award,
      resetProgress,
      screenTime,
      setScreenTime,
      celebration,
      celebrate,
      dismissCelebration: () => setCelebration(null),
      lang,
      tr,
      l,
      speakText,
      sayBuddy,
    }),
    [settings, updateSettings, progress, award, resetProgress, screenTime, celebration, celebrate, lang, tr, l, speakText, sayBuddy],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const v = useContext(Ctx);
  if (!v) throw new Error('useStore outside StoreProvider');
  return v;
}

/** Counts active (visible) usage time for the parental screen-time limit. */
export function useScreenTimeTicker() {
  const { setScreenTime } = useStore();
  useEffect(() => {
    let last = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const delta = (now - last) / 1000;
      last = now;
      if (document.visibilityState !== 'visible') return;
      setScreenTime((s) => tickScreenTime(s, dayKey(), delta));
    }, 15000);
    const onVis = () => (last = Date.now());
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [setScreenTime]);
}
