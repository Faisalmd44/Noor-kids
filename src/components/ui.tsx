import { useEffect, useState, type ButtonHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
import { useNav, useBackHandler } from '../state/nav';
import { useStore } from '../state/store';
import { audio, type AudioState } from '../lib/audioService';
import { sfx } from '../lib/sfx';
import { Glyph, type GlyphName } from './art/Glyph';
import { Icon, type IconName } from './art/Icon';

export function useAudio(): AudioState {
  const [st, setSt] = useState(audio.getState());
  useEffect(() => audio.subscribe(setSt), []);
  return st;
}

/** Status of the audio owned by one control. */
export function useAudioFor(id: string): 'idle' | 'playing' | 'paused' {
  const st = useAudio();
  return st.id === id ? st.status : 'idle';
}

/** Stops audio when a screen unmounts. */
export function useStopOnLeave() {
  useEffect(() => () => audio.stop(), []);
}

export function StarChip({ dark = false }: { dark?: boolean }) {
  const { progress } = useStore();
  const nav = useNav();
  return (
    <button
      type="button"
      onClick={() => {
        sfx.tap();
        nav.push({ name: 'rewards' });
      }}
      className={`flex h-12 min-w-12 items-center gap-1.5 rounded-full px-3.5 font-extrabold tactile ${
        dark ? 'bg-white/10 text-gold' : 'bg-gold text-ink'
      }`}
      aria-label={`${progress.stars} stars`}
    >
      <Glyph name="star" size={22} className={dark ? 'text-gold' : 'text-white drop-shadow'} />
      <span className="text-lg tabular-nums">{progress.stars}</span>
    </button>
  );
}

export function RoundButton({
  glyph,
  label,
  onClick,
  className = '',
  size = 48,
}: {
  glyph: GlyphName;
  label: string;
  onClick: () => void;
  className?: string;
  size?: number;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`grid shrink-0 place-items-center rounded-full tactile ${className}`}
    >
      <Glyph name={glyph} size={Math.round(size * 0.5)} />
    </button>
  );
}

export function Screen({
  title,
  children,
  right,
  theme = 'day',
  accent,
  hideBack = false,
}: {
  title: string;
  children: ReactNode;
  right?: ReactNode;
  theme?: 'day' | 'night';
  accent?: string;
  hideBack?: boolean;
}) {
  const nav = useNav();
  const { tr } = useStore();
  const night = theme === 'night';
  return (
    <div className={`min-h-[100dvh] ${night ? 'bg-night-sky text-[#e9e6ff]' : 'bg-dots'}`}>
      <header
        className={`sticky top-0 z-30 safe-top safe-x pb-3 ${
          night ? 'bg-[#0f2240]/85 backdrop-blur-md' : 'bg-gradient-to-b from-night to-teal text-white shadow-[0_8px_24px_-14px_rgba(22,58,95,0.8)]'
        } rounded-b-[28px]`}
        style={accent && !night ? { backgroundImage: `linear-gradient(160deg, #163a5f 0%, #1f7a83 70%, ${accent} 160%)` } : undefined}
      >
        <div className="mx-auto flex max-w-[640px] items-center gap-3">
          {!hideBack && (
            <RoundButton
              glyph="back"
              label={tr('back')}
              onClick={() => {
                sfx.tap();
                nav.back();
              }}
              className="bg-white/15 text-white rtl:[&>svg]:rotate-180"
            />
          )}
          <h1 className="min-w-0 flex-1 truncate text-[1.35rem] font-extrabold leading-tight">{title}</h1>
          {right ?? <StarChip dark={night} />}
        </div>
      </header>
      <main className="mx-auto max-w-[640px] safe-x safe-bottom pt-4">{children}</main>
    </div>
  );
}

