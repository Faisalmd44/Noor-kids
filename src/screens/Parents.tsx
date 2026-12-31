import { useState, type ReactNode } from 'react';
import { useStore } from '../state/store';
import { LANGS } from '../i18n/types';
import { LANG_LABEL } from '../i18n/strings';
import { LETTERS } from '../content/letters';
import { SURAHS } from '../content/surahs';
import { DUAS } from '../content/duas';
import { STORIES } from '../content/stories';
import { BADGE_RULES } from '../lib/badges';
import { remainingMinutes } from '../lib/screenTime';
import { dayKey } from '../lib/dates';
import { deedStreak } from '../lib/progress';
import { Button, Card, Modal, Screen, SectionTitle, Segmented, Toggle } from '../components/ui';
import { Glyph } from '../components/art/Glyph';

const APP_VERSION = '1.0.0';

function Row({ label, children, sub }: { label: string; children: ReactNode; sub?: string }) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="min-w-0 flex-1">
        <p className="font-extrabold">{label}</p>
        {sub && <p className="text-sm font-semibold text-ink-soft">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

function Stat({ value, label }: { value: string | number; label: string }) {
  return (
    <div className="rounded-2xl bg-cream p-3 text-center">
      <p className="text-2xl font-extrabold text-teal">{value}</p>
      <p className="text-xs font-bold text-ink-soft">{label}</p>
    </div>
  );
}

export function Parents() {
  const { tr, settings, updateSettings, progress, resetProgress, screenTime, speakText } = useStore();
  const [confirm, setConfirm] = useState(false);
  const [pinOpen, setPinOpen] = useState(false);
  const [pin, setPin] = useState('');
  const [toast, setToast] = useState('');
  const today = dayKey();
  const usedMin = screenTime.day === today ? Math.floor(screenTime.usedSec / 60) : 0;
  const left = remainingMinutes(screenTime, settings.screenLimitMin, today);

  return (
    <Screen title={tr('parentsTitle')} right={<span />}>
      <Card>
        <p className="mb-3 font-extrabold">{tr('childProgress')}</p>
        <div className="grid grid-cols-3 gap-2">
          <Stat value={progress.stars} label={tr('stars')} />
          <Stat value={`${progress.badges.length}/${BADGE_RULES.length}`} label={tr('badges')} />
          <Stat value={tr('streak', { n: deedStreak(progress, today) })} label={tr('mDeeds')} />
          <Stat value={`${progress.lettersHeard.length}/${LETTERS.length}`} label={tr('mQaida')} />
          <Stat value={`${progress.surah.length}/${SURAHS.length + 1}`} label={tr('mSurahs')} />
          <Stat value={`${progress.dua.length}/${DUAS.length}`} label={tr('mDuas')} />
          <Stat value={`${progress.story.length}/${STORIES.length}`} label={tr('mStories')} />
          <Stat value={Object.keys(progress.lettersTraced).length} label={tr('traceIt')} />
          <Stat value={progress.quizzesPlayed} label={tr('mPlay')} />
        </div>
      </Card>

      <SectionTitle>{tr('language')}</SectionTitle>
      <Card>
        <Segmented value={settings.lang} onChange={(v) => updateSettings({ lang: v })} options={LANGS.map((l) => ({ value: l, label: LANG_LABEL[l] }))} />
        <div className="mt-4">
          <label className="font-extrabold" htmlFor="child-name">
            {tr('childName')}
          </label>
          <input
            id="child-name"
            value={settings.childName}
            maxLength={24}
            onChange={(e) => updateSettings({ childName: e.target.value })}
            className="mt-2 h-12 w-full rounded-2xl border-2 border-[#dfe3ef] bg-white px-4 text-lg font-bold outline-none focus:border-teal"
            dir="auto"
            autoComplete="off"
          />
        </div>
      </Card>

      <SectionTitle>{tr('ageLevel')}</SectionTitle>
      <div className="grid gap-3">
        {(['little', 'young'] as const).map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={settings.age === a}
            onClick={() => updateSettings({ age: a })}
            className={`rounded-[24px] p-4 text-start tactile ${settings.age === a ? 'bg-teal text-white' : 'bg-white'}`}
          >
            <p className="text-lg font-extrabold">{tr(a === 'little' ? 'ageLittle' : 'ageYoung')}</p>
            <p className={`text-sm font-semibold ${settings.age === a ? 'text-white/80' : 'text-ink-soft'}`}>{tr(a === 'little' ? 'ageLittleDesc' : 'ageYoungDesc')}</p>
          </button>
        ))}
      </div>

      <SectionTitle>{tr('sound')}</SectionTitle>
      <Card className="divide-y divide-[#eef0f6] py-1">
        <Row label={tr('voiceOn')}>
          <Toggle on={settings.voiceOn} onChange={(v) => updateSettings({ voiceOn: v })} label={tr('voiceOn')} />
        </Row>
        <Row label={tr('buddyOn')}>
          <Toggle on={settings.buddyOn} onChange={(v) => updateSettings({ buddyOn: v })} label={tr('buddyOn')} />
        </Row>
        <Row label={tr('soundFx')}>
          <Toggle on={settings.soundFx} onChange={(v) => updateSettings({ soundFx: v })} label={tr('soundFx')} />
        </Row>
        <div className="py-3">
          <p className="mb-2 font-extrabold">{tr('speechRate')}</p>
          <Segmented
            value={settings.speechRate}
            onChange={(v) => updateSettings({ speechRate: v })}
            options={[
              { value: 0.7, label: '🐢' },
              { value: 0.9, label: '🙂' },
              { value: 1.1, label: '🐇' },
            ]}
          />
          <Button variant="soft" className="mt-3 min-h-12" onClick={() => void speakText(tr('buddyGreet'))}>
            <Glyph name="speaker" size={20} /> {tr('testVoice')}
          </Button>
        </div>
      </Card>

      <SectionTitle>{tr('screenTime')}</SectionTitle>
      <Card>
        <Segmented
          value={settings.screenLimitMin}
          onChange={(v) => updateSettings({ screenLimitMin: v })}
          options={[0, 15, 30, 45, 60, 90].map((m) => ({ value: m, label: m === 0 ? tr('noLimit') : tr('min', { n: m }) }))}
        />
        <p className="mt-3 text-sm font-bold text-ink-soft">
          {tr('usedToday', { n: usedMin })}
          {left !== null ? ` · ${left} min` : ''}
        </p>
      </Card>

      <SectionTitle>{tr('pin')}</SectionTitle>
      <Card>
        <Row label={settings.parentPin ? tr('pinOn') : tr('pinOff')}>
          {settings.parentPin ? (
            <Button variant="soft" className="min-h-12 px-4" onClick={() => updateSettings({ parentPin: null })}>
              {tr('removePin')}
            </Button>
          ) : (
            <Button variant="primary" className="min-h-12 px-4" onClick={() => {
              setPin('');
              setPinOpen(true);
            }}>
              {tr('setPin')}
            </Button>
          )}
        </Row>
      </Card>

      <SectionTitle>{tr('hijriAdjust')}</SectionTitle>
      <Card>
        <Segmented
          value={settings.hijriOffset}
          onChange={(v) => updateSettings({ hijriOffset: v })}
          options={[-2, -1, 0, 1, 2].map((n) => ({ value: n, label: n > 0 ? `+${n}` : String(n) }))}
        />
        <p className="mt-2 text-sm font-semibold text-ink-soft">{tr('hijriNote')}</p>
      </Card>

      <SectionTitle>{tr('dataTitle')}</SectionTitle>
      <Card>
        <p className="font-semibold leading-relaxed">{tr('privacy')}</p>
        <Button variant="danger" className="mt-4 w-full" onClick={() => setConfirm(true)}>
          <Glyph name="trash" size={20} /> {tr('resetProgress')}
        </Button>
        {toast && <p className="mt-3 text-center font-bold text-[#2e9e6b]">{toast}</p>}
      </Card>
      <p className="mt-6 text-center text-sm font-semibold text-ink-soft">{tr('version', { v: APP_VERSION })}</p>

      <Modal open={confirm} onClose={() => setConfirm(false)} label={tr('resetProgress')}>
        <p className="text-lg font-bold">{tr('resetConfirm')}</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button variant="soft" onClick={() => setConfirm(false)}>
            {tr('cancel')}
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              resetProgress();
              setConfirm(false);
              setToast(tr('resetDone'));
            }}
          >
            {tr('resetYes')}
          </Button>
        </div>
      </Modal>

      <Modal open={pinOpen} onClose={() => setPinOpen(false)} label={tr('setPin')}>
        <p className="text-center text-lg font-extrabold">{tr('newPin')}</p>
        <div className="mt-3 flex justify-center gap-3" dir="ltr">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} className="grid h-14 w-12 place-items-center rounded-2xl bg-white text-2xl font-extrabold">
              {pin[i] ?? ''}
            </span>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3" dir="ltr">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'].map((k) => (
            <button
              key={k}
              type="button"
              disabled={k === 'ok' && pin.length !== 4}
              onClick={() => {
                if (k === 'del') setPin((p) => p.slice(0, -1));
                else if (k === 'ok') {
                  updateSettings({ parentPin: pin });
                  setPinOpen(false);
                } else setPin((p) => (p.length >= 4 ? p : p + k));
              }}
              className={`h-14 rounded-2xl text-2xl font-extrabold tactile disabled:opacity-40 ${k === 'ok' ? 'bg-teal text-white' : 'bg-white'}`}
              aria-label={k === 'del' ? 'Delete' : k === 'ok' ? 'OK' : k}
            >
              {k === 'del' ? <Glyph name="back" size={24} className="mx-auto" /> : k === 'ok' ? <Glyph name="check" size={26} className="mx-auto" /> : k}
            </button>
          ))}
        </div>
      </Modal>
    </Screen>
  );
}
