import { useEffect, useRef } from 'react';
import { useStore } from '../state/store';
import { useNav, useBackHandler } from '../state/nav';
import { useBedtime } from '../state/bedtime';
import { STORIES } from '../content/stories';
import { AYAT_UL_KURSI } from '../content/surahs';
import { duaById } from '../content/duas';
import { audio } from '../lib/audioService';
import { duaClip, surahClips } from '../lib/clips';
import { sfx } from '../lib/sfx';
import { AudioButton, AudioControls, Screen, Segmented, useStopOnLeave } from '../components/ui';
import { Mascot } from '../components/art/Mascot';
import { Icon } from '../components/art/Icon';
import { Glyph } from '../components/art/Glyph';
import { StoryCard } from './Stories';

const TIMER_OPTIONS = [0, 5, 10, 15, 30];

export function Bedtime() {
  const { tr, l, settings, updateSettings, sayBuddy } = useStore();
  const nav = useNav();
  const bedtime = useBedtime();
  const started = useRef(false);
  const sleepDua = duaById('sleep')!;
  useStopOnLeave();

  // Start the saved sleep timer when entering bedtime.
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (bedtime.endAt === null && settings.bedtimeTimerMin > 0) bedtime.start(settings.bedtimeTimerMin);
  }, [bedtime, settings.bedtimeTimerMin]);

  /** Ayat-ul-Kursi, then Sone ki Dua three times, slowly. Recordings are used when present. */
  const night = () =>
    void audio.play([...surahClips(AYAT_UL_KURSI).clips, ...Array.from({ length: 3 }, () => duaClip(sleepDua))], {
      id: 'bedtime-playlist',
      speed: 0.9,
      gapMs: 1100,
    });

  return (
    <Screen title={tr('bedtimeTitle')} theme="night">
      <div className="flex items-center gap-3 rounded-[30px] glass-dark p-4">
        <Mascot mood="sleepy" size={104} />
        <p className="flex-1 text-lg font-bold leading-snug text-[#e9e6ff]/90">{tr('bedtimeHello')}</p>
        <AudioButton id="buddy" dark size={52} label={tr('play')} onPlay={() => void sayBuddy('bedtimeHello')} />
      </div>

      <div className="mt-4 rounded-[28px] glass-dark p-4">
        <div className="mb-2 flex items-center gap-2">
          <Glyph name="timer" size={22} className="text-[#ffe9a8]" />
          <p className="flex-1 font-extrabold">{tr('sleepTimer')}</p>
          {bedtime.minutesLeft !== null && <span className="text-sm font-bold text-[#ffe9a8]">{tr('timerLeft', { n: bedtime.minutesLeft })}</span>}
        </div>
        <Segmented
          dark
          value={settings.bedtimeTimerMin}
          onChange={(v) => {
            updateSettings({ bedtimeTimerMin: v });
            if (v === 0) bedtime.cancel();
            else bedtime.start(v);
          }}
          options={TIMER_OPTIONS.map((m) => ({ value: m, label: m === 0 ? tr('off') : tr('min', { n: m }) }))}
        />
      </div>

      <div className="mt-4 rounded-[28px] glass-dark p-4">
        <p className="mb-3 font-extrabold text-[#ffe9a8]">
          {AYAT_UL_KURSI.name} + {l(sleepDua.title)}
        </p>
        <AudioControls id="bedtime-playlist" onPlay={night} dark />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            sfx.tap();
            nav.push({ name: 'surah', id: 'kursi', bedtime: true });
          }}
          className="flex min-h-[150px] flex-col items-center justify-center gap-2 rounded-[28px] glass-dark p-3 text-center active:scale-[0.98]"
        >
          <Icon name="quran" size={56} />
          <span className="arabic text-2xl text-[#ffe9a8]" style={{ lineHeight: 1.5 }}>
            {AYAT_UL_KURSI.nameAr}
          </span>
          <span className="font-extrabold">{AYAT_UL_KURSI.name}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            sfx.tap();
            nav.push({ name: 'dua', id: 'sleep', bedtime: true });
          }}
          className="flex min-h-[150px] flex-col items-center justify-center gap-2 rounded-[28px] glass-dark p-3 text-center active:scale-[0.98]"
        >
          <Icon name="moon" size={56} />
          <span className="arabic text-xl text-[#ffe9a8]" style={{ lineHeight: 1.6 }}>
            {sleepDua.ar}
          </span>
          <span className="font-extrabold">{l(sleepDua.title)}</span>
        </button>
      </div>

      <h2 className="mt-6 mb-3 px-1 text-lg font-extrabold text-[#ffe9a8]">{tr('bedtimeStories')}</h2>
      <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
        {STORIES.filter((s) => s.bedtime && s.ages.includes(settings.age)).map((s) => (
          <StoryCard key={s.id} story={s} dark onOpen={() => nav.push({ name: 'story', id: s.id, bedtime: true })} />
        ))}
      </div>
    </Screen>
  );
}

/** Very dim full-screen "good night" shown when the sleep timer ends. */
export function GoodNightOverlay() {
  const { tr, settings, sayBuddy } = useStore();
  const { sleeping, wake } = useBedtime();
  // A soft spoken "good night" from Noor when the sleep timer ends.
  useEffect(() => {
    if (sleeping && settings.buddyOn) void sayBuddy('goodNight');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sleeping]);
  useBackHandler(sleeping, () => {
    wake();
    return true;
  });
  if (!sleeping) return null;
  return (
    <button
      type="button"
      onClick={wake}
      className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[#050b18] text-center text-[#8b93c9] animate-fade-in"
    >
      <div className="opacity-60">
        <Mascot mood="sleepy" size={160} />
      </div>
      <p className="mt-4 text-2xl font-extrabold">{tr('goodNight')}</p>
      <p className="mt-2 text-sm font-semibold opacity-60">{tr('wakeUp')}</p>
    </button>
  );
}
