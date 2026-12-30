import { describe, expect, it } from 'vitest';
import {
  deedStreak,
  emptyProgress,
  longestDeedStreak,
  normalizeProgress,
  recordCompletion,
  recordLetterHeard,
  recordMatchWin,
  recordQuiz,
  recordTrace,
  STICKERS,
  toggleDeed,
} from '../src/lib/progress';
import { addDays, dayKey } from '../src/lib/dates';

const DEEDS = ['salam', 'bismillah', 'helped', 'dua'];

describe('letters and tracing', () => {
  it('gives one star the first time a letter is heard only', () => {
    const a = recordLetterHeard(emptyProgress(), 'alif');
    expect(a.starsGained).toBe(1);
    const b = recordLetterHeard(a.progress, 'alif');
    expect(b.starsGained).toBe(0);
    expect(b.progress.lettersHeard).toEqual(['alif']);
  });

  it('only rewards tracing improvements', () => {
    let p = emptyProgress();
    let r = recordTrace(p, 'ba', 2);
    expect(r.starsGained).toBe(2);
    p = r.progress;
    r = recordTrace(p, 'ba', 1);
    expect(r.starsGained).toBe(0);
    expect(r.progress.lettersTraced.ba).toBe(2);
    r = recordTrace(p, 'ba', 3);
    expect(r.starsGained).toBe(1);
    expect(r.progress.lettersTraced.ba).toBe(3);
  });

  it('clamps tracing stars to 0..3', () => {
    const r = recordTrace(emptyProgress(), 'ta', 9);
    expect(r.progress.lettersTraced.ta).toBe(3);
    expect(recordTrace(emptyProgress(), 'ta', -2).starsGained).toBe(0);
  });
});

describe('completions', () => {
  it('awards stars once per item and kind', () => {
    const a = recordCompletion(emptyProgress(), 'surah', 'fatiha');
    expect(a.starsGained).toBe(3);
    expect(recordCompletion(a.progress, 'surah', 'fatiha').starsGained).toBe(0);
    expect(recordCompletion(a.progress, 'dua', 'fatiha').starsGained).toBe(2);
  });

  it('does not mutate the previous progress object', () => {
    const p = emptyProgress();
    recordCompletion(p, 'story', 'nuh');
    expect(p.story).toEqual([]);
    expect(p.stars).toBe(0);
  });
});

describe('quizzes and games', () => {
  it('tracks best score and plays, awarding only star improvements', () => {
    let r = recordQuiz(emptyProgress(), 'trivia', 50);
    expect(r.starsGained).toBe(1);
    r = recordQuiz(r.progress, 'trivia', 95);
    expect(r.starsGained).toBe(2);
    r = recordQuiz(r.progress, 'trivia', 70);
    expect(r.starsGained).toBe(0);
    expect(r.progress.quizBest.trivia).toBe(95);
    expect(r.progress.quizzesPlayed).toBe(3);
  });

  it('counts match wins', () => {
    const r = recordMatchWin(recordMatchWin(emptyProgress()).progress);
    expect(r.progress.matchWins).toBe(2);
    expect(r.progress.stars).toBe(2);
  });
});

describe('good deeds', () => {
  const day = '2025-03-10';

  it('ticking gives a star and unticking takes it back', () => {
    const on = toggleDeed(emptyProgress(), day, 'salam', DEEDS);
    expect(on.progress.stars).toBe(1);
    expect(on.progress.deedsByDay[day]).toEqual(['salam']);
    const off = toggleDeed(on.progress, day, 'salam', DEEDS);
    expect(off.progress.stars).toBe(0);
    expect(off.progress.deedsByDay[day]).toEqual([]);
  });

  it('awards exactly one sticker when every deed of the day is done', () => {
    let p = emptyProgress();
    let sticker: string | undefined;
    for (const d of DEEDS) {
      const r = toggleDeed(p, day, d, DEEDS);
      p = r.progress;
      sticker = r.newSticker ?? sticker;
    }
    expect(sticker).toBe(STICKERS[0]);
    expect(p.stickers).toEqual([STICKERS[0]]);
    // untick + tick again on the same day: no second sticker
    p = toggleDeed(p, day, 'salam', DEEDS).progress;
    const again = toggleDeed(p, day, 'salam', DEEDS);
    expect(again.newSticker).toBeUndefined();
    expect(again.progress.stickers).toHaveLength(1);
  });

  it('computes the current streak, allowing today to be still empty', () => {
    const today = '2025-03-10';
    const p = {
      deedsByDay: {
        '2025-03-07': ['salam'],
        '2025-03-08': ['salam'],
        '2025-03-09': ['dua'],
        '2025-03-05': ['dua'],
      },
    };
    expect(deedStreak(p, today)).toBe(3);
    expect(deedStreak({ deedsByDay: { ...p.deedsByDay, [today]: ['salam'] } }, today)).toBe(4);
    expect(deedStreak(p, '2025-03-12')).toBe(0);
  });

  it('ignores days whose deeds were all unticked', () => {
    expect(deedStreak({ deedsByDay: { '2025-03-09': [] } }, '2025-03-10')).toBe(0);
  });

  it('finds the longest streak across month boundaries', () => {
    const p = { deedsByDay: { '2025-01-30': ['a'], '2025-01-31': ['a'], '2025-02-01': ['a'], '2025-02-05': ['a'] } };
    expect(longestDeedStreak(p)).toBe(3);
  });
});

describe('dates', () => {
  it('adds days across month and year boundaries', () => {
    expect(addDays('2024-12-31', 1)).toBe('2025-01-01');
    expect(addDays('2024-03-01', -1)).toBe('2024-02-29');
    expect(dayKey(new Date(2025, 0, 5))).toBe('2025-01-05');
  });
});

describe('normalizeProgress', () => {
  it('returns an empty progress for garbage', () => {
    expect(normalizeProgress(null)).toEqual(emptyProgress());
    expect(normalizeProgress('nope')).toEqual(emptyProgress());
  });
  it('keeps valid fields and drops invalid ones', () => {
    const p = normalizeProgress({ stars: 12, dua: ['sleep', 3], lettersTraced: { alif: 2, ba: 'x' }, matchWins: -4 });
    expect(p.stars).toBe(12);
    expect(p.dua).toEqual(['sleep']);
    expect(p.lettersTraced).toEqual({ alif: 2 });
    expect(p.matchWins).toBe(0);
  });
});
