import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { audio } from '../lib/audioService';

interface Bedtime {
  /** Epoch ms when audio stops, or null when no timer runs. */
  endAt: number | null;
  minutesLeft: number | null;
  start: (minutes: number) => void;
  cancel: () => void;
  /** True once the timer finished: the good-night screen is showing. */
  sleeping: boolean;
  wake: () => void;
}

const Ctx = createContext<Bedtime | null>(null);

export function BedtimeProvider({ children }: { children: ReactNode }) {
  const [endAt, setEndAt] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const [sleeping, setSleeping] = useState(false);

  useEffect(() => {
    if (endAt === null) return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= endAt) {
        audio.stop();
        setEndAt(null);
        setSleeping(true);
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [endAt]);

  const start = useCallback((minutes: number) => {
    setNow(Date.now());
    setEndAt(minutes > 0 ? Date.now() + minutes * 60_000 : null);
  }, []);
  const cancel = useCallback(() => setEndAt(null), []);
  const wake = useCallback(() => setSleeping(false), []);

  const value = useMemo<Bedtime>(
    () => ({
      endAt,
      minutesLeft: endAt === null ? null : Math.max(0, Math.ceil((endAt - now) / 60_000)),
      start,
      cancel,
      sleeping,
      wake,
    }),
    [endAt, now, start, cancel, sleeping, wake],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBedtime(): Bedtime {
  const v = useContext(Ctx);
  if (!v) throw new Error('useBedtime outside BedtimeProvider');
  return v;
}
