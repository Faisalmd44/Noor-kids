import { useEffect, useMemo } from 'react';
import { useStore } from '../state/store';
import { useBackHandler } from '../state/nav';
import { sfx } from '../lib/sfx';
import { BADGE_TEXT, type StringKey } from '../i18n/strings';
import type { BadgeId } from '../lib/badges';
import { Confetti } from './Confetti';
import { Mascot } from './art/Mascot';
import { BadgeMedal, Sticker } from './Badges';
import { Button, StarRow } from './ui';

const CHEERS: StringKey[] = ['buddyCheer1', 'buddyCheer2', 'buddyCheer3'];

/** Full-screen reward moment: confetti, Noor cheering, stars, new badges and stickers. */
export function CelebrationOverlay() {
  const { celebration, dismissCelebration, tr, l, settings, sayBuddy } = useStore();
  const open = !!celebration;
  const sticky = !!celebration && (celebration.badges.length > 0 || !!celebration.sticker);
  const cheerKey = celebration ? CHEERS[celebration.id % CHEERS.length] : CHEERS[0];
  const cheer = useMemo(() => (celebration ? tr(cheerKey) : ''), [celebration, cheerKey, tr]);
  const raw = celebration?.message;
  const message = raw ? (typeof raw === 'string' ? raw : l(raw)) : cheer;

  useBackHandler(open, () => {
    dismissCelebration();
    return true;
  });

  useEffect(() => {
    if (!celebration) return;
    if (sticky) sfx.fanfare();
    else sfx.success();
    if (settings.buddyOn) void sayBuddy(cheerKey);
    if (sticky) return;
    const id = window.setTimeout(dismissCelebration, 2600);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [celebration?.id]);

  if (!celebration) return null;
  const stars = Math.min(celebration.stars, 3);
  return (
    <div
      className="fixed inset-0 z-[55] flex items-center justify-center bg-[#0f2240]/50 p-5 animate-fade-in"
      onClick={sticky ? undefined : dismissCelebration}
      role="dialog"
      aria-live="polite"
      aria-label={message}
    >
      <Confetti seed={celebration.id} />
      <div className="relative w-full max-w-[380px] rounded-[36px] bg-cream p-6 text-center text-ink shadow-2xl animate-pop">
        <div className="-mt-20 flex justify-center">
          <Mascot mood="cheer" size={150} />
        </div>
        <p className="mt-1 text-2xl font-extrabold leading-snug">{message}</p>
        {celebration.stars > 0 && (
          <div className="mt-3">
            <StarRow count={stars} max={Math.max(stars, 1)} size={44} />
            <p className="mt-1 text-lg font-bold text-gold-deep">{tr('starsEarned', { n: celebration.stars })}</p>
          </div>
        )}
        {celebration.badges.length > 0 && (
          <div className="mt-4">
            <p className="text-sm font-extrabold uppercase tracking-wide text-teal">{tr('newBadge')}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-4">
              {celebration.badges.map((b) => (
                <div key={b} className="flex w-28 flex-col items-center animate-pop">
                  <BadgeMedal id={b as BadgeId} size={88} />
                  <span className="mt-1 text-base font-extrabold leading-tight">{l(BADGE_TEXT[b]?.name ?? { en: b, hing: b, hi: b, ur: b })}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {celebration.sticker && (
          <div className="mt-4 flex flex-col items-center animate-pop">
            <Sticker id={celebration.sticker} size={96} tilt={-6} />
            <p className="mt-2 font-extrabold">{tr('stickerEarned')}</p>
          </div>
        )}
        {sticky && (
          <Button variant="gold" className="mt-5 w-full" onClick={dismissCelebration}>
            {tr('continue')}
          </Button>
        )}
      </div>
    </div>
  );
}
