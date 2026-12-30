import { useMemo, useState } from 'react';
import { useStore } from '../state/store';
import { useNav } from '../state/nav';
import type { Route } from '../state/routes';
import type { StringKey } from '../i18n/strings';
import type { IconName } from '../components/art/Icon';
import { HIJRI_MONTHS, specialDayFor, toHijri } from '../lib/hijri';
import { SPECIAL_DAYS } from '../content/specialDays';
import { Buddy } from '../components/Buddy';
import { StarChip, Tile } from '../components/ui';
import { ParentalGate } from '../components/ParentalGate';
import { Glyph } from '../components/art/Glyph';
import { Scene } from '../components/art/Scene';
import { sfx } from '../lib/sfx';

interface Module {
  route: Route;
  icon: IconName;
  label: StringKey;
  color: string;
  little: boolean;
}

const MODULES: Module[] = [
  { route: { name: 'qaida' }, icon: 'letters', label: 'mQaida', color: '#fff1a8', little: true },
  { route: { name: 'surahs' }, icon: 'quran', label: 'mSurahs', color: '#c9f2d9', little: true },
  { route: { name: 'duas' }, icon: 'hands', label: 'mDuas', color: '#ddd5ff', little: true },
  { route: { name: 'stories' }, icon: 'stories', label: 'mStories', color: '#ffd9bf', little: true },
  { route: { name: 'adab' }, icon: 'smile', label: 'mAdab', color: '#ffd1dc', little: true },
  { route: { name: 'guides' }, icon: 'guide', label: 'mGuide', color: '#cdeaff', little: true },
  { route: { name: 'play' }, icon: 'gamepad', label: 'mPlay', color: '#e3d9ff', little: true },
  { route: { name: 'coloring' }, icon: 'brush', label: 'mColoring', color: '#ffe2c2', little: true },
  { route: { name: 'deeds' }, icon: 'deeds', label: 'mDeeds', color: '#d4f5e0', little: true },
  { route: { name: 'bedtime' }, icon: 'bedtime', label: 'mBedtime', color: '#d6dcff', little: true },
  { route: { name: 'special' }, icon: 'calendar', label: 'mSpecial', color: '#fff6c9', little: false },
  { route: { name: 'rewards' }, icon: 'trophy', label: 'mRewards', color: '#ffe9a8', little: true },
];

export function Home() {
  const { settings, tr, l } = useStore();
  const nav = useNav();
  const [gate, setGate] = useState(false);
  const little = settings.age === 'little';
  const modules = MODULES.filter((m) => !little || m.little);

  const hijri = useMemo(() => toHijri(new Date(), settings.hijriOffset), [settings.hijriOffset]);
  const special = specialDayFor(hijri);
  const specialCard = special ? SPECIAL_DAYS.find((d) => d.id === special) : undefined;

  return (
    <div className="min-h-[100dvh] bg-dots">
      <header className="relative overflow-hidden rounded-b-[40px] bg-night-sky safe-top safe-x pb-5 text-white">
        <div className="pointer-events-none absolute -bottom-24 left-1/2 h-56 w-[140%] -translate-x-1/2 rounded-[50%] bg-teal/50 blur-2xl" />
        <div className="relative mx-auto flex max-w-[640px] items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-[1.7rem] font-extrabold leading-none tracking-tight text-[#ffe9a8] drop-shadow-[0_2px_0_rgba(0,0,0,0.25)]">
              {tr('appName')}
            </p>
            <p className="mt-1 truncate text-sm font-semibold text-white/75" dir="auto">
              {hijri.day} {HIJRI_MONTHS[hijri.month - 1]} {hijri.year} AH
            </p>
          </div>
          <StarChip dark />
        </div>
        <div className="relative mx-auto mt-3 max-w-[640px]">
          <Buddy name={settings.childName} />
        </div>
      </header>

      <main className="mx-auto max-w-[640px] safe-x safe-bottom">
        {specialCard && (
          <button
            type="button"
            onClick={() => {
              sfx.tap();
              nav.push({ name: 'special' });
            }}
            className="tactile mt-4 flex w-full items-center gap-3 overflow-hidden rounded-[28px] p-2 pe-4 text-start"
            style={{ backgroundColor: specialCard.color }}
          >
            <div className="w-28 shrink-0">
              <Scene spec={specialCard.scene} className="rounded-[22px]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-wide text-teal">{tr('happeningNow')}</p>
              <p className="text-xl font-extrabold leading-tight">{l(specialCard.title)}</p>
            </div>
          </button>
        )}

        <h2 className="mt-5 mb-3 px-1 text-xl font-extrabold">{tr('whatToday')}</h2>
        <div className={`grid gap-3.5 ${little ? 'grid-cols-2' : 'grid-cols-2 min-[400px]:grid-cols-3'}`}>
          {modules.map((m, i) => (
            <Tile
              key={m.label}
              icon={m.icon}
              label={tr(m.label)}
              color={m.color}
              big={little}
              className="animate-slide-up"
              onClick={() => nav.push(m.route)}
              style={{ animationDelay: `${i * 35}ms` }}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setGate(true)}
            className="flex min-h-12 items-center gap-2 rounded-full bg-white/70 px-5 font-bold text-ink-soft shadow-sm"
          >
            <Glyph name="lock" size={18} />
            {tr('mParents')}
          </button>
        </div>
      </main>

      <ParentalGate
        open={gate}
        onClose={() => setGate(false)}
        onSuccess={() => {
          setGate(false);
          nav.push({ name: 'parents' });
        }}
      />
    </div>
  );
}
