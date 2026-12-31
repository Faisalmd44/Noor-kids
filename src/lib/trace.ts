/**
 * Scoring for the finger-tracing canvas. Both inputs are equally sized boolean grids
 * (the canvas is down-sampled before scoring):
 *  - `target`: cells that belong to the letter's tracing path
 *  - `drawn`:  cells the child painted
 */
export interface TraceScore {
  /** Share of the letter path that was painted (0..1). */
  coverage: number;
  /** Share of painted cells that fall outside the allowed area (0..1). */
  spill: number;
  stars: number;
}

export function scoreTrace(
  target: ArrayLike<boolean | number>,
  drawn: ArrayLike<boolean | number>,
  allowed: ArrayLike<boolean | number> = target,
): TraceScore {
  if (target.length !== drawn.length || allowed.length !== drawn.length) {
    throw new Error('scoreTrace: grids must have the same size');
  }
  let targetCells = 0;
  let covered = 0;
  let drawnCells = 0;
  let outside = 0;
  for (let i = 0; i < target.length; i++) {
    const t = !!target[i];
    const d = !!drawn[i];
    if (t) targetCells++;
    if (d) {
      drawnCells++;
      if (t) covered++;
      if (!allowed[i]) outside++;
    }
  }
  const coverage = targetCells === 0 ? 0 : covered / targetCells;
  const spill = drawnCells === 0 ? 0 : outside / drawnCells;
  return { coverage, spill, stars: traceStars(coverage, spill) };
}

/** Generous thresholds: little hands are not precise. */
export function traceStars(coverage: number, spill: number): number {
  if (coverage < 0.35) return 0;
  if (coverage >= 0.7 && spill <= 0.35) return 3;
  if (coverage >= 0.5 && spill <= 0.6) return 2;
  return 1;
}

/** Grows a boolean grid by `radius` cells (used to build a forgiving "allowed" zone around the letter). */
export function dilate(grid: ArrayLike<boolean | number>, width: number, height: number, radius: number): boolean[] {
  const out = new Array<boolean>(width * height).fill(false);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!grid[y * width + x]) continue;
      for (let dy = -radius; dy <= radius; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= height) continue;
        for (let dx = -radius; dx <= radius; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= width) continue;
          out[yy * width + xx] = true;
        }
      }
    }
  }
  return out;
}
