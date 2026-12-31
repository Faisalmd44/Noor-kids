import { useState } from 'react';
import { useStore } from '../state/store';
import { useNav } from '../state/nav';
import { LETTERS, type Letter } from '../content/letters';
import { recordLetterHeard } from '../lib/progress';
import { SLOW, audio } from '../lib/audioService';
import { letterClip, letterExampleClip } from '../lib/clips';
import { sfx } from '../lib/sfx';
import { AudioButton, Button, RoundButton, Screen, Segmented, useStopOnLeave } from '../components/ui';
import { Glyph } from '../components/art/Glyph';

/** Plays letters/<id>.mp3, or speaks the letter name if the recording is missing. */
export function sayLetter(letter: Letter, slow = false) {
  return audio.play(letterClip(letter), { id: `letter-${letter.id}`, speed: slow ? SLOW : 1 });
}

export function Qaida() {
  const { tr, l, progress, award, settings } = useStore();
  const nav = useNav();
  const [selected, setSelected] = useState<Letter | null>(null);
  const [slow, setSlow] = useState(settings.age === 'little');
  const [bounce, setBounce] = useState<string | null>(null);
  useStopOnLeave();

  const tap = (letter: Letter) => {
    sfx.pop();
    setSelected(letter);
    setBounce(letter.id);
    window.setTimeout(() => setBounce(null), 450);
    void sayLetter(letter, slow);
    award((p) => recordLetterHeard(p, letter.id), { quiet: true });
  };

  return (
    <Screen title={tr('qaidaTitle')}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-bold text-ink-soft">{tr('tapToHear')}</p>
        <Segmented
          value={slow ? 'slow' : 'normal'}
          onChange={(v) => setSlow(v === 'slow')}
          options={[
            { value: 'normal', label: tr('play') },
            { value: 'slow', label: `${tr('slow')} 0.8×` },
          ]}
        />
      </div>
      <div dir="rtl" className={`grid grid-cols-4 gap-2.5 ${selected ? 'pb-56' : ''}`}>
        {LETTERS.map((letter, i) => {
          const heard = progress.lettersHeard.includes(letter.id);
          const traced = progress.lettersTraced[letter.id] ?? 0;
          const active = selected?.id === letter.id;
          return (
            <button
              key={letter.id}
              type="button"
              onClick={() => tap(letter)}
              className={`relative flex aspect-square flex-col items-center justify-center rounded-[22px] tactile ${
                active ? 'bg-gold ring-4 ring-white' : ['bg-white', 'bg-[#fff6df]', 'bg-[#eef9ff]', 'bg-[#f3efff]'][i % 4]
              } ${bounce === letter.id ? 'animate-pop' : ''}`}
              aria-label={letter.name}
            >
              <span className="arabic text-[2.4rem] leading-none font-bold text-ink" style={{ lineHeight: 1.25 }}>
                {letter.glyph}
              </span>
              <span className="text-[0.78rem] font-bold text-ink-soft" dir="ltr">
                {letter.name}
              </span>
              {heard && <span className="absolute top-1.5 left-1.5 h-2.5 w-2.5 rounded-full bg-[#2e9e6b]" />}
              {traced > 0 && (
                <span className="absolute top-1 right-1 flex">
                  <Glyph name="star" size={12} className="text-gold" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-x-0 bottom-0 z-40 safe-x pb-[calc(var(--sab)+12px)] animate-slide-up">
          <div className="mx-auto flex max-w-[640px] items-center gap-3 rounded-[30px] bg-white p-3 shadow-[0_-8px_30px_-10px_rgba(15,34,64,0.45)]">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-[24px] bg-gold">
              <span className="arabic text-6xl font-bold" style={{ lineHeight: 1.3 }}>
                {selected.glyph}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xl font-extrabold" dir="ltr">
                {selected.name}
              </p>
              <p className="truncate text-base font-semibold text-ink-soft">
                {tr('likeIn')} <span className="text-2xl">{selected.example.emoji}</span>{' '}
                <span className="arabic text-xl">{selected.example.ar}</span> · {l(selected.example.meaning)}
              </p>
              <div className="mt-2 flex gap-2">
                <AudioButton id={`letter-${selected.id}`} size={48} label={tr('hearIt')} onPlay={() => void sayLetter(selected, slow)} />
                <RoundButton glyph="replay" size={48} label={tr('replay')} className="bg-cream" onClick={() => void sayLetter(selected, slow)} />
                <AudioButton
                  id={`example-${selected.id}`}
                  size={48}
                  label={selected.example.tr}
                  className="!bg-mint"
                  onPlay={() => void audio.play(letterExampleClip(selected), { id: `example-${selected.id}`, speed: slow ? SLOW : 1 })}
                />
                <Button variant="primary" className="min-h-12 flex-1 px-4 text-base" onClick={() => nav.push({ name: 'trace', id: selected.id })}>
                  <Glyph name="pencil" size={20} /> {tr('traceIt')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Screen>
  );
}
