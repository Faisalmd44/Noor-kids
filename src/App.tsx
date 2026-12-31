import { useEffect, useState } from 'react';
import { Capacitor, SystemBars, SystemBarsStyle } from '@capacitor/core';
import { NavProvider, useNav } from './state/nav';
import { StoreProvider, useScreenTimeTicker, useStore } from './state/store';
import { BedtimeProvider, useBedtime } from './state/bedtime';
import type { Route } from './state/routes';
import { isOverLimit } from './lib/screenTime';
import { dayKey } from './lib/dates';
import { audio } from './lib/audioService';
import { CelebrationOverlay } from './components/Celebration';
import { BreakOverlay } from './components/BreakOverlay';
import { Home } from './screens/Home';
import { Qaida } from './screens/Qaida';
import { Trace } from './screens/Trace';
import { SurahDetail, Surahs } from './screens/Surahs';
import { DuaDetail, Duas } from './screens/Duas';
import { Adab } from './screens/Adab';
import { Stories, StoryReader } from './screens/Stories';
import { GuideDetail, Guides } from './screens/Guides';
import { MatchGame, Play, Quiz } from './screens/Play';
import { ColorPage, ColoringList } from './screens/Coloring';
import { Deeds } from './screens/Deeds';
import { Rewards } from './screens/Rewards';
import { Bedtime, GoodNightOverlay } from './screens/Bedtime';
import { SpecialDays } from './screens/SpecialDays';
import { Parents } from './screens/Parents';
import { Onboarding } from './screens/Onboarding';

function renderRoute(r: Route) {
  switch (r.name) {
    case 'home':
      return <Home />;
    case 'qaida':
      return <Qaida />;
    case 'trace':
      return <Trace id={r.id} />;
    case 'surahs':
      return <Surahs />;
    case 'surah':
      return <SurahDetail id={r.id} bedtime={r.bedtime} />;
    case 'duas':
      return <Duas />;
    case 'dua':
      return <DuaDetail id={r.id} bedtime={r.bedtime} />;
    case 'adab':
      return <Adab />;
    case 'stories':
      return <Stories />;
    case 'story':
      return <StoryReader id={r.id} bedtime={r.bedtime} />;
    case 'guides':
      return <Guides />;
    case 'guide':
      return <GuideDetail id={r.id} />;
    case 'play':
      return <Play />;
    case 'match':
      return <MatchGame />;
    case 'quiz':
      return <Quiz kind={r.kind} />;
    case 'coloring':
      return <ColoringList />;
    case 'color':
      return <ColorPage id={r.id} />;
    case 'deeds':
      return <Deeds />;
    case 'rewards':
      return <Rewards />;
    case 'bedtime':
      return <Bedtime />;
    case 'special':
      return <SpecialDays />;
    case 'parents':
      return <Parents />;
  }
}

const NIGHT_ROUTES = new Set(['bedtime']);
const isNight = (r: Route) => NIGHT_ROUTES.has(r.name) || ('bedtime' in r && !!r.bedtime);

function VoiceNotice() {
  const { tr } = useStore();
  const [show, setShow] = useState(false);
  useEffect(() => {
    let shown = false;
    return audio.onUnavailable(() => {
      if (shown) return;
      shown = true;
      setShow(true);
      window.setTimeout(() => setShow(false), 6000);
    });
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-[65] safe-x pb-[calc(var(--sab)+16px)]" role="status">
      <button type="button" onClick={() => setShow(false)} className="mx-auto block max-w-[520px] rounded-[22px] bg-ink px-5 py-3 text-start font-semibold text-white shadow-xl">
        {tr('voiceMissing')}
      </button>
    </div>
  );
}

function Shell() {
  const { route, depth } = useNav();
  const { settings, screenTime } = useStore();
  const bedtime = useBedtime();
  useScreenTimeTicker();
  const night = isNight(route);

  // Status bar icons: light on our dark headers.
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;
    void SystemBars.setStyle({ style: SystemBarsStyle.Dark }).catch(() => undefined);
  }, [night]);

  // Leaving bedtime for the home screen cancels the sleep timer.
  useEffect(() => {
    if (route.name === 'home' && bedtime.endAt !== null) bedtime.cancel();
  }, [route.name, bedtime]);

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', night ? '#0f2240' : '#163a5f');
  }, [night]);

  const locked = route.name !== 'parents' && isOverLimit(screenTime, settings.screenLimitMin, dayKey());

  if (!settings.onboarded) return <Onboarding />;

  return (
    <>
      <div key={`${depth}:${JSON.stringify(route)}`} className="animate-fade-in">
        {renderRoute(route)}
      </div>
      <CelebrationOverlay />
      <GoodNightOverlay />
      <VoiceNotice />
      {locked && <BreakOverlay />}
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <NavProvider>
        <BedtimeProvider>
          <Shell />
        </BedtimeProvider>
      </NavProvider>
    </StoreProvider>
  );
}
