import type { StringKey } from '../i18n/strings';

export interface Region {
  id: string;
  d: string;
}

export interface ColoringPage {
  id: string;
  title: StringKey;
  regions: Region[];
  /** Extra line-art drawn on top (not fillable). */
  details?: string[];
}

const rect = (x: number, y: number, w: number, h: number, r = 0) =>
  r
    ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 -${r} ${r}h-${w - 2 * r}a${r} ${r} 0 0 1 -${r} -${r}v-${h - 2 * r}a${r} ${r} 0 0 1 ${r} -${r}z`
    : `M${x} ${y}h${w}v${h}h-${w}z`;
const circle = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 -${2 * r} 0z`;
const poly = (pts: [number, number][]) => 'M' + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L') + 'z';
const star = (cx: number, cy: number, r: number, points = 5, inner = 0.45, rot = -90) =>
  poly(
    Array.from({ length: points * 2 }, (_, i) => {
      const rad = i % 2 ? r * inner : r;
      const a = ((rot + (180 / points) * i) * Math.PI) / 180;
      return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)] as [number, number];
    }),
  );
/** Crescent opening to the right. */
const crescent = (cx: number, cy: number, r: number) => {
  const top: [number, number] = [cx + r * 0.35, cy - r * 0.94];
  const bottom: [number, number] = [cx + r * 0.35, cy + r * 0.94];
  return `M${top[0]} ${top[1]}A${r} ${r} 0 1 0 ${bottom[0]} ${bottom[1]}A${r * 0.78} ${r * 0.78} 0 1 1 ${top[0]} ${top[1]}z`;
};
const arch = (x: number, y: number, w: number, h: number) => `M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z`;

export const COLORING_PAGES: readonly ColoringPage[] = [
  {
    id: 'mosque',
    title: 'pMosque',
    regions: [
      { id: 'sky', d: rect(0, 0, 300, 300) },
      { id: 'moon', d: crescent(246, 52, 26) },
      { id: 'star1', d: star(60, 44, 14) },
      { id: 'star2', d: star(196, 30, 9) },
      { id: 'ground', d: rect(0, 252, 300, 48) },
      { id: 'minaretL', d: rect(36, 112, 26, 140) },
      { id: 'minaretR', d: rect(238, 112, 26, 140) },
      { id: 'minaretLTop', d: poly([[30, 114], [49, 72], [68, 114]]) },
      { id: 'minaretRTop', d: poly([[232, 114], [251, 72], [270, 114]]) },
      { id: 'bandL', d: rect(32, 150, 34, 12, 3) },
      { id: 'bandR', d: rect(234, 150, 34, 12, 3) },
      { id: 'dome', d: 'M86 152C86 104 120 82 150 70C180 82 214 104 214 152z' },
      { id: 'finial', d: circle(150, 58, 8) },
      { id: 'building', d: rect(76, 152, 148, 100) },
      { id: 'door', d: arch(128, 196, 44, 56) },
      { id: 'windowL', d: arch(92, 176, 22, 34) },
      { id: 'windowR', d: arch(186, 176, 22, 34) },
      { id: 'step', d: rect(116, 246, 68, 10, 3) },
    ],
    details: ['M150 70V66'],
  },
  {
    id: 'moon',
    title: 'pMoon',
    regions: [
      { id: 'sky', d: rect(0, 0, 300, 300) },
      { id: 'hill', d: 'M0 240Q80 200 160 236T300 226V300H0z' },
      { id: 'moon', d: crescent(130, 130, 84) },
      { id: 'cloud1', d: 'M150 238a24 24 0 0 1 44-10a18 18 0 0 1 30 14h-84a14 14 0 0 1 10-4z' },
      { id: 'cloud2', d: 'M24 70a18 18 0 0 1 32-8a14 14 0 0 1 24 11H18a10 10 0 0 1 6-3z' },
      { id: 's1', d: star(236, 64, 20) },
      { id: 's2', d: star(262, 150, 14) },
      { id: 's3', d: star(210, 120, 10) },
      { id: 's4', d: star(40, 200, 12) },
      { id: 's5', d: star(250, 30, 8) },
    ],
    details: ['M86 140q8-8 16 0', 'M90 166q12 10 24 2'],
  },
  {
    id: 'lantern',
    title: 'pLantern',
    regions: [
      { id: 'bg', d: rect(0, 0, 300, 300) },
      { id: 'ring', d: 'M138 30a12 12 0 1 1 24 0a12 12 0 1 1 -24 0zM144 30a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z' },
      { id: 'cap', d: poly([[110, 78], [150, 42], [190, 78]]) },
      { id: 'band', d: rect(98, 78, 104, 18, 6) },
      { id: 'body', d: 'M104 96h92l10 120H94z' },
      { id: 'glassL', d: 'M114 106h22v100h-30z' },
      { id: 'glassM', d: rect(142, 106, 16, 100) },
      { id: 'glassR', d: 'M164 106h22l8 100h-30z' },
      { id: 'flame', d: 'M150 132c-12 16-14 28-6 36 4 4 8 4 12 0 8-8 6-20-6-36z' },
      { id: 'base', d: poly([[86, 216], [214, 216], [196, 244], [104, 244]]) },
      { id: 'tassel', d: 'M142 244h16l6 30h-28z' },
      { id: 'starL', d: star(54, 80, 16) },
      { id: 'starR', d: star(250, 130, 14) },
      { id: 'starB', d: star(60, 240, 10) },
    ],
  },
  {
    id: 'pattern',
    title: 'pPattern',
    regions: [
      { id: 'bg', d: rect(0, 0, 300, 300) },
      { id: 'frame', d: rect(14, 14, 272, 272, 24) + rect(30, 30, 240, 240, 16) },
      { id: 'big', d: star(150, 150, 112, 8, 0.7654, -90) },
      { id: 'oct', d: star(150, 150, 70, 8, 0.924, -67.5) },
      { id: 'inner', d: star(150, 150, 50, 8, 0.62, -90) },
      { id: 'core', d: circle(150, 150, 18) },
      { id: 'c1', d: star(52, 52, 18, 8, 0.6) },
      { id: 'c2', d: star(248, 52, 18, 8, 0.6) },
      { id: 'c3', d: star(52, 248, 18, 8, 0.6) },
      { id: 'c4', d: star(248, 248, 18, 8, 0.6) },
    ],
  },
];

export const coloringById = (id: string) => COLORING_PAGES.find((p) => p.id === id);

export const PALETTE = [
  '#ff6b6b',
  '#ff9f43',
  '#ffd54d',
  '#7fe0b0',
  '#2ecc71',
  '#8fd3ff',
  '#3a86ff',
  '#b9a8ff',
  '#ff9fb8',
  '#a5703a',
  '#fff6df',
  '#2b3a67',
];
