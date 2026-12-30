import { useId, type ReactNode } from 'react';
import { IconAt, star5 } from './Icon';

export type Sky = 'day' | 'sunset' | 'night' | 'storm' | 'deep';
export type Ground = 'desert' | 'grass' | 'city' | 'sea' | 'beach' | 'none';
export type Prop =
  | 'sun'
  | 'bigSun'
  | 'moon'
  | 'bigMoon'
  | 'stars'
  | 'bigStar'
  | 'cloud'
  | 'birds'
  | 'rain'
  | 'mountain'
  | 'houses'
  | 'mosque'
  | 'tent'
  | 'sheep'
  | 'camel'
  | 'palm'
  | 'tree'
  | 'ark'
  | 'boat'
  | 'waves'
  | 'whale'
  | 'bubbles'
  | 'plant'
  | 'coolFire'
  | 'flowers'
  | 'heart'
  | 'shield'
  | 'sparkles'
  | 'lantern'
  | 'book'
  | 'drops'
  | 'balloons';

export interface SceneSpec {
  sky: Sky;
  ground: Ground;
  props: Prop[];
}

const SKIES: Record<Sky, [string, string]> = {
  day: ['#9fdcff', '#eaf8ff'],
  sunset: ['#ff9f80', '#ffe3b3'],
  night: ['#16244f', '#3a4d8f'],
  storm: ['#5d6f93', '#a7b6cc'],
  deep: ['#0b2f4a', '#16607a'],
};

/** Back-to-front drawing order. */
const LAYER: Record<Prop, number> = {
  stars: 0, bigStar: 1, sun: 1, bigSun: 1, moon: 1, bigMoon: 1, cloud: 2, birds: 2, rain: 9, mountain: 3,
  houses: 5, mosque: 5, tent: 5, tree: 5, palm: 6, ark: 6, boat: 6, whale: 6, sheep: 7, camel: 7, plant: 7,
  coolFire: 7, flowers: 8, waves: 8, bubbles: 8, heart: 9, shield: 9, sparkles: 9, lantern: 9, book: 9, drops: 9, balloons: 9,
};
const BEHIND_GROUND = new Set<Prop>(['stars', 'bigStar', 'sun', 'bigSun', 'moon', 'bigMoon', 'cloud', 'birds', 'mountain']);

const INK = '#2b3a67';

function Crescent({ cx, cy, r, glow }: { cx: number; cy: number; r: number; glow?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <g>
      <mask id={`cm${id}`}>
        <rect x={cx - r * 3} y={cy - r * 3} width={r * 6} height={r * 6} fill="#fff" />
        <circle cx={cx + r * 0.45} cy={cy - r * 0.3} r={r * 0.85} fill="#000" />
      </mask>
      {glow && <circle cx={cx} cy={cy} r={r * 1.25} fill="#fff6c8" opacity="0.16" mask={`url(#cm${id})`} />}
      <circle cx={cx} cy={cy} r={r} fill="#ffe27a" mask={`url(#cm${id})`} />
    </g>
  );
}

function Sheep({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-12 8v10M10 8v10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="0" cy="0" rx="20" ry="13" fill="#fffaf0" stroke={INK} strokeWidth="2.5" />
      <circle cx="-12" cy="-8" r="7" fill="#fffaf0" stroke={INK} strokeWidth="2.5" />
      <circle cx="6" cy="-10" r="7" fill="#fffaf0" stroke={INK} strokeWidth="2.5" />
      <ellipse cx="22" cy="-4" rx="8" ry="7" fill="#5b4a3f" />
      <circle cx="24" cy="-6" r="1.4" fill="#fff" />
    </g>
  );
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0c2-24 0-44-6-62" fill="none" stroke="#a5703a" strokeWidth="8" strokeLinecap="round" />
      {[-60, -20, 20, 60, 100, 140].map((a) => (
        <path key={a} d="M-6 -62q22-14 40 4q-22-6-40-4z" fill="#3fbf7f" stroke="#2a8f5c" strokeWidth="1.5" transform={`rotate(${a} -6 -62)`} />
      ))}
      <circle cx="-8" cy="-58" r="4" fill="#a5703a" />
      <circle cx="-2" cy="-57" r="4" fill="#8c5a2c" />
    </g>
  );
}

