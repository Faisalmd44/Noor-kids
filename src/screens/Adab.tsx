import { useState } from 'react';
import { useStore } from '../state/store';
import { ADAB } from '../content/adab';
import { recordCompletion } from '../lib/progress';
import { audio } from '../lib/audioService';
import { adabClip, phraseClip } from '../lib/clips';
import { sfx } from '../lib/sfx';
import { Screen, useStopOnLeave } from '../components/ui';
import { Icon } from '../components/art/Icon';
import { Glyph } from '../components/art/Glyph';

export function Adab() {
  const { tr, l, lang, award, progress, celebrate } = useStore();
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [plus, setPlus] = useState<string | null>(null);
  useStopOnLeave();

  const flip = (id: string) => {
    sfx.flip();
    const card = ADAB.find((c) => c.id === id)!;
    const now = !flipped[id];
    setFlipped((f) => ({ ...f, [id]: now }));
    if (now) {
      void audio.play(adabClip(id, lang, l(card.text)), { id: `adab-${id}` });
      if (!progress.adab.includes(id)) {
        const r = award((p) => recordCompletion(p, 'adab', id), { quiet: true });
        if (r.newBadges.length) celebrate({ stars: 0, badges: r.newBadges });
        setPlus(id);
        sfx.star();
        window.setTimeout(() => setPlus(null), 1200);
      }
    } else {
      audio.stop();
    }
  };

  return (
    <Screen title={tr('adabTitle')}>
      <p className="mb-3 font-bold text-ink-soft">{tr('tapToFlip')}</p>
      <div className="grid grid-cols-1 gap-4 min-[400px]:grid-cols-2">
        {ADAB.map((c) => {
          const isBack = !!flipped[c.id];
          const seen = progress.adab.includes(c.id);
          return (
            <div key={c.id} className="relative h-[230px] [perspective:1200px]">
              <button
                type="button"
                onClick={() => flip(c.id)}
                aria-label={l(c.title)}
                aria-pressed={isBack}
                className="relative h-full w-full rounded-[30px] text-ink transition-transform duration-500 [transform-style:preserve-3d] tactile"
                style={{ transform: isBack ? 'rotateY(180deg)' : 'none', backgroundColor: c.color }}
              >
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-[30px] p-4 [backface-visibility:hidden]">
                  <span className="pointer-events-none absolute -top-8 -left-8 h-28 w-28 rounded-full bg-white/35" />
                  <Icon name={c.icon} size={92} className="relative animate-float" />
                  <span className="relative text-2xl font-extrabold leading-tight">{l(c.title)}</span>
                  {seen && (
                    <span className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-[#2e9e6b] text-white">
                      <Glyph name="check" size={18} />
                    </span>
                  )}
                </span>
                <span
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-[30px] bg-white p-5 [backface-visibility:hidden]"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <span className="text-lg font-bold leading-snug">{l(c.text)}</span>
                  {c.say && (
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        void audio.play(phraseClip(`adab-${c.id}`, c.say!.ar), { id: `adab-say-${c.id}` });
                      }}
                      className="mt-1 flex items-center gap-2 rounded-full bg-mint px-4 py-1.5"
                    >
                      <span className="arabic text-2xl">{c.say.ar}</span>
                      <Glyph name="speaker" size={18} />
                    </span>
                  )}
                  <span className="text-xs font-semibold text-ink-soft" dir="ltr">
                    {c.ref}
                  </span>
                </span>
              </button>
              {plus === c.id && (
                <span className="pointer-events-none absolute inset-x-0 top-6 flex justify-center animate-pop">
                  <span className="flex items-center gap-1 rounded-full bg-gold px-4 py-1.5 text-lg font-extrabold shadow-lg">
                    <Glyph name="star" size={20} className="text-white" /> +1
                  </span>
                </span>
              )}
            </div>
          );
        })}
      </div>
    </Screen>
  );
}
