import type { BadgeId } from '../lib/badges';
import { Icon, type IconName } from './art/Icon';
import { Glyph } from './art/Glyph';

export const BADGE_ICON: Record<BadgeId, IconName> = {
  'first-star': 'star',
  'letter-explorer': 'letters',
  'alphabet-hero': 'letters',
  'little-scribe': 'brush',
  'tracing-champion': 'trophy',
  'quran-friend': 'quran',
  'dua-star': 'hands',
  'good-manners': 'smile',
  'story-lover': 'stories',
  'wudu-ready': 'drop',
  'salah-starter': 'mosque',
  'quiz-whiz': 'sparkle',
  'game-master': 'gamepad',
  'little-artist': 'brush',
  'deeds-3': 'heart',
  'deeds-7': 'trophy',
  'stars-50': 'star',
  'stars-150': 'moon',
};

const MEDAL = ['#ffe08a', '#c9f2d9', '#cdeaff', '#ffd1dc', '#ddd5ff', '#ffd9bf'];

export function BadgeMedal({ id, earned = true, progress = 1, size = 88 }: { id: BadgeId; earned?: boolean; progress?: number; size?: number }) {
  const idx = Object.keys(BADGE_ICON).indexOf(id);
  const color = MEDAL[idx % MEDAL.length];
  const r = 44;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" width={size} height={size} className="absolute inset-0">
        <path d="M30 70l-8 26 14-6 8 10 6-26zM70 70l8 26-14-6-8 10-6-26z" fill={earned ? '#ff9fb8' : '#dfe3ef'} />
        <circle cx="50" cy="48" r="44" fill={earned ? color : '#eef0f6'} stroke={earned ? '#f2a93b' : '#dfe3ef'} strokeWidth="5" />
        {!earned && progress > 0 && (
          <circle
            cx="50"
            cy="48"
            r={r}
            fill="none"
            stroke="#ffcf4d"
            strokeWidth="5"
            strokeDasharray={`${c * progress} ${c}`}
            transform="rotate(-90 50 48)"
            strokeLinecap="round"
          />
        )}
      </svg>
      <div className={`absolute inset-0 grid place-items-center pb-[8%] ${earned ? '' : 'opacity-35 grayscale'}`}>
        <Icon name={BADGE_ICON[id]} size={size * 0.5} />
      </div>
      {!earned && (
        <span className="absolute right-0 bottom-1 grid h-7 w-7 place-items-center rounded-full bg-white text-ink-soft shadow">
          <Glyph name="lock" size={16} />
        </span>
      )}
    </div>
  );
}

export function Sticker({ id, size = 84, tilt = 0 }: { id: string; size?: number; tilt?: number }) {
  const icon = (['moon', 'lantern', 'star', 'mosque', 'book', 'heart', 'sun', 'gift', 'smile', 'sparkle'] as IconName[]).includes(id as IconName)
    ? (id as IconName)
    : 'star';
  return (
    <div
      className="grid place-items-center rounded-[26px] border-[5px] border-white bg-gradient-to-br from-[#fff6df] to-[#ffe9c2] shadow-[0_6px_14px_-6px_rgba(43,58,103,0.45)]"
      style={{ width: size, height: size, transform: `rotate(${tilt}deg)` }}
    >
      <Icon name={icon} size={size * 0.62} />
    </div>
  );
}
