import { useMemo } from 'react';
import { useStore } from '../state/store';
import { SPECIAL_DAYS } from '../content/specialDays';
import { HIJRI_MONTHS, daysUntil, specialDayFor, toHijri } from '../lib/hijri';
import { audio } from '../lib/audioService';
import { specialClip } from '../lib/clips';
import { AudioButton, Screen, useStopOnLeave } from '../components/ui';
import { Scene } from '../components/art/Scene';
import { Icon } from '../components/art/Icon';

export function SpecialDays() {
  const { tr, l, lang, settings } = useStore();
  useStopOnLeave();
  const today = new Date();
  const hijri = toHijri(today, settings.hijriOffset);
  const current = specialDayFor(hijri);
  const cards = useMemo(
    () =>
      SPECIAL_DAYS.map((d) => ({ d, days: daysUntil(d.id, today, settings.hijriOffset) })).sort((a, b) => a.days - b.days),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [settings.hijriOffset],
  );

  return (
    <Screen title={tr('specialTitle')}>
      <div className="flex items-center gap-3 rounded-[30px] bg-gradient-to-br from-night to-teal p-4 text-white">
        <Icon name="calendar" size={60} />
        <div>
          <p className="text-sm font-bold text-white/70">{tr('todayIs')}</p>
          <p className="text-2xl font-extrabold" dir="ltr">
            {hijri.day} {HIJRI_MONTHS[hijri.month - 1]} {hijri.year} AH
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4">
        {cards.map(({ d, days }) => {
          const now = current === d.id;
          const say = `${l(d.title)}. ${d.points.map((p) => l(p)).join(' ')}`;
          return (
            <article
              key={d.id}
              className={`overflow-hidden rounded-[32px] p-3 ${now ? 'ring-4 ring-gold shadow-xl' : 'shadow-[0_6px_0_rgba(43,58,103,0.08)]'}`}
              style={{ backgroundColor: d.color }}
            >
              <div className="relative">
                <Scene spec={d.scene} />
                <span className={`absolute top-3 left-3 rounded-full px-3 py-1 text-sm font-extrabold ${now ? 'bg-gold text-ink animate-bounce-soft' : 'bg-white/85 text-ink'}`}>
                  {now ? tr('happeningNow') : days >= 0 ? tr('inDays', { n: days }) : ''}
                </span>
              </div>
              <div className="flex items-start gap-3 px-2 pt-3">
                <div className="flex-1">
                  <h2 className="text-2xl font-extrabold leading-tight">{l(d.title)}</h2>
                  <p className="font-bold text-teal">{l(d.when)}</p>
                </div>
                <AudioButton id={`special-${d.id}`} size={52} label={tr('play')} onPlay={() => void audio.play(specialClip(d.id, lang, say), { id: `special-${d.id}` })} />
              </div>
              <ul className="mt-2 grid gap-2 px-2 pb-2">
                {d.points.map((p, i) => (
                  <li key={i} className="flex gap-2 rounded-2xl bg-white/70 p-3 text-lg font-semibold leading-snug">
                    <span className="mt-1 h-3 w-3 shrink-0 rounded-full bg-gold" />
                    {l(p)}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-center text-sm font-semibold text-ink-soft">{tr('hijriNote')}</p>
    </Screen>
  );
}
