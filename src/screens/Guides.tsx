import { useEffect, useState } from 'react';
import { useStore } from '../state/store';
import { useNav } from '../state/nav';
import { GUIDES } from '../content/guides';
import { recordCompletion } from '../lib/progress';
import { audio } from '../lib/audioService';
import { guidePhraseId, guideStepClip, phraseClip } from '../lib/clips';
import { sfx } from '../lib/sfx';
import { ArabicText, AudioButton, Button, RoundButton, Screen, useStopOnLeave } from '../components/ui';
import { Pose } from '../components/art/Pose';
import { Glyph } from '../components/art/Glyph';

export function Guides() {
  const { tr, l, progress } = useStore();
  const nav = useNav();
  return (
    <Screen title={tr('guideTitle')}>
      <div className="grid gap-4">
        {(['wudu', 'salah'] as const).map((id) => {
          const g = GUIDES[id];
          const done = progress.guide.includes(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                sfx.tap();
                nav.push({ name: 'guide', id });
              }}
              className="relative flex items-center gap-4 overflow-hidden rounded-[32px] p-4 text-start tactile"
              style={{ backgroundColor: g.color }}
            >
              <div className="w-32 shrink-0 rounded-[24px] bg-white/70 p-2">
                <Pose name={id === 'wudu' ? 'washHands' : 'sajdah'} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-2xl font-extrabold leading-tight">{tr(id === 'wudu' ? 'wuduCard' : 'salahCard')}</p>
                <p className="mt-1 font-semibold text-ink-soft">{l(g.title)}</p>
                <p className="mt-1 text-sm font-bold text-teal">{tr('stepsCount', { n: g.steps.length })}</p>
              </div>
              {done && (
                <span className="absolute top-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-[#2e9e6b] text-white">
                  <Glyph name="check" size={18} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </Screen>
  );
}

export function GuideDetail({ id }: { id: 'wudu' | 'salah' }) {
  const { tr, l, lang, award, progress } = useStore();
  const guide = GUIDES[id];
  const [i, setI] = useState(0);
  const step = guide.steps[i];
  const last = i === guide.steps.length - 1;
  const done = progress.guide.includes(id);
  useStopOnLeave();

  // Audio cue for every step.
  useEffect(() => {
    const t = window.setTimeout(() => void audio.play(guideStepClip(id, i, lang, `${l(step.title)}. ${l(step.text)}`), { id: 'guide-step' }), 300);
    return () => window.clearTimeout(t);
  }, [i, id, lang, l, step]);

  const go = (n: number) => {
    sfx.flip();
    setI(Math.max(0, Math.min(guide.steps.length - 1, n)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Screen title={l(guide.title)} accent={guide.color}>
      <div className="mb-3 h-3 overflow-hidden rounded-full bg-white">
        <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${((i + 1) / guide.steps.length) * 100}%` }} />
      </div>
      <p className="mb-2 text-center font-extrabold text-teal">{tr('stepOf', { n: i + 1, total: guide.steps.length })}</p>

      <div key={i} className="overflow-hidden rounded-[34px] bg-white shadow-[0_8px_0_rgba(43,58,103,0.08)] animate-slide-up">
        <div className="relative p-6 pb-2" style={{ backgroundColor: guide.color }}>
          <div className="mx-auto max-w-[260px]">
            <Pose name={step.pose} />
          </div>
          {step.times && (
            <span className="absolute top-4 right-4 rounded-full bg-white px-3 py-1 text-lg font-extrabold text-teal shadow">
              {step.times}×
            </span>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <h2 className="text-2xl font-extrabold leading-tight">{l(step.title)}</h2>
              <p className="mt-1 text-lg font-semibold leading-relaxed text-ink-soft">{l(step.text)}</p>
            </div>
            <AudioButton id="guide-step" size={56} label={tr('play')} onPlay={() => void audio.play(guideStepClip(id, i, lang, `${l(step.title)}. ${l(step.text)}`), { id: 'guide-step' })} />
          </div>
          {step.say && (
            <div className="mt-4 rounded-[24px] bg-cream p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-extrabold uppercase tracking-wide text-teal">{tr('sayThis')}</p>
                <AudioButton id="guide-say" size={46} label={tr('sayThis')} className="!bg-mint" onPlay={() => void audio.play(phraseClip(guidePhraseId(id, i), step.say!.ar), { id: 'guide-say' })} />
              </div>
              <ArabicText size={step.say.ar.length > 80 ? 'text-2xl' : 'text-3xl'} className="mt-1">
                {step.say.ar}
              </ArabicText>
              <p className="mt-1 text-center font-semibold translit text-teal" dir="ltr">
                {step.say.tr}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <RoundButton glyph="back" size={60} label={tr('prev')} onClick={() => go(i - 1)} className={`bg-white rtl:[&>svg]:rotate-180 ${i === 0 ? 'opacity-40' : ''}`} />
        {last ? (
          <Button
            variant="gold"
            className="flex-1"
            onClick={() => award((p) => recordCompletion(p, 'guide', id), { message: tr('allDone') })}
          >
            <Glyph name="check" size={22} /> {done ? tr('learnedDone') : tr('allDone')}
          </Button>
        ) : (
          <Button variant="primary" className="flex-1" onClick={() => go(i + 1)}>
            {tr('next')} <Glyph name="next" size={22} className="rtl:rotate-180" />
          </Button>
        )}
      </div>
      <p className="mt-5 rounded-[22px] bg-white/70 p-4 text-center font-semibold text-ink-soft">{l(guide.note)}</p>
    </Screen>
  );
}
