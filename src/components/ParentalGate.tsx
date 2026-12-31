import { useEffect, useState } from 'react';
import { useStore } from '../state/store';
import { sfx } from '../lib/sfx';
import { Modal } from './ui';
import { Glyph } from './art/Glyph';

function newQuestion() {
  const a = 3 + Math.floor(Math.random() * 7);
  const b = 3 + Math.floor(Math.random() * 7);
  return { a, b, answer: String(a * b) };
}

/** Grown-up check: the parent PIN when set, otherwise a multiplication question young children cannot solve. */
export function ParentalGate({ open, onClose, onSuccess }: { open: boolean; onClose: () => void; onSuccess: () => void }) {
  const { settings, tr } = useStore();
  const [q, setQ] = useState(newQuestion);
  const [input, setInput] = useState('');
  const [wrong, setWrong] = useState(false);
  const usePin = !!settings.parentPin;
  const expected = usePin ? settings.parentPin! : q.answer;

  useEffect(() => {
    if (open) {
      setQ(newQuestion());
      setInput('');
      setWrong(false);
    }
  }, [open]);

  const press = (k: string) => {
    sfx.tap();
    setWrong(false);
    if (k === 'del') return setInput((s) => s.slice(0, -1));
    if (k === 'ok') {
      if (input === expected) {
        onSuccess();
      } else {
        sfx.wrong();
        setWrong(true);
        setInput('');
        if (!usePin) setQ(newQuestion());
      }
      return;
    }
    setInput((s) => (s.length >= 4 ? s : s + k));
  };

  return (
    <Modal open={open} onClose={onClose} label={tr('gateTitle')}>
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lilac text-ink">
          <Glyph name="lock" size={26} />
        </span>
        <h2 className="flex-1 text-xl font-extrabold">{tr('gateTitle')}</h2>
        <button type="button" onClick={onClose} aria-label={tr('close')} className="grid h-11 w-11 place-items-center rounded-full bg-white">
          <Glyph name="close" size={20} />
        </button>
      </div>
      <p className="mt-4 text-center text-lg font-bold" dir="ltr">
        {usePin ? tr('gatePin') : tr('gateMath', { a: q.a, b: q.b })}
      </p>
      <div className="mt-3 flex justify-center gap-3" dir="ltr">
        {Array.from({ length: usePin ? 4 : Math.max(2, expected.length) }, (_, i) => (
          <span key={i} className={`grid h-14 w-12 place-items-center rounded-2xl text-2xl font-extrabold ${wrong ? 'bg-[#ffe1e3] animate-wiggle' : 'bg-white'}`}>
            {usePin ? (input[i] ? '•' : '') : (input[i] ?? '')}
          </span>
        ))}
      </div>
      <p className="mt-2 h-6 text-center font-bold text-[#c0392b]" aria-live="assertive">
        {wrong ? tr('gateWrong') : ''}
      </p>
      <div className="mt-2 grid grid-cols-3 gap-3" dir="ltr">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'].map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => press(k)}
            className={`h-14 rounded-2xl text-2xl font-extrabold tactile ${k === 'ok' ? 'bg-teal text-white' : 'bg-white'}`}
            aria-label={k === 'del' ? 'Delete' : k === 'ok' ? 'OK' : k}
          >
            {k === 'del' ? <Glyph name="back" size={24} className="mx-auto" /> : k === 'ok' ? <Glyph name="check" size={26} className="mx-auto" /> : k}
          </button>
        ))}
      </div>
    </Modal>
  );
}
