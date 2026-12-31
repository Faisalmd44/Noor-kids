import { useRef, useState } from 'react';
import { useStore } from '../state/store';
import { useNav } from '../state/nav';
import { DUAS, duaById } from '../content/duas';
import { recordCompletion } from '../lib/progress';
import { AR, speaker } from '../lib/speech';
import { speechLang } from '../i18n/types';
import { sfx } from '../lib/sfx';
import { ArabicText, AudioButton, Button, Card, Screen, useSpeaking, useStopOnLeave } from '../components/ui';
import { Icon } from '../components/art/Icon';
import { Glyph } from '../components/art/Glyph';

export function Duas() {
  const { tr, l, settings, progress } = useStore();
  const nav = useNav();
  const list = DUAS.filter((d) => d.ages.includes(settings.age));
  return (
    <Screen title={tr('duasTitle')}>
      <div className="grid grid-cols-2 gap-3">
        {list.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              sfx.tap();
              nav.push({ name: 'dua', id: d.id });
            }}
            className="relative flex min-h-[150px] flex-col items-center justify-center gap-1 rounded-[26px] p-3 text-center tactile"
            style={{ backgroundColor: d.color }}
          >
            <Icon name={d.icon} size={58} />
            <span className="text-base font-extrabold leading-tight">{l(d.title)}</span>
            {progress.dua.includes(d.id) && (
              <span className="absolute top-2.5 left-2.5 grid h-7 w-7 place-items-center rounded-full bg-[#2e9e6b] text-white">
                <Glyph name="check" size={16} />
              </span>
            )}
          </button>
        ))}
      </div>
    </Screen>
  );
}

export function DuaDetail({ id, bedtime = false }: { id: string; bedtime?: boolean }) {
  const { tr, l, lang, progress, award, settings } = useStore();
  const dua = duaById(id) ?? DUAS[0];
  const [slow, setSlow] = useState(bedtime || settings.age === 'little');
  const [repeat, setRepeat] = useState(bedtime ? 3 : 1);
  const speaking = useSpeaking();
  const run = useRef(0);
  const done = progress.dua.includes(dua.id);
  useStopOnLeave();

  const recite = async () => {
    const my = ++run.current;
    const items = Array.from({ length: repeat }, () => ({
      text: dua.ar,
      opts: { lang: AR, rate: slow ? 0.55 : 0.8, clipId: `dua-${dua.id}` },
    }));
    await speaker.sayAll(items, undefined, 900);
    return my;
  };

  const night = bedtime;
  return (
    <Screen title={l(dua.title)} theme={night ? 'night' : 'day'} accent={dua.color}>
      <div className={`rounded-[32px] p-5 text-center ${night ? 'glass-dark' : ''}`} style={night ? undefined : { backgroundColor: dua.color }}>
        <div className="flex justify-center">
          <Icon name={dua.icon} size={96} className={night ? 'opacity-90' : 'animate-float'} />
        </div>
        <p className={`mt-1 text-sm font-extrabold uppercase tracking-wide ${night ? 'text-[#c7d2ff]' : 'text-teal'}`}>{tr('whenToSay')}</p>
        <p className="text-xl font-extrabold">{l(dua.when)}</p>
      </div>

      <Card className={`mt-4 ${night ? '!bg-white/5 !shadow-none' : ''}`}>
        <ArabicText size="text-[2.1rem]" className={night ? 'text-[#fff6df]' : ''}>
          {dua.ar}
        </ArabicText>
        <p className={`mt-2 text-center text-lg font-semibold translit ${night ? 'text-[#c7d2ff]' : 'text-teal'}`} dir="ltr">
          {dua.tr}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <Button variant={night ? 'gold' : 'primary'} onClick={() => (speaking ? speaker.stop() : void recite())}>
            <Glyph name={speaking ? 'stop' : 'play'} size={22} /> {speaking ? tr('stop') : tr('play')}
          </Button>
          <button
            type="button"
            aria-pressed={slow}
            onClick={() => setSlow(!slow)}
            className={`flex min-h-14 items-center gap-1.5 rounded-full px-4 font-bold ${slow ? 'bg-teal text-white' : night ? 'bg-white/10' : 'bg-cream'}`}
          >
            <Glyph name="turtle" size={20} /> {tr('slow')}
          </button>
          <button
            type="button"
            onClick={() => setRepeat((r) => (r >= 3 ? 1 : r + 1))}
            className={`flex min-h-14 items-center gap-1.5 rounded-full px-4 font-bold ${repeat > 1 ? 'bg-teal text-white' : night ? 'bg-white/10' : 'bg-cream'}`}
          >
            <Glyph name="repeat" size={20} /> ×{repeat}
          </button>
        </div>
      </Card>

      <Card className={`mt-4 ${night ? '!bg-white/5 !shadow-none' : ''}`}>
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <p className={`text-sm font-extrabold uppercase tracking-wide ${night ? 'text-[#c7d2ff]' : 'text-teal'}`}>{tr('meaning')}</p>
            <p className="mt-1 text-xl font-semibold leading-relaxed">{l(dua.meaning)}</p>
          </div>
          <AudioButton dark={night} size={52} label={tr('meaning')} onPlay={() => void speaker.say(l(dua.meaning), { lang: speechLang[lang] })} />
        </div>
        <p className={`mt-3 text-sm font-semibold ${night ? 'text-white/50' : 'text-ink-soft'}`} dir="ltr">
          {dua.source}
        </p>
      </Card>

      <Button variant={done ? 'soft' : 'gold'} className="mt-6 w-full" disabled={done} onClick={() => award((p) => recordCompletion(p, 'dua', dua.id))}>
        <Glyph name="check" size={22} /> {done ? tr('learnedDone') : tr('learned')}
      </Button>
    </Screen>
  );
}
