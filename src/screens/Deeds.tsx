import { useStore } from '../state/store';
import { deedsForAge } from '../content/adab';
import { deedStreak, toggleDeed } from '../lib/progress';
import { addDays, dayKey, parseDayKey } from '../lib/dates';
import { sfx } from '../lib/sfx';
import { Screen } from '../components/ui';
import { Icon } from '../components/art/Icon';
import { Glyph } from '../components/art/Glyph';
import { Mascot } from '../components/art/Mascot';

export function Deeds() {
  const { tr, l, lang, settings, progress, award, celebrate } = useStore();
  const today = dayKey();
  const deeds = deedsForAge(settings.age);
  const ids = deeds.map((d) => d.id);
  const doneToday = progress.deedsByDay[today] ?? [];
  const count = deeds.filter((d) => doneToday.includes(d.id)).length;
  const streak = deedStreak(progress, today);
  const week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6));
  const locale = lang === 'hing' ? 'en-IN' : lang;
  const allDone = count === deeds.length;

  return (
    <Screen title={tr('deedsTitle')}>
      <div className="flex items-center gap-3 rounded-[30px] bg-white p-4 shadow-[0_6px_0_rgba(43,58,103,0.08)]">
        <Mascot mood={allDone ? 'cheer' : 'happy'} size={86} />
        <div className="flex-1">
          <p className="text-lg font-extrabold leading-tight">{allDone ? tr('allDeedsDone') : tr('deedsHint')}</p>
          <div className="mt-2 h-4 overflow-hidden rounded-full bg-cream">
            <div className="h-full rounded-full bg-gradient-to-r from-gold to-[#7fe0b0] transition-all" style={{ width: `${(count / deeds.length) * 100}%` }} />
          </div>
          <p className="mt-1 text-sm font-bold text-teal">
            {count} / {deeds.length} · {tr('streak', { n: streak })}
          </p>
        </div>
      </div>

      <div className="mt-4 flex justify-between gap-1.5">
        {week.map((d) => {
          const n = progress.deedsByDay[d]?.length ?? 0;
          const perfect = progress.perfectDays.includes(d);
          const isToday = d === today;
          return (
            <div key={d} className={`flex flex-1 flex-col items-center rounded-2xl py-2 ${isToday ? 'bg-gold' : 'bg-white/70'}`}>
              <span className="text-xs font-bold">{parseDayKey(d).toLocaleDateString(locale, { weekday: 'narrow' })}</span>
              <span className="mt-1 grid h-7 w-7 place-items-center">
                {perfect ? <Glyph name="star" size={24} className="text-[#f2a93b]" /> : n > 0 ? <span className="h-3.5 w-3.5 rounded-full bg-[#2e9e6b]" /> : <span className="h-3 w-3 rounded-full bg-[#dfe3ef]" />}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid gap-3">
        {deeds.map((d) => {
          const on = doneToday.includes(d.id);
          return (
            <button
              key={d.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                if (on) sfx.tap();
                else sfx.star();
                const r = award((p) => toggleDeed(p, today, d.id, ids), { quiet: true });
                if (r.newSticker || r.newBadges.length) {
                  celebrate({ stars: Math.max(0, r.starsGained), badges: r.newBadges, sticker: r.newSticker, message: r.newSticker ? tr('allDeedsDone') : undefined });
                }
              }}
              className={`flex min-h-[84px] items-center gap-4 rounded-[28px] p-3 pe-4 text-start tactile transition-colors ${on ? 'ring-4 ring-[#2e9e6b]/60' : ''}`}
              style={{ backgroundColor: on ? d.color : '#ffffff' }}
            >
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-[20px]" style={{ backgroundColor: on ? '#ffffff99' : d.color }}>
                <Icon name={d.icon} size={46} />
              </span>
              <span className="flex-1 text-xl font-extrabold">{l(d.label)}</span>
              <span className={`grid h-12 w-12 place-items-center rounded-full border-4 ${on ? 'border-[#2e9e6b] bg-[#2e9e6b] text-white animate-pop' : 'border-[#dfe3ef] text-transparent'}`}>
                <Glyph name="check" size={26} />
              </span>
            </button>
          );
        })}
      </div>
    </Screen>
  );
}