export function Tile({
  icon,
  label,
  sub,
  color,
  onClick,
  big = false,
  done = false,
  className = '',
  style,
}: {
  icon: IconName;
  label: string;
  sub?: string;
  color: string;
  onClick: () => void;
  big?: boolean;
  done?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={() => {
        sfx.tap();
        onClick();
      }}
      style={{ ...style, backgroundColor: color }}
      className={`relative flex flex-col items-center justify-center gap-1 overflow-hidden rounded-[28px] p-3 text-center text-ink tactile ${
        big ? 'min-h-[150px]' : 'min-h-[128px]'
      } ${className}`}
    >
      <span className="pointer-events-none absolute -top-6 -right-6 h-20 w-20 rounded-full bg-white/35" />
      <Icon name={icon} size={big ? 72 : 60} className="relative drop-shadow-sm" />
      <span className={`relative font-extrabold leading-tight ${big ? 'text-xl' : 'text-[1.05rem]'}`}>{label}</span>
      {sub && <span className="relative text-sm font-semibold text-ink-soft">{sub}</span>}
      {done && (
        <span className="absolute top-2.5 left-2.5 grid h-7 w-7 place-items-center rounded-full bg-[#2e9e6b] text-white">
          <Glyph name="check" size={16} />
        </span>
      )}
    </button>
  );
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'gold' | 'soft' | 'ghost' | 'danger' | 'night' }) {
  const styles: Record<string, string> = {
    primary: 'bg-teal text-white',
    gold: 'bg-gold text-ink',
    soft: 'bg-white text-ink',
    ghost: 'bg-transparent text-ink shadow-none',
    danger: 'bg-[#e8505b] text-white',
    night: 'bg-white/10 text-[#e9e6ff]',
  };
  return (
    <button
      type="button"
      {...rest}
      className={`inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-5 text-lg font-extrabold leading-tight disabled:opacity-40 ${
        variant === 'ghost' ? '' : 'tactile'
      } ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

/** Round play / pause button. Tap to play, tap again to pause, again to resume. */
export function AudioButton({
  id,
  onPlay,
  label,
  size = 64,
  className = '',
  dark = false,
}: {
  id: string;
  onPlay: () => void;
  label: string;
  size?: number;
  className?: string;
  dark?: boolean;
}) {
  const status = useAudioFor(id);
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={status === 'playing'}
      onClick={() => audio.toggle(id, onPlay)}
      style={{ width: size, height: size }}
      className={`relative grid shrink-0 place-items-center rounded-full tactile ${
        dark ? 'bg-[#ffcf4d]/90 text-[#0f2240]' : 'bg-gold text-ink'
      } ${className}`}
    >
      {status === 'playing' && <span className="absolute inset-0 animate-ping rounded-full bg-gold/50" />}
      <Glyph name={status === 'playing' ? 'pause' : status === 'paused' ? 'play' : 'speaker'} size={Math.round(size * 0.46)} className="relative" />
    </button>
  );
}

/**
 * Full player bar: Play/Pause, Replay and (optionally) the 0.8x Slow switch.
 * `onPlay` must start playback with the given owner `id`.
 */
export function AudioControls({
  id,
  onPlay,
  slow,
  onSlowChange,
  dark = false,
  playLabel,
  children,
}: {
  id: string;
  onPlay: () => void;
  slow?: boolean;
  onSlowChange?: (v: boolean) => void;
  dark?: boolean;
  playLabel?: string;
  children?: ReactNode;
}) {
  const { tr } = useStore();
  const status = useAudioFor(id);
  const chip = (on: boolean) =>
    `flex min-h-12 items-center gap-1.5 rounded-full px-4 font-bold transition ${
      on ? (dark ? 'bg-[#ffcf4d] text-[#0f2240]' : 'bg-teal text-white') : dark ? 'bg-white/10 text-[#e9e6ff]' : 'bg-white text-ink shadow-[0_3px_0_rgba(43,58,103,0.12)]'
    }`;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant={dark ? 'gold' : 'primary'} className="min-h-12 px-5" onClick={() => audio.toggle(id, onPlay)} aria-pressed={status === 'playing'}>
        <Glyph name={status === 'playing' ? 'pause' : 'play'} size={22} />
        {status === 'playing' ? tr('pause') : status === 'paused' ? tr('resume') : (playLabel ?? tr('play'))}
      </Button>
      <button
        type="button"
        aria-label={tr('replay')}
        onClick={() => {
          sfx.tap();
          audio.stop();
          onPlay();
        }}
        className={chip(false)}
      >
        <Glyph name="replay" size={20} /> {tr('replay')}
      </button>
      {onSlowChange && (
        <button
          type="button"
          aria-pressed={!!slow}
          onClick={() => {
            sfx.tap();
            onSlowChange(!slow);
          }}
          className={chip(!!slow)}
        >
          <Glyph name="turtle" size={20} /> {tr('slow')} 0.8×
        </button>
      )}
      {children}
    </div>
  );
}

export function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`relative h-9 w-16 shrink-0 rounded-full transition-colors ${on ? 'bg-[#2e9e6b]' : 'bg-[#c9cfe0]'}`}
    >
      <span
        className={`absolute top-1 h-7 w-7 rounded-full bg-white shadow transition-all ${on ? 'start-8' : 'start-1'}`}
      />
    </button>
  );
}

export function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  dark = false,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  dark?: boolean;
}) {
  return (
    <div className={`flex flex-wrap gap-2`}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={active}
            onClick={() => {
              sfx.tap();
              onChange(o.value);
            }}
            className={`min-h-11 rounded-full px-4 font-bold transition ${
              active
                ? dark
                  ? 'bg-gold text-[#0f2240]'
                  : 'bg-teal text-white'
                : dark
                  ? 'bg-white/10 text-[#e9e6ff]'
                  : 'bg-white text-ink shadow-[0_3px_0_rgba(43,58,103,0.12)]'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function StarRow({ count, max = 3, size = 40 }: { count: number; max?: number; size?: number }) {
  return (
    <div className="flex items-center justify-center gap-2" aria-label={`${count} / ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < count ? 'animate-pop' : ''} style={{ animationDelay: `${i * 160}ms` }}>
          <Glyph name="star" size={size} className={i < count ? 'text-gold drop-shadow-[0_3px_0_#f2a93b]' : 'text-[#dfe3ef]'} />
        </span>
      ))}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  children,
  dark = false,
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  dark?: boolean;
  label: string;
}) {
  useBackHandler(open, () => {
    onClose();
    return true;
  });
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0f2240]/55 p-3 animate-fade-in sm:items-center"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[88dvh] w-full max-w-[480px] overflow-y-auto rounded-[32px] p-5 pb-[calc(var(--sab)+20px)] animate-slide-up sm:pb-5 ${
          dark ? 'bg-[#1a2e55] text-[#e9e6ff]' : 'bg-cream text-ink'
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export function SectionTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`mb-3 mt-6 px-1 text-lg font-extrabold ${className}`}>{children}</h2>;
}

export function Card({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`rounded-[28px] bg-white p-4 shadow-[0_6px_0_rgba(43,58,103,0.08)] ${className}`} style={style}>
      {children}
    </div>
  );
}

/** Arabic text block that always renders right-to-left, with a large child-friendly size. */
export function ArabicText({ children, className = '', size = 'text-3xl' }: { children: ReactNode; className?: string; size?: string }) {
  return (
    <p dir="rtl" lang="ar" className={`arabic text-center ${size} ${className}`}>
      {children}
    </p>
  );
}
