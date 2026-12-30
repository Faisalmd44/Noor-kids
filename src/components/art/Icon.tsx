import type { ReactNode } from 'react';

const INK = '#2b3a67';
const GOLD = '#ffcf4d';
const SKY = '#8fd3ff';
const MINT = '#7fe0b0';
const PINK = '#ff9fb8';
const PEACH = '#ffb88a';
const LILAC = '#b9a8ff';
const CREAM = '#fff6df';

const s = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const star5 = (cx: number, cy: number, r: number) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
};

const ICONS = {
  sun: (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1="32" y1="6" x2="32" y2="13" {...s} transform={`rotate(${a} 32 32)`} />
      ))}
      <circle cx="32" cy="32" r="14" fill={GOLD} {...s} />
      <path d="M26 33c2 3 10 3 12 0" fill="none" {...s} />
    </>
  ),
  moon: (
    <>
      <path d="M40 8a24 24 0 1 0 16 38A20 20 0 0 1 40 8z" fill={GOLD} {...s} />
      <polygon points={star5(46, 18, 6)} fill={CREAM} {...s} strokeWidth={2} />
      <path d="M22 36c2 2 6 2 8 0" fill="none" {...s} />
    </>
  ),
  star: <polygon points={star5(32, 33, 25)} fill={GOLD} {...s} />,
  plate: (
    <>
      <ellipse cx="32" cy="38" rx="24" ry="14" fill={CREAM} {...s} />
      <ellipse cx="32" cy="36" rx="14" ry="7" fill={PEACH} {...s} />
      <path d="M20 10v12M24 10v12M22 22v8M44 10c-4 4-4 12 0 14v6" fill="none" {...s} />
    </>
  ),
  plateDone: (
    <>
      <ellipse cx="32" cy="40" rx="24" ry="14" fill={CREAM} {...s} />
      <path d="M22 38l7 6 13-14" fill="none" {...s} stroke="#2e9e6b" strokeWidth={4} />
      <polygon points={star5(50, 14, 7)} fill={GOLD} {...s} strokeWidth={2} />
    </>
  ),
  doorIn: (
    <>
      <rect x="16" y="8" width="28" height="48" rx="4" fill={SKY} {...s} />
      <circle cx="38" cy="33" r="2.5" fill={INK} />
      <path d="M54 32H46M50 27l-5 5 5 5" fill="none" {...s} />
    </>
  ),
  doorOut: (
    <>
      <rect x="10" y="8" width="28" height="48" rx="4" fill={MINT} {...s} />
      <circle cx="32" cy="33" r="2.5" fill={INK} />
      <path d="M44 32h12M51 27l5 5-5 5" fill="none" {...s} />
    </>
  ),
  car: (
    <>
      <path d="M8 40v-8l6-12h28l10 12h4v8z" fill={PEACH} {...s} />
      <path d="M18 22h10v10H13zM32 22h8l7 10H32z" fill={CREAM} {...s} strokeWidth={2.5} />
      <circle cx="20" cy="42" r="6" fill={INK} />
      <circle cx="46" cy="42" r="6" fill={INK} />
      <circle cx="20" cy="42" r="2" fill={CREAM} />
      <circle cx="46" cy="42" r="2" fill={CREAM} />
    </>
  ),
  houseOut: (
    <>
      <path d="M8 30L30 12l22 18v24H8z" fill={PINK} {...s} />
      <rect x="22" y="36" width="12" height="18" rx="2" fill={CREAM} {...s} />
      <path d="M44 46h14M53 41l5 5-5 5" fill="none" {...s} />
    </>
  ),
  mosque: (
    <>
      <path d="M18 34c0-10 6-16 14-20 8 4 14 10 14 20z" fill={MINT} {...s} />
      <path d="M32 6v8" {...s} />
      <path d="M32 4a3 3 0 1 0 3 4" fill="none" {...s} strokeWidth={2} />
      <rect x="12" y="34" width="40" height="22" rx="2" fill={CREAM} {...s} />
      <path d="M27 56V46a5 5 0 0 1 10 0v10" fill={SKY} {...s} />
      <rect x="4" y="22" width="6" height="34" rx="2" fill={GOLD} {...s} />
      <rect x="54" y="22" width="6" height="34" rx="2" fill={GOLD} {...s} />
    </>
  ),
  book: (
    <>
      <path d="M32 16c-6-4-14-5-22-4v38c8-1 16 0 22 4 6-4 14-5 22-4V12c-8-1-16 0-22 4z" fill={LILAC} {...s} />
      <path d="M32 16v38" {...s} />
      <path d="M16 22h10M16 29h10M38 22h10M38 29h10" {...s} strokeWidth={2.5} />
    </>
  ),
  quran: (
    <>
      <path d="M12 48l20-8 20 8-20 8z" fill={PEACH} {...s} />
      <path d="M32 40l-16-24h32z" fill="#3fa37a" {...s} />
      <path d="M32 18l-8 12h16z" fill={GOLD} {...s} strokeWidth={2} />
      <path d="M22 40l10 12 10-12" fill="none" {...s} />
    </>
  ),
  heart: <path d="M32 54S8 40 8 23c0-8 6-13 12-13 5 0 9 3 12 7 3-4 7-7 12-7 6 0 12 5 12 13 0 17-24 31-24 31z" fill={PINK} {...s} />,
  sparkle: (
    <>
      <path d="M28 6c2 12 6 16 18 18-12 2-16 6-18 18-2-12-6-16-18-18 12-2 16-6 18-18z" fill={GOLD} {...s} />
      <path d="M48 38c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9z" fill={SKY} {...s} strokeWidth={2.5} />
    </>
  ),
  salam: (
    <>
      <path d="M8 12h40a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H26l-10 10v-10h-8a6 6 0 0 1-6-6V18a6 6 0 0 1 6-6z" fill={MINT} {...s} />
      <path d="M16 26c3 4 7 4 10 0M30 26c3 4 7 4 10 0" fill="none" {...s} />
    </>
  ),
  family: (
    <>
      <circle cx="20" cy="16" r="7" fill={PEACH} {...s} />
      <circle cx="44" cy="16" r="7" fill={PEACH} {...s} />
      <circle cx="32" cy="34" r="5" fill={PEACH} {...s} />
      <path d="M8 56c0-12 4-26 12-26s10 8 10 8M56 56c0-12-4-26-12-26s-10 8-10 8" fill={SKY} {...s} />
      <path d="M24 58c0-8 3-14 8-14s8 6 8 14" fill={GOLD} {...s} />
    </>
  ),
  shield: (
    <>
      <path d="M32 6l20 8v16c0 14-10 22-20 28C22 52 12 44 12 30V14z" fill={SKY} {...s} />
      <path d="M22 31l7 7 13-14" fill="none" {...s} strokeWidth={4} />
    </>
  ),
  gift: (
    <>
      <rect x="10" y="26" width="44" height="30" rx="3" fill={PINK} {...s} />
      <rect x="6" y="18" width="52" height="10" rx="3" fill={GOLD} {...s} />
      <path d="M32 18v38" {...s} />
      <path d="M32 18c-4-10-16-10-14-2 2 4 14 2 14 2zM32 18c4-10 16-10 14-2-2 4-14 2-14 2z" fill={CREAM} {...s} />
    </>
  ),
  hand: (
    <>
      <path d="M20 58c-6-6-10-14-10-22v-6a4 4 0 0 1 8 0v6V12a4 4 0 0 1 8 0v18V8a4 4 0 0 1 8 0v22V12a4 4 0 0 1 8 0v20-12a4 4 0 0 1 8 0v18c0 10-4 16-8 20z" fill={PEACH} {...s} />
    </>
  ),
  hands: (
    <>
      <path d="M30 58c-10-4-18-12-18-24l2-16a3 3 0 0 1 6 0l2 14 8 6z" fill={PEACH} {...s} />
      <path d="M34 58c10-4 18-12 18-24l-2-16a3 3 0 0 0-6 0l-2 14-8 6z" fill={PEACH} {...s} />
      <path d="M32 6v8M24 10l3 5M40 10l-3 5" {...s} stroke={GOLD} strokeWidth={3.5} />
    </>
  ),
  drop: (
    <>
      <path d="M32 6C24 20 14 30 14 40a18 18 0 0 0 36 0c0-10-10-20-18-34z" fill={SKY} {...s} />
      <path d="M24 40a8 8 0 0 0 8 8" fill="none" stroke={CREAM} strokeWidth={4} strokeLinecap="round" />
    </>
  ),
  paw: (
    <>
      <ellipse cx="32" cy="42" rx="13" ry="11" fill={PEACH} {...s} />
      <circle cx="16" cy="26" r="6" fill={PEACH} {...s} />
      <circle cx="26" cy="16" r="6" fill={PEACH} {...s} />
      <circle cx="40" cy="16" r="6" fill={PEACH} {...s} />
      <circle cx="50" cy="26" r="6" fill={PEACH} {...s} />
    </>
  ),
  smile: (
    <>
      <circle cx="32" cy="32" r="24" fill={GOLD} {...s} />
      <path d="M22 26c2-3 5-3 7 0M35 26c2-3 5-3 7 0" fill="none" {...s} />
      <path d="M20 36c5 10 19 10 24 0" fill={CREAM} {...s} />
      <circle cx="17" cy="35" r="3" fill={PINK} />
      <circle cx="47" cy="35" r="3" fill={PINK} />
    </>
  ),
  letters: (
    <>
      <rect x="6" y="10" width="52" height="44" rx="12" fill={CREAM} {...s} />
      <text x="32" y="44" textAnchor="middle" fontSize="30" fontFamily="Amiri, serif" fontWeight="700" fill={INK}>
        ا ب
      </text>
    </>
  ),
  stories: (
    <>
      <path d="M8 14h20a6 6 0 0 1 4 2 6 6 0 0 1 4-2h20v38H36a6 6 0 0 0-4 2 6 6 0 0 0-4-2H8z" fill={PEACH} {...s} />
      <path d="M32 16v38" {...s} />
      <path d="M18 30a6 6 0 1 0 6-8 5 5 0 0 1-6 8z" fill={GOLD} {...s} strokeWidth={2} />
      <polygon points={star5(46, 30, 6)} fill={GOLD} {...s} strokeWidth={2} />
    </>
  ),
  guide: (
    <>
      <rect x="8" y="44" width="48" height="12" rx="3" fill={MINT} {...s} />
      <path d="M14 50h36" stroke={CREAM} strokeWidth={3} strokeDasharray="4 4" />
      <path d="M32 6C26 16 20 22 20 28a12 12 0 0 0 24 0c0-6-6-12-12-22z" fill={SKY} {...s} />
    </>
  ),
  gamepad: (
    <>
      <path d="M16 18h32c8 0 12 8 12 20s-4 16-8 16-8-8-12-8H24c-4 0-8 8-12 8s-8-4-8-16 4-20 12-20z" fill={LILAC} {...s} />
      <path d="M18 30v10M13 35h10" {...s} />
      <circle cx="44" cy="31" r="3" fill={PINK} {...s} strokeWidth={2} />
      <circle cx="50" cy="38" r="3" fill={GOLD} {...s} strokeWidth={2} />
    </>
  ),
  brush: (
    <>
      <path d="M44 6l14 14-24 24-14-14z" fill={GOLD} {...s} />
      <path d="M20 30l14 14-6 6c-4 4-12 6-20 6 0-8 2-16 6-20z" fill={PINK} {...s} />
      <circle cx="50" cy="50" r="6" fill={SKY} {...s} />
    </>
  ),
  deeds: (
    <>
      <rect x="10" y="8" width="44" height="50" rx="8" fill={CREAM} {...s} />
      <path d="M18 22l4 4 8-8M18 38l4 4 8-8" fill="none" {...s} stroke="#2e9e6b" />
      <path d="M36 22h10M36 38h10" {...s} />
      <polygon points={star5(48, 52, 8)} fill={GOLD} {...s} strokeWidth={2} />
    </>
  ),
  bedtime: (
    <>
      <path d="M36 8a22 22 0 1 0 20 32A18 18 0 0 1 36 8z" fill={LILAC} {...s} />
      <path d="M22 34c2 2 5 2 7 0" fill="none" {...s} />
      <path d="M46 10h8l-8 8h8" fill="none" {...s} strokeWidth={2.5} />
    </>
  ),
  calendar: (
    <>
      <rect x="8" y="12" width="48" height="44" rx="8" fill={CREAM} {...s} />
      <path d="M8 24h48" {...s} />
      <path d="M20 8v8M44 8v8" {...s} />
      <path d="M38 30a10 10 0 1 0 6 16 8 8 0 0 1-6-16z" fill={GOLD} {...s} strokeWidth={2.5} />
    </>
  ),
  trophy: (
    <>
      <path d="M18 8h28v14a14 14 0 0 1-28 0z" fill={GOLD} {...s} />
      <path d="M18 14H8c0 8 4 12 10 12M46 14h10c0 8-4 12-10 12" fill="none" {...s} />
      <path d="M32 36v10M22 56h20l-3-10H25z" fill={PEACH} {...s} />
      <polygon points={star5(32, 20, 6)} fill={CREAM} {...s} strokeWidth={2} />
    </>
  ),
  gear: (
    <>
      <path
        d="M28 6h8l2 7 6 3 7-3 5 6-4 6 1 7 7 3v8l-7 2-3 6 3 7-6 5-6-4-7 1-3 7h-8l-2-7-6-3-7 3-5-6 4-6-1-7-7-3v-8l7-2 3-6-3-7 6-5 6 4 7-1z"
        fill={SKY}
        {...s}
        strokeWidth={2.5}
      />
      <circle cx="32" cy="32" r="9" fill={CREAM} {...s} />
    </>
  ),
  lantern: (
    <>
      <path d="M32 4v6" {...s} />
      <circle cx="32" cy="4" r="3" fill="none" {...s} strokeWidth={2} />
      <path d="M22 16h20l-4-6H26z" fill={GOLD} {...s} />
      <path d="M20 16h24l2 30H18z" fill="#ffe8a3" {...s} />
      <path d="M32 16v30M24 16l-2 30M40 16l2 30" {...s} strokeWidth={2} />
      <path d="M16 46h32l-4 8H20z" fill={GOLD} {...s} />
      <path d="M32 26c-3 4-3 8 0 10 3-2 3-6 0-10z" fill="#ff9f43" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 48, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      {ICONS[name]}
    </svg>
  );
}

export { star5 };

/** Places an icon inside another SVG (e.g. a story scene). */
export function IconAt({ name, x, y, size }: { name: IconName; x: number; y: number; size: number }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 64 64" overflow="visible">
      {ICONS[name]}
    </svg>
  );
}
