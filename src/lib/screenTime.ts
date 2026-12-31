export interface ScreenTimeState {
  day: string;
  usedSec: number;
  /** Extra minutes a parent granted for today. */
  extraMin: number;
}

export function freshScreenTime(day: string): ScreenTimeState {
  return { day, usedSec: 0, extraMin: 0 };
}

/** Adds active usage. A new day resets the counter and any extension. */
export function tickScreenTime(state: ScreenTimeState, today: string, deltaSec: number): ScreenTimeState {
  const base = state.day === today ? state : freshScreenTime(today);
  const add = Number.isFinite(deltaSec) && deltaSec > 0 ? Math.min(deltaSec, 120) : 0; // cap jumps after sleep
  return { ...base, usedSec: base.usedSec + add };
}

/** `limitMin` of 0 means no limit. */
export function isOverLimit(state: ScreenTimeState, limitMin: number, today: string): boolean {
  if (limitMin <= 0 || state.day !== today) return false;
  return state.usedSec >= (limitMin + state.extraMin) * 60;
}

export function remainingMinutes(state: ScreenTimeState, limitMin: number, today: string): number | null {
  if (limitMin <= 0) return null;
  const s = state.day === today ? state : freshScreenTime(today);
  return Math.max(0, Math.ceil(((limitMin + s.extraMin) * 60 - s.usedSec) / 60));
}

export function extendScreenTime(state: ScreenTimeState, today: string, minutes: number): ScreenTimeState {
  const base = state.day === today ? state : freshScreenTime(today);
  return { ...base, extraMin: base.extraMin + Math.max(0, minutes) };
}
