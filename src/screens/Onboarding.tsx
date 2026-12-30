import { useState } from 'react';
import { useStore } from '../state/store';
import { LANGS } from '../i18n/types';
import { LANG_LABEL } from '../i18n/strings';
import { sfx } from '../lib/sfx';
import { Button } from '../components/ui';
import { Mascot } from '../components/art/Mascot';
import { Icon } from '../components/art/Icon';

/** First launch: pick language and age level (a parent usually does this). */
export function Onboarding() {
  const { tr, settings, updateSettings } = useStore();
  const [name, setName] = useState(settings.childName);
  return (
    <div className="min-h-[100dvh] bg-night-sky safe-top safe-x safe-bottom text-white">
      <div className="mx-auto flex max-w-[520px] flex-col items-center pt-6 text-center">
        <Mascot mood="cheer" size={170} />
        <h1 className="mt-2 text-3xl font-extrabold text-[#ffe9a8]">{tr('welcome')}</h1>
        <p className="mt-1 text-lg font-semibold text-white/80">{tr('buddyGreet')}</p>

        <section className="mt-6 w-full rounded-[30px] glass-dark p-4 text-start">
          <h2 className="mb-3 text-lg font-extrabold">{tr('chooseLang')}</h2>
          <div className="grid grid-cols-2 gap-3">
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={settings.lang === l}
                onClick={() => {
                  sfx.tap();
                  updateSettings({ lang: l });
                }}
                className={`min-h-14 rounded-2xl text-xl font-extrabold transition ${settings.lang === l ? 'bg-gold text-ink' : 'bg-white/10'}`}
              >
                {LANG_LABEL[l]}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-4 w-full rounded-[30px] glass-dark p-4 text-start">
          <h2 className="mb-3 text-lg font-extrabold">{tr('chooseAge')}</h2>
          <div className="grid grid-cols-2 gap-3">
            {(['little', 'young'] as const).map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={settings.age === a}
                onClick={() => {
                  sfx.tap();
                  updateSettings({ age: a });
                }}
                className={`flex flex-col items-center gap-1 rounded-[24px] p-3 text-center transition ${settings.age === a ? 'bg-gold text-ink' : 'bg-white/10'}`}
              >
                <Icon name={a === 'little' ? 'smile' : 'book'} size={52} />
                <span className="font-extrabold leading-tight">{tr(a === 'little' ? 'ageLittle' : 'ageYoung')}</span>
                <span className={`text-xs font-semibold ${settings.age === a ? 'text-ink-soft' : 'text-white/70'}`}>{tr(a === 'little' ? 'ageLittleDesc' : 'ageYoungDesc')}</span>
              </button>
            ))}
          </div>
          <label className="mt-4 block font-extrabold" htmlFor="ob-name">
            {tr('childName')}
          </label>
          <input
            id="ob-name"
            value={name}
            maxLength={24}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 h-12 w-full rounded-2xl border-2 border-white/20 bg-white/10 px-4 text-lg font-bold text-white outline-none placeholder:text-white/40 focus:border-gold"
            dir="auto"
            autoComplete="off"
          />
        </section>

        <Button variant="gold" className="mt-6 w-full text-xl" onClick={() => updateSettings({ childName: name.trim(), onboarded: true })}>
          {tr('letsGo')}
        </Button>
      </div>
    </div>
  );
}
