import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { useStore } from '../state/store';
import { useNav } from '../state/nav';
import { STORIES, storyById, type Story } from '../content/stories';
import { recordCompletion } from '../lib/progress';
import { audio } from '../lib/audioService';
import { storyClip } from '../lib/clips';
import { isRtl } from '../i18n/types';
import { sfx } from '../lib/sfx';
import { Button, RoundButton, Screen, useAudioFor, useStopOnLeave } from '../components/ui';
import { Scene } from '../components/art/Scene';
import { Glyph } from '../components/art/Glyph';
import { Mascot } from '../components/art/Mascot';

export function StoryCard({ story, onOpen, dark = false }: { story: Story; onOpen: () => void; dark?: boolean }) {
  const { l, progress } = useStore();
  const done = progress.story.includes(story.id);
  return (
    <button
      type="button"
      onClick={() => {
        sfx.tap();
        onOpen();
      }}
      className={`relative overflow-hidden rounded-[30px] p-2 text-start tactile ${dark ? 'glass-dark' : ''}`}
      style={dark ? undefined : { backgroundColor: story.color }}
    >
      <Scene spec={story.cover} className={dark ? 'opacity-90' : ''} />
      <div className="flex items-center gap-2 px-2 pt-2 pb-1">
        <p className="min-w-0 flex-1 text-lg font-extrabold leading-tight">{l(story.title)}</p>
        {done && (
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#2e9e6b] text-white">
            <Glyph name="check" size={18} />
          </span>
        )}
      </div>
    </button>
  );
}

export function Stories() {
  const { tr, settings } = useStore();
  const nav = useNav();
  const list = STORIES.filter((s) => s.ages.includes(settings.age));
  return (
    <Screen title={tr('storiesTitle')}>
      <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
        {list.map((s) => (
          <StoryCard key={s.id} story={s} onOpen={() => nav.push({ name: 'story', id: s.id })} />
        ))}
      </div>
    </Screen>
  );
}

