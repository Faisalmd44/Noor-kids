import { addDays } from './dates';

type DeedLog = { deedsByDay: Record<string, string[]> };

/** Number of consecutive days, ending today (or yesterday, if today is still empty), with at least one deed. */
export function deedStreak(p: DeedLog, today: string): number {
  const has = (d: string) => (p.deedsByDay[d]?.length ?? 0) > 0;
  let cursor = has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (has(cursor)) {
    streak++;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** Longest run of consecutive deed days ever recorded (used by badges so they are not lost later). */
export function longestDeedStreak(p: DeedLog): number {
  const days = Object.keys(p.deedsByDay)
    .filter((d) => p.deedsByDay[d].length > 0)
    .sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of days) {
    run = prev !== null && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}
