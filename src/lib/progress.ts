import { evaluateBadges } from './badges';
import { starsForPercent } from './quiz';

export { deedStreak, longestDeedStreak } from './streak';

export type CompletionKind = 'surah' | 'dua' | 'adab' | 'story' | 'guide' | 'coloring';

export interface Progress {
  version: 1;
  /** Total stars collected. */
  stars: number;
  lettersHeard: string[];
  /** Best tracing result per letter (1–3 stars). */
  lettersTraced: Record<string, number>;
  surah: string[];
  dua: string[];
  adab: string[];
  story: string[];
  guide: string[];
  coloring: string[];
  /** Best quiz score (0–100) per quiz id. */
  quizBest: Record<string, number>;
  quizzesPlayed: number;
  matchWins: number;
  /** Deed ids ticked per local day ("YYYY-MM-DD"). */
  deedsByDay: Record<string, string[]>;
  /** Days on which every deed was completed (a sticker was awarded). */
  perfectDays: string[];
  badges: string[];
  stickers: string[];
}

export interface Award {
  progress: Progress;
  starsGained: number;
  newBadges: string[];
  newSticker?: string;
}

export const STICKERS = ['moon', 'lantern', 'star', 'mosque', 'book', 'heart', 'sun', 'gift', 'smile', 'sparkle'] as const;
export type StickerId = (typeof STICKERS)[number];

export function emptyProgress(): Progress {
  return {
    version: 1,
    stars: 0,
    lettersHeard: [],
    lettersTraced: {},
    surah: [],
    dua: [],
    adab: [],
    story: [],
    guide: [],
    coloring: [],
    quizBest: {},
    quizzesPlayed: 0,
    matchWins: 0,
    deedsByDay: {},
    perfectDays: [],
    badges: [],
    stickers: [],
  };
}

/** Accepts anything read from storage and returns a valid Progress object. */
export function normalizeProgress(raw: unknown): Progress {
  const base = emptyProgress();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<Progress>;
  const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []);
  const num = (v: unknown, d = 0): number => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : d);
  const rec = <V>(v: unknown, ok: (x: unknown) => x is V): Record<string, V> => {
    const out: Record<string, V> = {};
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      for (const [k, x] of Object.entries(v)) if (ok(x)) out[k] = x;
    }
    return out;
  };
  const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
  const isStrArr = (x: unknown): x is string[] => Array.isArray(x) && x.every((s) => typeof s === 'string');
  return {
    version: 1,
    stars: num(r.stars),
    lettersHeard: arr(r.lettersHeard),
    lettersTraced: rec(r.lettersTraced, isNum),
    surah: arr(r.surah),
    dua: arr(r.dua),
    adab: arr(r.adab),
    story: arr(r.story),
    guide: arr(r.guide),
    coloring: arr(r.coloring),
    quizBest: rec(r.quizBest, isNum),
    quizzesPlayed: num(r.quizzesPlayed),
    matchWins: num(r.matchWins),
    deedsByDay: rec(r.deedsByDay, isStrArr),
    perfectDays: arr(r.perfectDays),
    badges: arr(r.badges),
    stickers: arr(r.stickers),
  };
}

function finish(prev: Progress, next: Progress, newSticker?: string): Award {
  const newBadges = evaluateBadges(next).filter((id) => !next.badges.includes(id));
  const progress = newBadges.length ? { ...next, badges: [...next.badges, ...newBadges] } : next;
  return { progress, starsGained: progress.stars - prev.stars, newBadges, newSticker };
}

const unchanged = (p: Progress): Award => ({ progress: p, starsGained: 0, newBadges: [] });

/** First time a letter is listened to: +1 star. */
export function recordLetterHeard(p: Progress, letterId: string): Award {
  if (p.lettersHeard.includes(letterId)) return unchanged(p);
  return finish(p, { ...p, stars: p.stars + 1, lettersHeard: [...p.lettersHeard, letterId] });
}

/** Tracing result. Only improvements over the best result add stars, so replaying cannot farm stars. */
export function recordTrace(p: Progress, letterId: string, stars: number): Award {
  const s = Math.max(0, Math.min(3, Math.round(stars)));
  const best = p.lettersTraced[letterId] ?? 0;
  if (s <= best) return unchanged(p);
  return finish(p, {
    ...p,
    stars: p.stars + (s - best),
    lettersTraced: { ...p.lettersTraced, [letterId]: s },
  });
}

export const COMPLETION_STARS: Record<CompletionKind, number> = {
  surah: 3,
  dua: 2,
  adab: 1,
  story: 3,
  guide: 3,
  coloring: 2,
};

/** Marks a surah/dua/story/etc. as done. Stars are awarded once per item. */
export function recordCompletion(p: Progress, kind: CompletionKind, id: string): Award {
  if (p[kind].includes(id)) return unchanged(p);
  return finish(p, { ...p, stars: p.stars + COMPLETION_STARS[kind], [kind]: [...p[kind], id] });
}

/** Records a finished quiz. Stars are the improvement over the previous best star level. */
export function recordQuiz(p: Progress, quizId: string, percent: number): Award {
  const pct = Math.max(0, Math.min(100, Math.round(percent)));
  const prevBest = p.quizBest[quizId];
  const prevStars = prevBest === undefined ? 0 : starsForPercent(prevBest);
  const gained = Math.max(0, starsForPercent(pct) - prevStars);
  return finish(p, {
    ...p,
    stars: p.stars + gained,
    quizzesPlayed: p.quizzesPlayed + 1,
    quizBest: { ...p.quizBest, [quizId]: Math.max(pct, prevBest ?? 0) },
  });
}

/** A won matching game: +1 star each time (games are short and repeatable). */
export function recordMatchWin(p: Progress): Award {
  return finish(p, { ...p, stars: p.stars + 1, matchWins: p.matchWins + 1 });
}

/**
 * Ticks or unticks a good deed for a day. Ticking gives +1 star, unticking takes it back,
 * so toggling cannot farm stars. Completing every deed of the day awards one sticker (once per day).
 */
export function toggleDeed(p: Progress, day: string, deedId: string, allDeedIds: readonly string[]): Award {
  const today = p.deedsByDay[day] ?? [];
  const has = today.includes(deedId);
  const nextToday = has ? today.filter((d) => d !== deedId) : [...today, deedId];
  let next: Progress = {
    ...p,
    stars: Math.max(0, p.stars + (has ? -1 : 1)),
    deedsByDay: { ...p.deedsByDay, [day]: nextToday },
  };
  let newSticker: string | undefined;
  const allDone = allDeedIds.length > 0 && allDeedIds.every((id) => nextToday.includes(id));
  if (allDone && !p.perfectDays.includes(day)) {
    newSticker = STICKERS[p.stickers.length % STICKERS.length];
    next = { ...next, perfectDays: [...p.perfectDays, day], stickers: [...p.stickers, newSticker] };
  }
  const award = finish(p, next, newSticker);
  return award;
}
