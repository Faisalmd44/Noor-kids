import type { ReactNode } from 'react';

const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const GLYPHS = {
  back: <path d="M15 5l-7 7 7 7" {...p} strokeWidth={3} />,
  next: <path d="M9 5l7 7-7 7" {...p} strokeWidth={3} />,
  home: <path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" {...p} />,
  play: <path d="M8 5l11 7-11 7z" fill="currentColor" stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />,
  pause: (
    <>
      <rect x="6" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
      <rect x="14" y="5" width="4" height="14" rx="1.5" fill="currentColor" />
    </>
  ),
  stop: <rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor" />,
  speaker: (
    <>
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" {...p} />
    </>
  ),
  mute: (
    <>
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M16 9l5 6M21 9l-5 6" {...p} />
    </>
  ),
  turtle: (
    <>
      <path d="M4 15c0-5 3-8 7-8s7 3 7 8z" {...p} />
      <path d="M18 13h2a2 2 0 0 0 0-4" {...p} />
      <path d="M6 15v3M15 15v3" {...p} />
    </>
  ),
  repeat: <path d="M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4v1M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4v-1" {...p} />,
  replay: <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" {...p} />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" {...p} strokeWidth={3.2} />,
  close: <path d="M6 6l12 12M18 6L6 18" {...p} strokeWidth={3} />,
  lock: (
    <>
      <rect x="5" y="10" width="14" height="10" rx="2.5" {...p} />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" {...p} />
    </>
  ),
  eraser: <path d="M4 16l9-9 7 7-6 6H8zM10 20h10" {...p} />,
  undo: <path d="M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3" {...p} />,
  trash: <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" {...p} />,
  timer: (
    <>
      <circle cx="12" cy="13" r="8" {...p} />
      <path d="M12 9v4l3 2M10 2h4" {...p} />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" {...p} />
      <circle cx="12" cy="12" r="3" {...p} />
    </>
  ),
  text: <path d="M5 6h14M12 6v13M8 19h8" {...p} />,
  fill: <path d="M5 12l7-7 7 7-7 7zM19 15c1 2 2 3 2 4a2 2 0 0 1-4 0c0-1 1-2 2-4z" {...p} />,
  pencil: <path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4" {...p} />,
  gear: (
    <>
      <circle cx="12" cy="12" r="3.2" {...p} />
      <path
        d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"
        {...p}
      />
    </>
  ),
  star: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.5 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor" stroke="currentColor" strokeWidth={1.2} strokeLinejoin="round" />,
  shuffle: <path d="M3 7h4l10 10h4M17 4l3 3-3 3M3 17h4l3-3M14 10l3-3h4M17 20l3-3-3-3" {...p} />,
} satisfies Record<string, ReactNode>;

export type GlyphName = keyof typeof GLYPHS;

export function Glyph({ name, size = 24, className }: { name: GlyphName; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      {GLYPHS[name]}
    </svg>
  );
}
