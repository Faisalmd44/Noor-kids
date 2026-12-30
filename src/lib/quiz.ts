export type AgeGroup = 'little' | 'young';

export interface QuizResult {
  correct: number;
  total: number;
  percent: number;
  stars: number;
}

/** Finishing always earns at least one star; 60%+ earns two; 90%+ earns three. */
export function starsForPercent(percent: number): number {
  if (!Number.isFinite(percent) || percent < 0) return 1;
  if (percent >= 90) return 3;
  if (percent >= 60) return 2;
  return 1;
}

export interface Scorable {
  id: string;
  answerId: string;
}

export function scoreQuiz(questions: readonly Scorable[], answers: Readonly<Record<string, string | undefined>>): QuizResult {
  const total = questions.length;
  const correct = questions.filter((q) => answers[q.id] === q.answerId).length;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  return { correct, total, percent, stars: total === 0 ? 0 : starsForPercent(percent) };
}

/** Deterministic PRNG (mulberry32) so games can be reproduced in tests. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: readonly T[], rand: () => number = Math.random): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export interface AgedQuestion {
  ages: readonly AgeGroup[];
}

/** Picks up to `count` questions suitable for the age group, in random order. */
export function pickQuestions<Q extends AgedQuestion>(
  bank: readonly Q[],
  age: AgeGroup,
  count: number,
  rand: () => number = Math.random,
): Q[] {
  return shuffle(
    bank.filter((q) => q.ages.includes(age)),
    rand,
  ).slice(0, Math.max(0, count));
}

/** Builds a multiple-choice option list: the answer plus `n - 1` distinct distractors, shuffled. */
export function buildOptions<T>(answer: T, pool: readonly T[], n: number, rand: () => number = Math.random): T[] {
  const distractors = shuffle(
    pool.filter((x) => x !== answer),
    rand,
  ).slice(0, Math.max(0, n - 1));
  return shuffle([answer, ...distractors], rand);
}
