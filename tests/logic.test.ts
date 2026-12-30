import { describe, expect, it } from 'vitest';
import { dilate, scoreTrace, traceStars } from '../src/lib/trace';
import { daysUntil, specialDayFor, tabularHijri, toHijri } from '../src/lib/hijri';
import { extendScreenTime, freshScreenTime, isOverLimit, remainingMinutes, tickScreenTime } from '../src/lib/screenTime';
import { createMemoryBackend, loadJSON, saveJSON } from '../src/lib/storage';
import { normalizeSettings } from '../src/lib/settings';

describe('tracing score', () => {
  it('rewards good coverage with little spill', () => {
    const target = [1, 1, 1, 1, 0, 0, 0, 0];
    const drawn = [1, 1, 1, 0, 0, 0, 0, 0];
    const s = scoreTrace(target, drawn);
    expect(s.coverage).toBe(0.75);
    expect(s.spill).toBe(0);
    expect(s.stars).toBe(3);
  });
  it('gives no stars when barely traced', () => {
    expect(scoreTrace([1, 1, 1, 1], [1, 0, 0, 0]).stars).toBe(0);
  });
  it('lowers the stars when scribbling everywhere', () => {
    const target = [1, 1, 0, 0, 0, 0, 0, 0];
    const drawn = [1, 1, 1, 1, 1, 1, 1, 1];
    const s = scoreTrace(target, drawn);
    expect(s.coverage).toBe(1);
    expect(s.spill).toBe(0.75);
    expect(s.stars).toBe(1);
  });
  it('uses the forgiving allowed zone for spill', () => {
    const target = [0, 1, 0];
    const allowed = dilate(target, 3, 1, 1);
    expect(allowed).toEqual([true, true, true]);
    expect(scoreTrace(target, [1, 1, 1], allowed).spill).toBe(0);
  });
  it('rejects mismatched grids', () => {
    expect(() => scoreTrace([1], [1, 0])).toThrow();
  });
  it('thresholds', () => {
    expect(traceStars(0.6, 0.5)).toBe(2);
    expect(traceStars(0.4, 0)).toBe(1);
  });
});

describe('hijri', () => {
  it('matches Umm al-Qura for 1 Ramadan 1445 (11 March 2024)', () => {
    expect(toHijri(new Date(2024, 2, 11))).toEqual({ year: 1445, month: 9, day: 1 });
  });
  it('matches Umm al-Qura for Eid al-Fitr 1445 (10 April 2024)', () => {
    expect(toHijri(new Date(2024, 3, 10))).toEqual({ year: 1445, month: 10, day: 1 });
  });
  it('applies the moon-sighting offset', () => {
    expect(toHijri(new Date(2024, 2, 11), -1)).toEqual({ year: 1445, month: 8, day: 29 });
  });
  it('tabular calculation is within a day of Umm al-Qura', () => {
    const h = tabularHijri(new Date(2024, 2, 20));
    expect(h.year).toBe(1445);
    expect(h.month).toBe(9);
    expect(Math.abs(h.day - 10)).toBeLessThanOrEqual(1);
  });
  it('detects special periods with Eid taking priority', () => {
    expect(specialDayFor({ year: 1445, month: 9, day: 12 })).toBe('ramadan');
    expect(specialDayFor({ year: 1445, month: 10, day: 2 })).toBe('eid-fitr');
    expect(specialDayFor({ year: 1445, month: 10, day: 5 })).toBeNull();
    expect(specialDayFor({ year: 1445, month: 12, day: 10 })).toBe('eid-adha');
    expect(specialDayFor({ year: 1446, month: 1, day: 10 })).toBe('muharram');
  });
  it('counts days until the next special period', () => {
    expect(daysUntil('ramadan', new Date(2024, 2, 1))).toBe(10);
    expect(daysUntil('ramadan', new Date(2024, 2, 15))).toBe(0);
  });
});

describe('screen time', () => {
  const day = '2025-01-01';
  it('accumulates usage and resets on a new day', () => {
    let s = tickScreenTime(freshScreenTime(day), day, 30);
    s = tickScreenTime(s, day, 30);
    expect(s.usedSec).toBe(60);
    s = tickScreenTime(s, '2025-01-02', 10);
    expect(s).toEqual({ day: '2025-01-02', usedSec: 10, extraMin: 0 });
  });
  it('caps large jumps (device slept) and ignores negative deltas', () => {
    const s = tickScreenTime(freshScreenTime(day), day, 5000);
    expect(s.usedSec).toBe(120);
    expect(tickScreenTime(s, day, -50).usedSec).toBe(120);
  });
  it('enforces the limit and parent extensions', () => {
    let s = { day, usedSec: 15 * 60, extraMin: 0 };
    expect(isOverLimit(s, 15, day)).toBe(true);
    expect(isOverLimit(s, 0, day)).toBe(false);
    s = extendScreenTime(s, day, 10);
    expect(isOverLimit(s, 15, day)).toBe(false);
    expect(remainingMinutes(s, 15, day)).toBe(10);
    expect(remainingMinutes(s, 0, day)).toBeNull();
  });
});

describe('storage and settings', () => {
  it('round-trips JSON and survives corrupt data', () => {
    const be = createMemoryBackend();
    saveJSON('x', { a: 1 }, be);
    expect(loadJSON('x', null, be)).toEqual({ a: 1 });
    be.setItem('noor-kids:y', '{broken');
    expect(loadJSON('y', 'fallback', be)).toBe('fallback');
  });
  it('normalizes settings', () => {
    const s = normalizeSettings({ lang: 'ur', speechRate: 9, parentPin: '12a4', hijriOffset: -7, age: 'little' });
    expect(s.lang).toBe('ur');
    expect(s.speechRate).toBe(1.2);
    expect(s.parentPin).toBeNull();
    expect(s.hijriOffset).toBe(-2);
    expect(s.age).toBe('little');
  });
});
