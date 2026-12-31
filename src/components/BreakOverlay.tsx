import { useState } from 'react';
import { useStore } from '../state/store';
import { useBackHandler } from '../state/nav';
import { dayKey } from '../lib/dates';
import { extendScreenTime } from '../lib/screenTime';
import { Mascot } from './art/Mascot';
import { Button } from './ui';
import { ParentalGate } from './ParentalGate';

/** Shown when the daily screen-time limit set by a parent is used up. */
export function BreakOverlay() {
  const { tr, setScreenTime } = useStore();
  const [gate, setGate] = useState(false);
  // Swallow the back button so the lock cannot be skipped.
  useBackHandler(true, () => true);
  return (
    <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-night-sky p-6 text-center text-[#e9e6ff]">
      <Mascot mood="sleepy" size={180} />
      <h1 className="mt-4 text-3xl font-extrabold text-gold">{tr('breakTitle')}</h1>
      <p className="mt-3 max-w-[340px] text-xl font-semibold leading-relaxed">{tr('breakText')}</p>
      <Button variant="night" className="mt-8" onClick={() => setGate(true)}>
        {tr('breakExtend')}
      </Button>
      <ParentalGate
        open={gate}
        onClose={() => setGate(false)}
        onSuccess={() => {
          setGate(false);
          setScreenTime((s) => extendScreenTime(s, dayKey(), 15));
        }}
      />
    </div>
  );
}
