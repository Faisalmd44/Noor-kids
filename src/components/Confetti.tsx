import { useMemo } from 'react';

const COLORS = ['#ffcf4d', '#ff9fb8', '#7fe0b0', '#8fd3ff', '#b9a8ff', '#ffb88a'];

/** Lightweight CSS confetti of stars, moons and dots. */
export function Confetti({ pieces = 40, seed = 0 }: { pieces?: number; seed?: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => {
        const r = (n: number) => {
          const x = Math.sin((i + 1) * 9301 + seed * 49297 + n * 233) * 10000;
          return x - Math.floor(x);
        };
        return {
          left: r(1) * 100,
          delay: r(2) * 0.6,
          dur: 1.8 + r(3) * 1.4,
          dx: (r(4) - 0.5) * 160,
          rot: (r(5) - 0.5) * 900,
          size: 10 + r(6) * 14,
          color: COLORS[i % COLORS.length],
          kind: i % 3,
        };
      }),
    [pieces, seed],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" aria-hidden="true">
      {items.map((it, i) => (
        <span
          key={i}
          className="absolute top-0"
          style={{
            left: `${it.left}%`,
            width: it.size,
            height: it.size,
            animation: `confetti-fall ${it.dur}s ${it.delay}s cubic-bezier(.2,.6,.4,1) forwards`,
            ['--dx' as string]: `${it.dx}px`,
            ['--rot' as string]: `${it.rot}deg`,
          }}
        >
          <svg viewBox="0 0 20 20" width={it.size} height={it.size}>
            {it.kind === 0 && <path d="M10 1l2.6 5.6 6 .8-4.4 4.2 1.1 6L10 14.7 4.7 17.6l1.1-6L1.4 7.4l6-.8z" fill={it.color} />}
            {it.kind === 1 && <path d="M13 2a8 8 0 1 0 5 13A7 7 0 0 1 13 2z" fill={it.color} />}
            {it.kind === 2 && <circle cx="10" cy="10" r="6" fill={it.color} />}
          </svg>
        </span>
      ))}
    </div>
  );
}
