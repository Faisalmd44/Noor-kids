import type { Progress } from './progress';
import { longestDeedStreak } from './streak';

export type BadgeId =
  | 'first-star'
  | 'letter-explorer'
  | 'alphabet-hero'
  | 'little-scribe'
  | 'tracing-champion'
  | 'quran-friend'
  | 'dua-star'
  | 'good-manners'
  | 'story-lover'
  | 'wudu-ready'
  | 'salah-starter'
  | 'quiz-whiz'
  | 'game-master'
  | 'little-artist'
  | 'deeds-3'
  | 'deeds-7'
  | 'stars-50'
  | 'stars-150';

export interface BadgeRule {
  id: BadgeId;
  /** Progress towards the goal, 0..1. The badge is earned at 1. */
  progress: (p: Progress) => number;
}

const ratio = (n: number, goal: number) => Math.max(0, Math.min(1, n / goal));
const tracedCount = (p: Progress) => Object.keys(p.lettersTraced).length;

export const BADGE_RULES: readonly BadgeRule[] = [
  { id: 'first-star', progress: (p) => ratio(p.stars, 1) },
  { id: 'letter-explorer', progress: (p) => ratio(p.lettersHeard.length, 10) },
  { id: 'alphabet-hero', progress: (p) => ratio(p.lettersHeard.length, 28) },
  { id: 'little-scribe', progress: (p) => ratio(tracedCount(p), 5) },
  { id: 'tracing-champion', progress: (p) => ratio(tracedCount(p), 28) },
  { id: 'quran-friend', progress: (p) => ratio(p.surah.length, 3) },
  { id: 'dua-star', progress: (p) => ratio(p.dua.length, 5) },
  { id: 'good-manners', progress: (p) => ratio(p.adab.length, 5) },
  { id: 'story-lover', progress: (p) => ratio(p.story.length, 3) },
  { id: 'wudu-ready', progress: (p) => (p.guide.includes('wudu') ? 1 : 0) },
  { id: 'salah-starter', progress: (p) => (p.guide.includes('salah') ? 1 : 0) },
  { id: 'quiz-whiz', progress: (p) => ratio(Math.max(0, ...Object.values(p.quizBest)), 100) },
  { id: 'game-master', progress: (p) => ratio(p.matchWins, 5) },
  { id: 'little-artist', progress: (p) => ratio(p.coloring.length, 2) },
  { id: 'deeds-3', progress: (p) => ratio(longestDeedStreak(p), 3) },
  { id: 'deeds-7', progress: (p) => ratio(longestDeedStreak(p), 7) },
  { id: 'stars-50', progress: (p) => ratio(p.stars, 50) },
  { id: 'stars-150', progress: (p) => ratio(p.stars, 150) },
];

/** Returns every badge id whose goal is met by this progress (already-earned ones included). */
export function evaluateBadges(p: Progress): BadgeId[] {
  return BADGE_RULES.filter((r) => r.progress(p) >= 1).map((r) => r.id);
}

export function badgeProgress(p: Progress, id: BadgeId): number {
  return BADGE_RULES.find((r) => r.id === id)?.progress(p) ?? 0;
}
