import { useRef, useState } from 'react';
import { useStore } from '../state/store';
import { useNav } from '../state/nav';
import { SURAHS, surahById, AYAT_UL_KURSI, type Surah } from '../content/surahs';
import { recordCompletion } from '../lib/progress';
import { AR, speaker } from '../lib/speech';
import { speechLang } from '../i18n/types';
import { sfx } from '../lib/sfx';
import { ArabicText, Button, Screen, useSpeaking, useStopOnLeave } from '../components/ui';
import { Glyph } from '../components/art/Glyph';

export function Surahs() {
  const { tr, l, settings, progress } = useStore();
  const nav = useNav();
  const list = SURAHS.filter((s) => s.ages.includes(settings.age));
  return (
    <Screen title={tr('surahsTitle')}>
      <div className="grid gap-3">
        {[...list, AYAT_UL_KURSI].map((s) => {
          const done = progress.surah.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                sfx.tap();
                nav.push({ name: 'surah', id: s.id });
              }}
              className="flex items-center gap-4 rounded-[26px] p-3 pe-4 text-start tactile"
              style={{ backgroundColor: s.color }}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[18px] bg-white/80 text-lg font-extrabold">
                {s.id === 'kursi' ? '2:255' : s.number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xl font-extrabold leading-tight" dir="ltr">
                  {s.name}
                </span>
                <span className="block text-sm font-semibold text-ink-soft">
                  {l(s.title)} · {tr('ayahs', { n: s.ayahs.length })}
                </span>
              </span>
              <span className="arabic text-3xl font-bold">{s.nameAr}</span>
              {done && (
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2e9e6b] text-white">
                  <Glyph name="check" size={18} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-5 px-2 text-center text-sm font-semibold text-ink-soft">{tr('reciteNote')}</p>
    </Screen>
  );
}

const BISMILLAH = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';

/** Ayah-by-ayah recitation player with slow, repeat and play-all controls. */
export function Recitation({ surah, dark = false }: { surah: Surah; dark?: boolean }) {
  const { tr, l, lang, settings } = useStore();
  const [slow, setSlow] = useState(dark || settings.age === 'little');
  const [loop, setLoop] = useState(false);
  const [showTr, setShowTr] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [current, setCurrent] = useState<number | null>(null);
  const speaking = useSpeaking();
  const run = useRef(0);
  const loopRef = useRef(loop);
  loopRef.current = loop;
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  const clip = (i: number) => (surah.id === 'kursi' ? `kursi-${i + 1}` : `surah-${surah.id}-${i + 1}`);
  const item = (i: number) => ({ text: surah.ayahs[i].ar, opts: { lang: AR, rate: slow ? 0.55 : 0.8, clipId: clip(i) } });

  const play = async (indices: number[]) => {
    const my = ++run.current;
    do {
      const ok = await speaker.sayAll(
        indices.map(item),
        (k) => {
          setCurrent(indices[k]);
          refs.current[indices[k]]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        },
        slow ? 900 : 500,
      );
      if (!ok || my !== run.current) break;
    } while (loopRef.current);
    if (my === run.current) setCurrent(null);
  };

  const stop = () => {
    run.current++;
    speaker.stop();
    setCurrent(null);
  };

  const playingAll = speaking && current !== null;

  return (
    <div>
      <div className={`sticky top-[calc(var(--sat)+74px)] z-20 -mx-1 mb-4 rounded-[26px] p-3 ${dark ? 'glass-dark' : 'glass shadow-[0_8px_20px_-12px_rgba(43,58,103,0.4)]'}`}>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={dark ? 'gold' : 'primary'}
            className="min-h-12 px-5"
            onClick={() => (playingAll ? stop() : void play(surah.ayahs.map((_, i) => i)))}
          >
            <Glyph name={playingAll ? 'stop' : 'play'} size={22} /> {playingAll ? tr('stop') : tr('playAll')}
          </Button>
          <ToggleChip on={slow} onClick={() => setSlow(!slow)} glyph="turtle" label={tr('slow')} dark={dark} />
          <ToggleChip on={loop} onClick={() => setLoop(!loop)} glyph="repeat" label={tr('loop')} dark={dark} />
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <ToggleChip on={showTr} onClick={() => setShowTr(!showTr)} glyph="text" label={tr('showTranslit')} dark={dark} small />
          <ToggleChip on={showMeaning} onClick={() => setShowMeaning(!showMeaning)} glyph="eye" label={tr('showMeaning')} dark={dark} small />
        </div>
      </div>

      {surah.id !== 'fatiha' && surah.id !== 'kursi' && (
        <ArabicText size="text-2xl" className={`mb-3 ${dark ? 'text-[#ffe9a8]' : 'text-teal'}`}>
          {BISMILLAH}
        </ArabicText>
      )}

      <div className="grid gap-3">
        {surah.ayahs.map((a, i) => {
          const active = current === i;
          return (
            <div
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={`rounded-[26px] p-4 transition-all ${
                dark
                  ? active
                    ? 'bg-[#ffcf4d]/15 ring-2 ring-[#ffcf4d]/70'
                    : 'glass-dark'
                  : active
                    ? 'bg-[#fff6c9] ring-4 ring-gold shadow-lg'
                    : 'bg-white shadow-[0_5px_0_rgba(43,58,103,0.07)]'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  aria-label={`${tr('play')} ${i + 1}`}
                  onClick={() => (active && speaking ? stop() : void play([i]))}
                  className={`grid h-12 w-12 shrink-0 place-items-center rounded-full font-extrabold tactile ${
                    dark ? 'bg-white/10 text-[#ffe9a8]' : 'bg-mint text-ink'
                  }`}
                >
                  {active && speaking ? <Glyph name="stop" size={20} /> : <span>{i + 1}</span>}
                </button>
                <ArabicText size={settings.age === 'little' ? 'text-[2rem]' : 'text-[1.8rem]'} className={`flex-1 !text-right ${dark ? 'text-[#fff6df]' : ''}`}>
                  {a.ar}
                </ArabicText>
              </div>
              {showTr && (
                <p className={`mt-2 text-lg font-semibold translit ${dark ? 'text-[#c7d2ff]' : 'text-teal'}`} dir="ltr">
                  {a.tr}
                </p>
              )}
              {showMeaning && (
                <div className="mt-1 flex items-start gap-2">
                  <p className={`flex-1 text-base font-medium ${dark ? 'text-[#e9e6ff]/80' : 'text-ink-soft'}`}>{l(a.meaning)}</p>
                  <button
                    type="button"
                    aria-label={tr('meaning')}
                    onClick={() => {
                      run.current++;
                      void speaker.say(l(a.meaning), { lang: speechLang[lang] });
                    }}
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${dark ? 'bg-white/10' : 'bg-cream'}`}
                  >
                    <Glyph name="speaker" size={18} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ToggleChip({
  on,
  onClick,
  glyph,
  label,
  dark,
  small = false,
}: {
  on: boolean;
  onClick: () => void;
  glyph: 'turtle' | 'repeat' | 'text' | 'eye';
  label: string;
  dark: boolean;
  small?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => {
        sfx.tap();
        onClick();
      }}
      className={`flex items-center gap-1.5 rounded-full px-4 font-bold transition ${small ? 'min-h-10 text-sm' : 'min-h-12'} ${
        on ? (dark ? 'bg-[#ffcf4d] text-[#0f2240]' : 'bg-teal text-white') : dark ? 'bg-white/10 text-[#e9e6ff]' : 'bg-white text-ink'
      }`}
    >
      <Glyph name={glyph} size={small ? 18 : 20} /> {label}
    </button>
  );
}

export function SurahDetail({ id, bedtime = false }: { id: string; bedtime?: boolean }) {
  const { tr, l, progress, award } = useStore();
  const surah = surahById(id) ?? SURAHS[0];
  const done = progress.surah.includes(surah.id);
  useStopOnLeave();
  return (
    <Screen title={surah.name} theme={bedtime ? 'night' : 'day'} accent={surah.color}>
      <div className={`mb-4 rounded-[30px] p-5 text-center ${bedtime ? 'glass-dark' : ''}`} style={bedtime ? undefined : { backgroundColor: surah.color }}>
        <p className={`arabic text-5xl font-bold ${bedtime ? 'text-[#ffe9a8]' : ''}`}>{surah.nameAr}</p>
        <p className="mt-1 text-lg font-extrabold">{l(surah.title)}</p>
      </div>
      <Recitation surah={surah} dark={bedtime} />
      <div className="mt-6">
        <Button
          variant={done ? 'soft' : 'gold'}
          className="w-full"
          onClick={() => award((p) => recordCompletion(p, 'surah', surah.id))}
          disabled={done}
        >
          <Glyph name="check" size={22} /> {done ? tr('learnedDone') : tr('learned')}
        </Button>
      </div>
    </Screen>
  );
}
