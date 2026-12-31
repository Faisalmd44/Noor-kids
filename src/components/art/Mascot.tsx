import { useId } from 'react';
import { star5 } from './Icon';

export type Mood = 'happy' | 'cheer' | 'sleepy' | 'think';

/** Noor: a smiling crescent moon with a little lantern friend. */
export function Mascot({ mood = 'happy', size = 120, className = '' }: { mood?: Mood; size?: number; className?: string }) {
  const uid = useId().replace(/:/g, '');
  const ink = '#7a4a12';
  return (
    <svg
      viewBox="0 0 130 120"
      width={size}
      height={(size * 120) / 130}
      className={`overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`g${uid}`} cx="35%" cy="60%" r="70%">
          <stop offset="0" stopColor="#fff3b8" />
          <stop offset="0.6" stopColor="#ffd766" />
          <stop offset="1" stopColor="#f5b83d" />
        </radialGradient>
        <mask id={`m${uid}`}>
          <rect width="130" height="120" fill="#fff" />
          <circle cx="84" cy="44" r="40" fill="#000" />
        </mask>
        <filter id={`f${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <g className="animate-float">
        {/* glow */}
        <circle cx="60" cy="60" r="46" fill="#ffd766" opacity="0.45" mask={`url(#m${uid})`} filter={`url(#f${uid})`} />
        <circle cx="60" cy="60" r="46" fill={`url(#g${uid})`} mask={`url(#m${uid})`} />
        {/* craters */}
        <circle cx="26" cy="52" r="3.5" fill="#f0b443" opacity="0.6" />
        <circle cx="36" cy="96" r="4.5" fill="#f0b443" opacity="0.5" />
        <circle cx="22" cy="72" r="2.5" fill="#f0b443" opacity="0.6" />
        {/* face */}
        {mood === 'happy' && <path d="M35 64q5-6 10 0" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />}
        {mood === 'sleepy' && <path d="M35 63q5 5 10 0" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />}
        {(mood === 'cheer' || mood === 'think') && (
          <g className="animate-blink" style={{ transformOrigin: '40px 63px' }}>
            <ellipse cx="40" cy="63" rx="3.6" ry="4.6" fill={ink} />
            <circle cx="41.3" cy="61.4" r="1.4" fill="#fff" />
          </g>
        )}
        {mood === 'cheer' ? (
          <path d="M38 77q8 10 16 1z" fill="#c2553b" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
        ) : mood === 'think' ? (
          <path d="M41 80q5-2 10 0" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        ) : (
          <path d="M39 78q7 7 13 1" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        )}
        <ellipse cx="31" cy="76" rx="5" ry="3.2" fill="#ff9fb0" opacity="0.75" />
        {mood === 'sleepy' && (
          <g fill="#c7d2ff" fontFamily="Baloo 2, sans-serif" fontWeight="800">
            <text x="70" y="22" fontSize="14" className="animate-twinkle">z</text>
            <text x="82" y="12" fontSize="10" className="animate-twinkle [animation-delay:600ms]">z</text>
          </g>
        )}
      </g>
      {/* lantern */}
      <g className="animate-sway" style={{ transformOrigin: '104px 0px' }}>
        <path d="M104 0v24" stroke="#c98a2a" strokeWidth="2" />
        <circle cx="104" cy="26" r="3" fill="none" stroke="#c98a2a" strokeWidth="2" />
        <path d="M94 34h20l-4-6h-12z" fill="#e7a93a" />
        <path d="M93 34h22l2 24H91z" fill="#ffe9a8" stroke="#c98a2a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M104 34v24M98 34l-1.5 24M110 34l1.5 24" stroke="#c98a2a" strokeWidth="1.5" />
        <path d="M104 41c-3 4-3 8 0 10 3-2 3-6 0-10z" fill="#ff9f43" className="animate-flicker" style={{ transformOrigin: '104px 50px' }} />
        <path d="M90 58h28l-4 7h-20z" fill="#e7a93a" />
      </g>
      <polygon points={star5(10, 24, 6)} fill="#fff3b8" className="animate-twinkle" />
      <polygon points={star5(122, 92, 5)} fill="#fff3b8" className="animate-twinkle [animation-delay:900ms]" />
    </svg>
  );
}
