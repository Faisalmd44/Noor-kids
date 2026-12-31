import type { Lang } from '../i18n/types';
import type { AgeGroup } from './quiz';

export interface Settings {
  lang: Lang;
  age: AgeGroup;
  childName: string;
  /** Master switch for spoken audio (letters, duas, stories, buddy). */
  voiceOn: boolean;
  /** Buddy mascot speech bubbles and spoken encouragement. */
  buddyOn: boolean;
  /** Short chimes on taps and rewards. */
  soundFx: boolean;
  /** Fallback-voice speed multiplier, 0.5 – 1.2 (recordings keep their natural pace). */
  speechRate: number;
  /** Daily screen-time limit in minutes; 0 = no limit. */
  screenLimitMin: number;
  /** Four-digit parent PIN; null means the math question gate is used. */
  parentPin: string | null;
  /** Manual Hijri adjustment for local moon sighting, -2 … +2 days. */
  hijriOffset: number;
  /** Last chosen bedtime sleep timer in minutes (0 = off). */
  bedtimeTimerMin: number;
  onboarded: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  lang: 'en',
  age: 'young',
  childName: '',
  voiceOn: true,
  buddyOn: true,
  soundFx: true,
  speechRate: 1,
  screenLimitMin: 0,
  parentPin: null,
  hijriOffset: 0,
  bedtimeTimerMin: 15,
  onboarded: false,
};

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export function normalizeSettings(raw: unknown): Settings {
  const s = { ...DEFAULT_SETTINGS };
  if (!raw || typeof raw !== 'object') return s;
  const r = raw as Partial<Settings>;
  if (r.lang === 'en' || r.lang === 'hing' || r.lang === 'hi' || r.lang === 'ur') s.lang = r.lang;
  if (r.age === 'little' || r.age === 'young') s.age = r.age;
  if (typeof r.childName === 'string') s.childName = r.childName.slice(0, 24);
  for (const k of ['voiceOn', 'buddyOn', 'soundFx', 'onboarded'] as const) if (typeof r[k] === 'boolean') s[k] = r[k];
  if (typeof r.speechRate === 'number') s.speechRate = clamp(r.speechRate, 0.5, 1.2);
  if (typeof r.screenLimitMin === 'number') s.screenLimitMin = clamp(Math.round(r.screenLimitMin), 0, 240);
  if (typeof r.parentPin === 'string' && /^\d{4}$/.test(r.parentPin)) s.parentPin = r.parentPin;
  if (typeof r.hijriOffset === 'number') s.hijriOffset = clamp(Math.round(r.hijriOffset), -2, 2);
  if (typeof r.bedtimeTimerMin === 'number') s.bedtimeTimerMin = clamp(Math.round(r.bedtimeTimerMin), 0, 60);
  return s;
}