const PROPS: Record<Prop, (night: boolean, spec: SceneSpec) => ReactNode> = {
  sun: () => (
    <g>
      <circle cx="262" cy="44" r="34" fill="#fff3a6" opacity="0.4" />
      <circle cx="262" cy="44" r="22" fill="#ffd54d" />
    </g>
  ),
  bigSun: () => (
    <g>
      <circle cx="160" cy="150" r="70" fill="#ffd27a" opacity="0.35" />
      <circle cx="160" cy="150" r="48" fill="#ffb347" />
    </g>
  ),
  moon: () => <Crescent cx={262} cy={46} r={24} glow />,
  bigMoon: () => <Crescent cx={160} cy={80} r={44} glow />,
  stars: () => (
    <g fill="#fff6c8">
      {[
        [30, 30, 4], [80, 18, 3], [120, 50, 3.5], [190, 22, 4], [220, 70, 3], [300, 26, 3.5], [60, 72, 2.5], [150, 14, 2.5], [290, 90, 2.5],
      ].map(([x, y, r], i) => (
        <polygon key={i} points={star5(x, y, r * 1.6)} className="animate-twinkle" style={{ animationDelay: `${i * 280}ms` }} />
      ))}
    </g>
  ),
  bigStar: () => (
    <g>
      <circle cx="160" cy="62" r="40" fill="#fff6c8" opacity="0.18" />
      <polygon points={star5(160, 64, 26)} fill="#fff1a1" className="animate-twinkle" />
    </g>
  ),
  cloud: (night) => (
    <g fill={night ? '#5a6aa8' : '#ffffff'} opacity={night ? 0.7 : 0.95}>
      <path d="M50 52a14 14 0 0 1 26-6 11 11 0 0 1 18 9H44a8 8 0 0 1 6-3z" />
      <path d="M180 36a12 12 0 0 1 22-5 9 9 0 0 1 15 8h-42a7 7 0 0 1 5-3z" />
    </g>
  ),
  birds: () => (
    <g fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round">
      <path d="M40 40q6-6 12 0q6-6 12 0" />
      <path d="M78 26q4-4 8 0q4-4 8 0" />
      <path d="M100 48q5-5 10 0q5-5 10 0" />
    </g>
  ),
  rain: () => (
    <g stroke="#dfeaff" strokeWidth="2" strokeLinecap="round" opacity="0.8">
      {Array.from({ length: 22 }, (_, i) => {
        const x = (i * 37) % 320;
        const y = (i * 53) % 140;
        return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 16} className="animate-rain" style={{ animationDelay: `${(i % 7) * 120}ms` }} />;
      })}
    </g>
  ),
  mountain: (night) => (
    <g>
      <path d="M190 160l60-80 70 80z" fill={night ? '#4a5a96' : '#b49bdc'} />
      <path d="M232 104l18-24 18 24-9 6-9-6-9 6z" fill="#fff" opacity="0.85" />
      <path d="M150 160l40-50 50 50z" fill={night ? '#3d4c85' : '#cdb9ef'} />
    </g>
  ),
  houses: (night) => {
    const wall = night ? '#c9a77a' : '#f6dcae';
    const win = night ? '#ffd66b' : '#8fd3ff';
    return (
      <g stroke={INK} strokeWidth="2" strokeLinejoin="round">
        <rect x="18" y="112" width="46" height="48" fill={wall} />
        <rect x="58" y="96" width="40" height="64" fill={night ? '#d9b98a' : '#ffe8c4'} />
        <rect x="96" y="120" width="44" height="40" fill={wall} />
        <path d="M104 120a14 14 0 0 1 28 0z" fill={night ? '#7bc8a4' : '#9ee6c4'} />
        {[
          [28, 124], [44, 124], [66, 108], [82, 108], [66, 128], [82, 128], [106, 134], [122, 134],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="9" height="11" rx="4.5" fill={win} strokeWidth="1.5" />
        ))}
      </g>
    );
  },
  mosque: (night) => (
    <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
      <rect x="96" y="70" width="10" height="90" fill="#ffe08a" />
      <rect x="214" y="70" width="10" height="90" fill="#ffe08a" />
      <path d="M93 72l8-14 8 14zM211 72l8-14 8 14z" fill="#7fe0b0" />
      <path d="M126 112c0-26 16-38 34-46 18 8 34 20 34 46z" fill="#7fe0b0" />
      <path d="M160 66v-12" />
      <path d="M156 50a5 5 0 1 0 7 6" fill="none" strokeWidth="1.8" />
      <rect x="116" y="112" width="88" height="48" fill={night ? '#e9d7b4' : '#fff6df'} />
      <path d="M150 160v-22a10 10 0 0 1 20 0v22z" fill={night ? '#ffd66b' : '#8fd3ff'} />
      <path d="M126 138v-10a6 6 0 0 1 12 0v10zM182 138v-10a6 6 0 0 1 12 0v10z" fill={night ? '#ffd66b' : '#8fd3ff'} />
    </g>
  ),
  tent: () => (
    <g stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
      <path d="M30 160l44-56 44 56z" fill="#ff9fb8" />
      <path d="M74 104l-14 56h28z" fill="#ffd3e0" />
      <path d="M44 160l30-40M104 160l-30-40" stroke="#e46f92" strokeWidth="2" />
    </g>
  ),
  sheep: () => (
    <g>
      <Sheep x={196} y={150} />
      <Sheep x={248} y={160} s={0.8} />
    </g>
  ),
  camel: () => (
    <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <path d="M128 160v-30M140 160v-28M184 160v-28M196 160v-30" fill="none" />
      <path d="M120 132c0-14 10-20 20-16 6-18 22-18 28 0 6-10 18-8 24 0 8 2 10 10 10 16H120z" fill="#e8b874" />
      <path d="M200 122c6-6 8-18 8-26 0-6 4-10 10-10h8c4 0 6 4 4 6l-6 2c-2 8-2 20-10 30" fill="#e8b874" />
      <circle cx="220" cy="92" r="1.8" fill={INK} />
      <path d="M156 116h20" stroke="#d24f6a" strokeWidth="5" />
    </g>
  ),
  palm: () => <Palm x={272} y={164} />,
  tree: (_n, spec) => (
    <g stroke={INK} strokeWidth="2.2" transform={spec.props.includes('houses') ? 'translate(150 0)' : undefined}>
      <path d="M44 162v-44" stroke="#a5703a" strokeWidth="8" strokeLinecap="round" />
      <circle cx="44" cy="100" r="26" fill="#5fd08f" />
      <circle cx="30" cy="112" r="14" fill="#5fd08f" />
      <circle cx="60" cy="112" r="14" fill="#5fd08f" />
      <circle cx="36" cy="96" r="4" fill="#ff8fa3" stroke="none" />
      <circle cx="54" cy="104" r="4" fill="#ff8fa3" stroke="none" />
    </g>
  ),
  ark: () => (
    <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round">
      <rect x="120" y="92" width="80" height="34" rx="4" fill="#f2c98a" />
      <path d="M112 94h96l-12-16h-72z" fill="#c9824a" />
      <rect x="134" y="102" width="12" height="10" rx="2" fill="#fff6df" />
      <rect x="154" y="102" width="12" height="10" rx="2" fill="#fff6df" />
      <rect x="174" y="102" width="12" height="10" rx="2" fill="#fff6df" />
      <path d="M76 124h168l-20 30H96z" fill="#a8683a" />
      <path d="M90 136h140" stroke="#7d4a26" strokeWidth="2" />
      <circle cx="140" cy="88" r="5" fill="#fffaf0" stroke="none" />
      <path d="M186 86l4-8 4 8" fill="#e8b874" stroke="none" />
    </g>
  ),
  boat: () => (
    <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round">
      <path d="M160 60v66" />
      <path d="M162 64l40 52h-40z" fill="#fff6df" />
      <path d="M158 72l-30 44h30z" fill="#ffd3e0" />
      <path d="M112 126h96l-14 20h-68z" fill="#c9824a" />
    </g>
  ),
  waves: (night) => (
    <g fill="none" stroke={night ? '#9ec9ff' : '#ffffff'} strokeWidth="3" strokeLinecap="round" opacity="0.85">
      <path d="M0 166q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" className="animate-wave" />
      <path d="M-20 184q20-10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0 40 0" className="animate-wave [animation-delay:700ms]" />
    </g>
  ),
  whale: () => (
    <g stroke={INK} strokeWidth="2.4" strokeLinejoin="round">
      <path d="M80 130c0-30 30-50 70-50 44 0 72 22 76 46l26-22c4 8 4 26-4 34 8 6 8 18 4 22l-26-14c-12 20-40 30-76 30-40 0-70-16-70-46z" fill="#6cb6ff" />
      <path d="M86 142c20 18 90 22 136 0-10 20-40 30-76 30-30 0-52-10-60-30z" fill="#d7eeff" />
      <circle cx="116" cy="118" r="5" fill={INK} />
      <circle cx="117.5" cy="116.5" r="1.6" fill="#fff" stroke="none" />
      <path d="M100 136q10 6 22 2" fill="none" />
      <path d="M150 80c-2-10 2-18 8-22M150 80c2-10 10-14 18-14" fill="none" stroke="#bfe8ff" strokeWidth="3" />
    </g>
  ),
  bubbles: () => (
    <g fill="none" stroke="#bfe8ff" strokeWidth="2">
      {[
        [60, 140, 6], [72, 110, 4], [58, 84, 5], [250, 120, 5], [262, 90, 3.5], [240, 60, 4.5],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className="animate-rise" style={{ animationDelay: `${i * 400}ms` }} />
      ))}
    </g>
  ),
  plant: () => (
    <g stroke="#2a8f5c" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M60 162c10-30 30-50 60-60" fill="none" strokeWidth="4" />
      <path d="M78 130c-14-4-24 4-26 16 12 2 24-4 26-16z" fill="#5fd08f" />
      <path d="M96 112c-6-14 0-26 14-28 4 12-2 24-14 28z" fill="#5fd08f" />
      <path d="M112 104c10-10 24-10 32 0-10 8-22 8-32 0z" fill="#5fd08f" />
      <ellipse cx="88" cy="146" rx="12" ry="9" fill="#ffe08a" />
    </g>
  ),
  coolFire: () => (
    <g>
      <path d="M160 70c-20 24-36 40-36 62a36 36 0 0 0 72 0c0-22-16-38-36-62z" fill="#a9e4ff" opacity="0.9" />
      <path d="M160 96c-10 14-18 22-18 34a18 18 0 0 0 36 0c0-12-8-20-18-34z" fill="#e8f7ff" />
      {[
        [118, 90], [204, 96], [140, 60], [186, 66],
      ].map(([x, y], i) => (
        <polygon key={i} points={star5(x, y, 6)} fill="#fff1a1" className="animate-twinkle" style={{ animationDelay: `${i * 300}ms` }} />
      ))}
    </g>
  ),
  flowers: () => (
    <g>
      {[30, 70, 110, 210, 250, 290].map((x, i) => (
        <g key={x} transform={`translate(${x} ${168 - (i % 2) * 6})`}>
          <path d="M0 0v16" stroke="#2a8f5c" strokeWidth="3" />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-7" rx="5" ry="7" fill={['#ff9fb8', '#ffd54d', '#b9a8ff'][i % 3]} transform={`rotate(${a})`} />
          ))}
          <circle r="4" fill="#fff3a6" />
        </g>
      ))}
    </g>
  ),
  heart: () => (
    <g className="animate-float">
      <IconAt name="heart" x={136} y={30} size={48} />
    </g>
  ),
  shield: () => (
    <g className="animate-float">
      <IconAt name="shield" x={60} y={40} size={52} />
    </g>
  ),
  sparkles: () => (
    <g>
      <IconAt name="sparkle" x={70} y={36} size={44} />
      <polygon points={star5(140, 50, 8)} fill="#ffd54d" className="animate-twinkle" />
      <polygon points={star5(120, 86, 6)} fill="#fff1a1" className="animate-twinkle [animation-delay:500ms]" />
    </g>
  ),
  lantern: () => (
    <g className="animate-sway" style={{ transformOrigin: '60px 0px' }}>
      <path d="M60 0v20" stroke="#c98a2a" strokeWidth="2" />
      <IconAt name="lantern" x={36} y={14} size={48} />
    </g>
  ),
  book: () => <IconAt name="book" x={128} y={56} size={64} />,
  drops: () => (
    <g>
      {[
        [120, 40], [160, 70], [200, 44], [140, 104], [184, 110],
      ].map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y}c-6 10-10 14-10 20a10 10 0 0 0 20 0c0-6-4-10-10-20z`}
          fill="#8fd3ff"
          stroke={INK}
          strokeWidth="1.8"
          className="animate-float"
          style={{ animationDelay: `${i * 250}ms` }}
        />
      ))}
    </g>
  ),
  balloons: () => (
    <g stroke={INK} strokeWidth="2">
      {[
        [40, 60, '#ff9fb8'], [66, 46, '#ffd54d'], [90, 64, '#8fd3ff'],
      ].map(([x, y, c], i) => (
        <g key={i} className="animate-float" style={{ animationDelay: `${i * 300}ms` }}>
          <path d={`M${x} ${Number(y) + 18}q-4 30 4 60`} fill="none" strokeWidth="1.5" />
          <ellipse cx={x} cy={y} rx="13" ry="17" fill={String(c)} />
        </g>
      ))}
    </g>
  ),
};

function GroundShape({ ground, night }: { ground: Ground; night: boolean }) {
  switch (ground) {
    case 'desert':
      return (
        <g>
          <path d="M0 150q80-26 160-4t160-6v60H0z" fill={night ? '#b98f55' : '#f7d590'} />
          <path d="M0 172q100-24 200 0t120-4v32H0z" fill={night ? '#a17a45' : '#efc26e'} />
        </g>
      );
    case 'grass':
      return (
        <g>
          <path d="M0 150q90-24 180-2t140-6v58H0z" fill={night ? '#3f8f6a' : '#a5eab4'} />
          <path d="M0 174q110-20 220 0t100-2v28H0z" fill={night ? '#357a5a' : '#83d99a'} />
        </g>
      );
    case 'city':
      return <path d="M0 158h320v42H0z" fill={night ? '#a88b63' : '#f3dcae'} />;
    case 'sea':
      return (
        <g>
          <path d="M0 146q40-10 80 0t80 0 80 0 80 0v54H0z" fill={night ? '#2e5f9a' : '#5db7e8'} />
          <path d="M0 170q40-10 80 0t80 0 80 0 80 0v30H0z" fill={night ? '#264f82' : '#3a9fd6'} />
        </g>
      );
    case 'beach':
      return (
        <g>
          <path d="M0 150q60-10 120 0t200 0v50H0z" fill="#5db7e8" />
          <path d="M0 160q80-20 170 6 30 10 0 34H0z" fill="#f7d590" />
        </g>
      );
    default:
      return null;
  }
}

export function Scene({ spec, className = '', rounded = true }: { spec: SceneSpec; className?: string; rounded?: boolean }) {
  const id = useId().replace(/:/g, '');
  const [top, bottom] = SKIES[spec.sky];
  const night = spec.sky === 'night' || spec.sky === 'deep';
  const props = [...spec.props].sort((a, b) => LAYER[a] - LAYER[b]);
  const back = props.filter((p) => BEHIND_GROUND.has(p));
  const front = props.filter((p) => !BEHIND_GROUND.has(p));
  return (
    <svg viewBox="0 0 320 200" className={`block w-full h-auto ${rounded ? 'rounded-[28px]' : ''} ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`sky${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={bottom} />
        </linearGradient>
        <clipPath id={`clip${id}`}>
          <rect width="320" height="200" rx={rounded ? 28 : 0} />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip${id})`}>
        <rect width="320" height="200" fill={`url(#sky${id})`} />
        {back.map((p) => (
          <g key={p}>{PROPS[p](night, spec)}</g>
        ))}
        <GroundShape ground={spec.ground} night={night} />
        {front.map((p) => (
          <g key={p}>{PROPS[p](night, spec)}</g>
        ))}
      </g>
    </svg>
  );
}
