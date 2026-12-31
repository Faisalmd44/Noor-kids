import type { ReactNode } from 'react';
import { star5 } from './Icon';

export type PoseName =
  | 'stand'
  | 'takbir'
  | 'qiyam'
  | 'ruku'
  | 'sajdah'
  | 'sit'
  | 'tashahhud'
  | 'salam'
  | 'heartIntent'
  | 'washHands'
  | 'mouth'
  | 'nose'
  | 'face'
  | 'arms'
  | 'head'
  | 'ears'
  | 'feet'
  | 'dua';

const INK = '#2b3a67';
const SKIN = '#f2c29b';
const ROBE = '#7fe0b0';
const CAP = '#ffffff';
const WATER = '#8fd3ff';

const line = { stroke: INK, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' } as const;
const outline = { stroke: INK, strokeWidth: 3, strokeLinejoin: 'round' } as const;
const limb = (d: string) => (
  <>
    <path d={d} stroke={INK} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={ROBE} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);
const Head = ({ x, y }: { x: number; y: number }) => (
  <g>
    <circle cx={x} cy={y} r={14} fill={SKIN} {...outline} />
    <path d={`M${x - 14} ${y - 2}a14 14 0 0 1 28 0z`} fill={CAP} {...outline} />
  </g>
);
const Hand = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r={6} fill={SKIN} {...outline} strokeWidth={2.5} />;

function Mat() {
  return (
    <g>
      <rect x="14" y="132" width="132" height="16" rx="6" fill="#ff9fb8" {...outline} />
      <path d="M24 140h112" stroke="#fff6df" strokeWidth="3" strokeDasharray="6 5" />
    </g>
  );
}

function Drops({ pts }: { pts: [number, number][] }) {
  return (
    <g>
      {pts.map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y}c-4 7-7 10-7 14a7 7 0 0 0 14 0c0-4-3-7-7-14z`}
          fill={WATER}
          stroke={INK}
          strokeWidth="2"
          className="animate-float"
          style={{ animationDelay: `${i * 200}ms` }}
        />
      ))}
    </g>
  );
}

const Robe = ({ d }: { d: string }) => <path d={d} fill={ROBE} {...outline} />;

const POSES: Record<PoseName, ReactNode> = {
  stand: (
    <>
      <Mat />
      <Robe d="M64 56h32l6 76H58z" />
      {limb('M66 62l-6 40')}
      {limb('M94 62l6 40')}
      <Hand x={60} y={104} />
      <Hand x={100} y={104} />
      <Head x={80} y={40} />
    </>
  ),
  takbir: (
    <>
      <Mat />
      <Robe d="M64 56h32l6 76H58z" />
      {limb('M66 62l-14 4 2-26')}
      {limb('M94 62l14 4-2-26')}
      <Hand x={54} y={36} />
      <Hand x={106} y={36} />
      <Head x={80} y={40} />
    </>
  ),
  qiyam: (
    <>
      <Mat />
      <Robe d="M64 56h32l6 76H58z" />
      {limb('M66 62l-4 24 16 0')}
      {limb('M94 62l4 24-16 0')}
      <Hand x={78} y={86} />
      <Hand x={84} y={84} />
      <Head x={80} y={40} />
    </>
  ),
  ruku: (
    <>
      <Mat />
      <Robe d="M56 74h56l8 58H96l-4-38H60z" />
      {limb('M64 80l40 26')}
      <Hand x={106} y={108} />
      <Head x={46} y={80} />
    </>
  ),
  sajdah: (
    <>
      <Mat />
      <Robe d="M50 112l50-24 22 4 10 38H96z" />
      {limb('M66 108l-18 22')}
      <Hand x={48} y={128} />
      <path d="M120 130h18" {...line} strokeWidth={6} stroke={SKIN} />
      <Head x={40} y={118} />
    </>
  ),
  sit: (
    <>
      <Mat />
      <Robe d="M66 64h26l8 52 22 16H60z" />
      {limb('M70 70l-2 36 22 6')}
      <Hand x={92} y={114} />
      <Head x={80} y={48} />
    </>
  ),
  tashahhud: (
    <>
      <Mat />
      <Robe d="M66 64h26l8 52 22 16H60z" />
      {limb('M70 70l-2 36 22 6')}
      <Hand x={92} y={114} />
      <path d="M96 110v-12" stroke={SKIN} strokeWidth="5" strokeLinecap="round" />
      <path d="M96 110v-12" stroke={INK} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <Head x={80} y={48} />
      <polygon points={star5(110, 90, 6)} fill="#ffd54d" className="animate-twinkle" />
    </>
  ),
  salam: (
    <>
      <Mat />
      <Robe d="M66 64h26l8 52 22 16H60z" />
      {limb('M70 70l-2 36 22 6')}
      <Hand x={92} y={114} />
      <Head x={86} y={48} />
      <path d="M108 30q14 8 4 22M110 52l2 2 4-3" {...line} stroke="#2e9e6b" />
      <path d="M52 30q-14 8-4 22M50 52l-2 2-4-3" {...line} stroke="#2e9e6b" opacity="0.5" />
    </>
  ),
  heartIntent: (
    <>
      <path d="M80 134S30 104 30 68c0-16 12-26 24-26 10 0 20 6 26 16 6-10 16-16 26-16 12 0 24 10 24 26 0 36-50 66-50 66z" fill="#ff9fb8" {...outline} />
      <polygon points={star5(80, 80, 18)} fill="#fff3a6" {...outline} strokeWidth={2} className="animate-twinkle" />
      <polygon points={star5(132, 30, 8)} fill="#ffd54d" className="animate-twinkle [animation-delay:400ms]" />
      <polygon points={star5(26, 34, 6)} fill="#ffd54d" className="animate-twinkle [animation-delay:800ms]" />
    </>
  ),
  washHands: (
    <>
      <path d="M60 14h40v12H86v10H74V26H60z" fill="#c7d2ff" {...outline} />
      <path d="M80 38v40" stroke={WATER} strokeWidth="8" strokeLinecap="round" className="animate-pulse" />
      <path d="M40 120c-6-14-4-30 6-38l26 8c4 2 4 8 0 10l-14-2 6 24z" fill={SKIN} {...outline} />
      <path d="M120 120c6-14 4-30-6-38l-26 8c-4 2-4 8 0 10l14-2-6 24z" fill={SKIN} {...outline} />
      <Drops pts={[[56, 72], [104, 70], [80, 96]]} />
    </>
  ),
  mouth: (
    <>
      <circle cx="80" cy="80" r="56" fill={SKIN} {...outline} />
      <path d="M52 90q28 30 56 0z" fill="#c2553b" {...outline} />
      <path d="M58 92h44" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      <path d="M118 40l18 0-4 26h-10z" fill={WATER} {...outline} />
      <Drops pts={[[60, 130], [96, 132]]} />
    </>
  ),
  nose: (
    <>
      <circle cx="80" cy="80" r="56" fill={SKIN} {...outline} />
      <path d="M80 50c-4 16-14 30-14 38a8 8 0 0 0 14 4 8 8 0 0 0 14-4c0-8-10-22-14-38z" fill="#f7b58a" {...outline} />
      <Drops pts={[[46, 52], [116, 54], [80, 112]]} />
    </>
  ),
  face: (
    <>
      <ellipse cx="80" cy="82" rx="46" ry="56" fill={SKIN} {...outline} />
      <path d="M58 76q8-6 14 0M88 76q8-6 14 0" {...line} />
      <path d="M66 104q14 10 28 0" {...line} />
      <Drops pts={[[34, 40], [126, 44], [28, 100], [132, 104]]} />
    </>
  ),
  arms: (
    <>
      <path d="M20 92h80l30 -24c6-4 12 2 8 8l-24 26-14 10H20z" fill={SKIN} {...outline} />
      <circle cx="40" cy="100" r="8" fill="#f7b58a" {...outline} strokeWidth={2} />
      <path d="M34 128h90M114 120l10 8-10 8" {...line} stroke="#2e9e6b" />
      <Drops pts={[[60, 56], [94, 50], [126, 34]]} />
    </>
  ),
  head: (
    <>
      <circle cx="80" cy="96" r="44" fill={SKIN} {...outline} />
      <path d="M36 92a44 44 0 0 1 88 0" fill="#5b4a3f" {...outline} />
      <path d="M50 46c10-14 50-14 60 0l-8 10c-10-8-34-8-44 0z" fill={SKIN} {...outline} />
      <path d="M44 30q36-20 72 0M108 22l8 8-10 4" {...line} stroke="#2e9e6b" />
    </>
  ),
  ears: (
    <>
      <path d="M80 26c30 0 46 22 46 46 0 20-12 30-20 40-6 8-6 22-20 22-12 0-16-10-16-18" fill={SKIN} {...outline} />
      <path d="M86 52c12 0 20 8 20 20 0 8-6 12-10 16" {...line} />
      <path d="M40 70h30" stroke={SKIN} strokeWidth="12" strokeLinecap="round" />
      <path d="M40 70h30" {...line} strokeWidth={2} />
      <Drops pts={[[130, 120], [28, 40]]} />
    </>
  ),
  feet: (
    <>
      <path d="M40 40h30v60c0 10 10 14 26 16 20 2 34 8 34 18H40z" fill={SKIN} {...outline} />
      <path d="M100 118v12M112 120v12M122 124v8" {...line} strokeWidth={2} />
      <path d="M30 150h110" stroke={WATER} strokeWidth="6" strokeLinecap="round" />
      <Drops pts={[[96, 70], [126, 86], [20, 60]]} />
    </>
  ),
  dua: (
    <>
      <path d="M56 144v-40c0-8 4-14 10-16V36a8 8 0 0 1 16 0v40l20 4c10 2 16 10 14 22l-4 42z" fill={SKIN} {...outline} />
      <path d="M82 84v14M98 86v12" {...line} strokeWidth={2} />
      <polygon points={star5(110, 34, 12)} fill="#ffd54d" className="animate-twinkle" />
      <polygon points={star5(38, 54, 8)} fill="#fff3a6" className="animate-twinkle [animation-delay:500ms]" />
    </>
  ),
};

export function Pose({ name, className = '' }: { name: PoseName; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={`block w-full h-auto ${className}`} aria-hidden="true">
      {POSES[name]}
    </svg>
  );
}
