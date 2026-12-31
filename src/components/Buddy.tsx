import { useEffect, useRef, useState } from 'react';
import { useStore } from '../state/store';
import { sfx } from '../lib/sfx';
import type { StringKey } from '../i18n/strings';
import { Mascot, type Mood } from './art/Mascot';
import { Glyph } from './art/Glyph';

const LINES: StringKey[] = ['buddyGreet', 'buddyCheer1', 'buddyCheer2', 'buddyCheer3', 'whatToday'];
let greetedThisSession = false;

/** Noor, the friendly companion on the home screen. */
export function Buddy({ name }: { name: string }) {
  const { tr, settings, updateSettings, speakText } = useStore();
  const [line, setLine] = useState<string>(() => (name ? tr('helloName', { name }) : tr('buddyGreet')));
  const [mood, setMood] = useState<Mood>('happy');
  const idx = useRef(0);

  useEffect(() => {
    setLine(name ? tr('helloName', { name }) : tr('buddyGreet'));
  }, [name, tr]);

  useEffect(() => {
    if (greetedThisSession || !settings.buddyOn) return;
    greetedThisSession = true;
    const id = window.setTimeout(() => void speakText(name ? tr('helloName', { name }) : tr('buddyGreet')), 600);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const talk = () => {
    sfx.pop();
    idx.current = (idx.current + 1) % LINES.length;
    const text = tr(LINES[idx.current]);
    setLine(text);
    setMood('cheer');
    window.setTimeout(() => setMood('happy'), 1800);
    if (settings.buddyOn) void speakText(text);
  };

  return (
    <div className="relative flex items-end gap-2">
      <button type="button" onClick={talk} aria-label={tr('buddyTap')} className="shrink-0 active:scale-95 transition-transform">
        <Mascot mood={mood} size={118} />
      </button>
      <div className="relative mb-6 min-w-0 flex-1">
        <div className="glass relative rounded-[24px] rounded-es-md px-4 py-3 text-ink shadow-[0_6px_16px_-8px_rgba(15,34,64,0.5)]">
          <p className="text-lg font-extrabold leading-snug">{line}</p>
        </div>
        <button
          type="button"
          onClick={() => updateSettings({ buddyOn: !settings.buddyOn })}
          aria-label={tr('muteBuddy')}
          aria-pressed={!settings.buddyOn}
          className="absolute -top-4 end-1 grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-md"
        >
          <Glyph name={settings.buddyOn ? 'speaker' : 'mute'} size={20} />
        </button>
      </div>
    </div>
  );
}
