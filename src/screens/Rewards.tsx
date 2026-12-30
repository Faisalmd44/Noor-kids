import { useStore } from '../state/store';
import { BADGE_RULES, badgeProgress } from '../lib/badges';
import { BADGE_TEXT } from '../i18n/strings';
import { BadgeMedal, Sticker } from '../components/Badges';
import { Screen, SectionTitle } from '../components/ui';
import { Glyph } from '../components/art/Glyph';
import { Mascot } from '../components/art/Mascot';

export function Rewards() {
  const { tr, l, progress } = useStore();
  return (
    <Screen title={tr('rewardsTitle')}>
      <div className="flex items-center gap-4 rounded-[32px] bg-gradient-to-br from-night to-teal p-5 text-white">
        <Mascot mood="cheer" size={100} />
        <div>
          <p className="flex items-center gap-2 text-4xl font-extrabold text-gold">
            <Glyph name="star" size={36} /> {progress.stars}
          </p>
          <p className="font-bold text-white/80">
            {tr('stars')} · {progress.badges.length}/{BADGE_RULES.length} {tr('badges')}
          </p>
        </div>
      </div>

      <SectionTitle>{tr('stickers')}</SectionTitle>
      {progress.stickers.length === 0 ? (
        <p className="rounded-[24px] bg-white/70 p-4 text-center font-semibold text-ink-soft">{tr('noStickers')}</p>
      ) : (
        <div className="flex flex-wrap gap-3 rounded-[28px] bg-[#fff6df] p-4">
          {progress.stickers.map((s, i) => (
            <Sticker key={i} id={s} size={72} tilt={((i * 37) % 17) - 8} />
          ))}
        </div>
      )}

      <SectionTitle>{tr('badges')}</SectionTitle>
      <div className="grid grid-cols-3 gap-x-3 gap-y-5 min-[420px]:grid-cols-4">
        {BADGE_RULES.map((b) => {
          const earned = progress.badges.includes(b.id);
          const text = BADGE_TEXT[b.id];
          return (
            <div key={b.id} className="flex flex-col items-center text-center">
              <BadgeMedal id={b.id} earned={earned} progress={badgeProgress(progress, b.id)} size={84} />
              <p className="mt-1 text-sm font-extrabold leading-tight">{l(text.name)}</p>
              <p className="text-xs font-semibold leading-tight text-ink-soft">{l(text.desc)}</p>
            </div>
          );
        })}
      </div>
    </Screen>
  );
}
