import { describe, expect, it } from 'vitest';
import { BADGE_RULES, badgeProgress, evaluateBadges } from '../src/lib/badges';
import { emptyProgress, recordCompletion, recordLetterHeard, toggleDeed } from '../src/lib/progress';
import { LETTERS } from '../src/content/letters';

describe('badges', () => {
  it('has unique badge ids', () => {
    const ids = BADGE_RULES.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('earns nothing on an empty profile', () => {
    expect(evaluateBadges(emptyProgress())).toEqual([]);
  });

  it('awards first-star with the first star and reports it as new exactly once', () => {
    const r = recordLetterHeard(emptyProgress(), 'alif');
    expect(r.newBadges).toContain('first-star');
    expect(r.progress.badges).toContain('first-star');
    const r2 = recordLetterHeard(r.progress, 'ba');
    expect(r2.newBadges).not.toContain('first-star');
  });

  it('awards alphabet-hero after hearing all 28 letters', () => {
    expect(LETTERS).toHaveLength(28);
    let p = emptyProgress();
    const earned: string[] = [];
    for (const l of LETTERS) {
      const r = recordLetterHeard(p, l.id);
      earned.push(...r.newBadges);
      p = r.progress;
    }
    expect(earned).toContain('letter-explorer');
    expect(earned).toContain('alphabet-hero');
    expect(badgeProgress(p, 'alphabet-hero')).toBe(1);
  });

  it('reports partial progress', () => {
    let p = emptyProgress();
    p = recordCompletion(p, 'story', 'nuh').progress;
    expect(badgeProgress(p, 'story-lover')).toBeCloseTo(1 / 3);
  });

  it('awards guide badges', () => {
    const r = recordCompletion(emptyProgress(), 'guide', 'wudu');
    expect(r.newBadges).toContain('wudu-ready');
    expect(r.newBadges).not.toContain('salah-starter');
  });

  it('awards the 3-day deeds badge and keeps it after the streak breaks', () => {
    let p = emptyProgress();
    for (const day of ['2025-03-01', '2025-03-02', '2025-03-03']) p = toggleDeed(p, day, 'salam', ['salam', 'dua']).progress;
    expect(p.badges).toContain('deeds-3');
    p = toggleDeed(p, '2025-03-09', 'salam', ['salam', 'dua']).progress;
    expect(p.badges).toContain('deeds-3');
  });
});
