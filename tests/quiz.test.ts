import { describe, expect, it } from 'vitest';
import { buildOptions, pickQuestions, scoreQuiz, seededRandom, shuffle, starsForPercent } from '../src/lib/quiz';

describe('starsForPercent', () => {
  it('always gives at least one star for finishing', () => {
    expect(starsForPercent(0)).toBe(1);
    expect(starsForPercent(59)).toBe(1);
  });
  it('gives two stars from 60% and three from 90%', () => {
    expect(starsForPercent(60)).toBe(2);
    expect(starsForPercent(89)).toBe(2);
    expect(starsForPercent(90)).toBe(3);
    expect(starsForPercent(100)).toBe(3);
  });
  it('treats invalid input as a finished attempt', () => {
    expect(starsForPercent(Number.NaN)).toBe(1);
  });
});

describe('scoreQuiz', () => {
  const qs = [
    { id: 'a', answerId: '1' },
    { id: 'b', answerId: '2' },
    { id: 'c', answerId: '3' },
    { id: 'd', answerId: '4' },
    { id: 'e', answerId: '5' },
  ];
  it('counts correct answers and rounds the percentage', () => {
    const r = scoreQuiz(qs, { a: '1', b: '2', c: '3', d: 'x' });
    expect(r).toEqual({ correct: 3, total: 5, percent: 60, stars: 2 });
  });
  it('scores a perfect quiz with three stars', () => {
    expect(scoreQuiz(qs, { a: '1', b: '2', c: '3', d: '4', e: '5' }).stars).toBe(3);
  });
  it('handles an empty quiz without dividing by zero', () => {
    expect(scoreQuiz([], {})).toEqual({ correct: 0, total: 0, percent: 0, stars: 0 });
  });
  it('rounds thirds correctly', () => {
    expect(scoreQuiz(qs.slice(0, 3), { a: '1', b: '2' }).percent).toBe(67);
  });
});

describe('random helpers', () => {
  it('seededRandom is deterministic', () => {
    const a = seededRandom(42);
    const b = seededRandom(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it('shuffle keeps every element and does not mutate input', () => {
    const input = [1, 2, 3, 4, 5, 6];
    const out = shuffle(input, seededRandom(7));
    expect(out.slice().sort()).toEqual(input);
    expect(input).toEqual([1, 2, 3, 4, 5, 6]);
  });
  it('pickQuestions filters by age and limits the count', () => {
    const bank = [
      { id: 1, ages: ['little'] as const },
      { id: 2, ages: ['young'] as const },
      { id: 3, ages: ['little', 'young'] as const },
      { id: 4, ages: ['young'] as const },
    ];
    const little = pickQuestions(bank, 'little', 10, seededRandom(1));
    expect(little.map((q) => q.id).sort()).toEqual([1, 3]);
    expect(pickQuestions(bank, 'young', 2, seededRandom(1))).toHaveLength(2);
  });
  it('buildOptions includes the answer once with unique distractors', () => {
    const opts = buildOptions('b', ['a', 'b', 'c', 'd', 'e'], 4, seededRandom(3));
    expect(opts).toHaveLength(4);
    expect(opts.filter((o) => o === 'b')).toHaveLength(1);
    expect(new Set(opts).size).toBe(4);
  });
});