export function StoryReader({ id, bedtime = false }: { id: string; bedtime?: boolean }) {
  const { tr, l, lang, award, settings } = useStore();
  const story = storyById(id) ?? STORIES[0];
  const total = story.pages.length + 1; // + moral page
  const [page, setPage] = useState(0);
  const [handsFree, setHandsFree] = useState(bedtime || settings.age === 'little');
  const [drag, setDrag] = useState(0);
  const status = useAudioFor('story');
  const start = useRef<{ x: number; y: number; horizontal: boolean | null } | null>(null);
  const completed = useRef(false);
  const autoToken = useRef(0);
  const rtl = isRtl(lang);
  const night = bedtime;
  useStopOnLeave();

  const isMoral = page === story.pages.length;
  const text = isMoral ? l(story.moral) : l(story.pages[page].text);

  const go = (to: number) => {
    const next = Math.max(0, Math.min(total - 1, to));
    if (next === page) return;
    sfx.flip();
    autoToken.current++;
    audio.stop();
    setPage(next);
  };

  // Completing the story = reaching the lesson page.
  useEffect(() => {
    if (isMoral && !completed.current) {
      completed.current = true;
      award((p) => recordCompletion(p, 'story', story.id), { message: story.moral });
    }
  }, [isMoral, award, story]);

  const readPage = async (auto: boolean) => {
    const my = ++autoToken.current;
    // stories/<id>/<lang>/<NN>.mp3 or moral.mp3, else the narrator voice.
    const clip = storyClip(story.id, lang, isMoral ? 'moral' : page, isMoral ? `${tr('lesson')}. ${text}` : text);
    const ok = await audio.play(clip, { id: 'story', speed: night ? 0.92 : 1 });
    if (!ok || !auto || my !== autoToken.current) return;
    if (page < total - 1) {
      await new Promise((r) => setTimeout(r, night ? 1800 : 1100));
      if (my === autoToken.current) setPage((p) => Math.min(total - 1, p + 1));
    }
  };

  // Hands-free "Read to me": read each page, then turn the page automatically.
  useEffect(() => {
    if (!handsFree) return;
    const t = window.setTimeout(() => void readPage(true), 450);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, handsFree, lang]);

  const onDown = (e: RPointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY, horizontal: null };
  };
  const onMove = (e: RPointerEvent) => {
    const s = start.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (s.horizontal === null && Math.hypot(dx, dy) > 10) s.horizontal = Math.abs(dx) > Math.abs(dy) * 1.2;
    if (s.horizontal) setDrag(dx);
  };
  const onUp = () => {
    const s = start.current;
    start.current = null;
    if (s?.horizontal && Math.abs(drag) > 60) {
      const forward = rtl ? drag > 0 : drag < 0;
      go(page + (forward ? 1 : -1));
    }
    setDrag(0);
  };

  return (
    <Screen title={l(story.title)} theme={night ? 'night' : 'day'} accent={story.color}>
      <div
        className="select-none"
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div
          key={page}
          className={`overflow-hidden rounded-[34px] p-3 animate-fade-in ${night ? 'glass-dark' : 'bg-white shadow-[0_8px_0_rgba(43,58,103,0.08)]'}`}
          style={{ transform: `translateX(${drag}px) rotate(${drag / 40}deg)`, transition: drag ? 'none' : 'transform 220ms ease' }}
        >
          {isMoral ? (
            <div className={`flex flex-col items-center rounded-[26px] px-4 py-6 text-center ${night ? 'bg-white/5' : 'bg-[#fff6c9]'}`}>
              <Mascot mood={night ? 'sleepy' : 'cheer'} size={140} />
              <p className={`mt-2 text-sm font-extrabold uppercase tracking-widest ${night ? 'text-[#ffe9a8]' : 'text-teal'}`}>{tr('lesson')}</p>
              <p className="mt-1 text-2xl font-extrabold leading-snug">{text}</p>
              <p className={`mt-3 text-xs font-semibold ${night ? 'text-white/40' : 'text-ink-soft'}`} dir="ltr">
                {story.source}
              </p>
            </div>
          ) : (
            <>
              <Scene spec={story.pages[page].scene} className={night ? 'brightness-90' : ''} />
              <p className={`px-2 pt-4 pb-2 font-semibold leading-relaxed ${settings.age === 'little' ? 'text-[1.45rem]' : 'text-[1.3rem]'}`}>{text}</p>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <RoundButton
          glyph="back"
          size={60}
          label={tr('prev')}
          onClick={() => go(page - 1)}
          className={`${night ? 'bg-white/10' : 'bg-white'} ${page === 0 ? 'opacity-40' : ''} rtl:[&>svg]:rotate-180`}
        />
        <div className="flex flex-1 flex-wrap items-center justify-center gap-1.5" aria-label={tr('pageOf', { n: page + 1, total })}>
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className={`h-3 rounded-full transition-all ${i === page ? 'w-7 bg-gold' : night ? 'w-3 bg-white/25' : 'w-3 bg-[#dfe3ef]'}`}
            />
          ))}
        </div>
        <RoundButton
          glyph="next"
          size={60}
          label={tr('next')}
          onClick={() => go(page + 1)}
          className={`${night ? 'bg-[#ffcf4d] text-[#0f2240]' : 'bg-gold'} ${page === total - 1 ? 'opacity-40' : ''} rtl:[&>svg]:rotate-180`}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <Button
          className="px-3 text-base"
          variant={night ? 'night' : 'primary'}
          aria-pressed={status === 'playing'}
          onClick={() => audio.toggle('story', () => void readPage(handsFree))}
        >
          <Glyph name={status === 'playing' ? 'pause' : status === 'paused' ? 'play' : 'speaker'} size={22} />{' '}
          {status === 'playing' ? tr('pause') : status === 'paused' ? tr('resume') : tr('readToMe')}
        </Button>
        <Button
          className="px-3 text-base"
          variant={handsFree ? 'gold' : night ? 'night' : 'soft'}
          aria-pressed={handsFree}
          onClick={() => {
            autoToken.current++;
            audio.stop();
            setHandsFree(!handsFree);
          }}
        >
          <Glyph name={handsFree ? 'pause' : 'play'} size={22} /> {tr('autoPlay')}
        </Button>
      </div>
      {isMoral && (
        <Button variant={night ? 'night' : 'soft'} className="mt-3 w-full" onClick={() => go(0)}>
          <Glyph name="repeat" size={20} /> {tr('readAgain')}
        </Button>
      )}
      {page === 0 && <p className={`mt-4 text-center text-sm font-semibold ${night ? 'text-white/50' : 'text-ink-soft'}`}>{tr('swipeHint')}</p>}
    </Screen>
  );
}
