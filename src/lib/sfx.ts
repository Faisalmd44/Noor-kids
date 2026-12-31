/** Tiny synthesized sound effects (no audio files, works offline). */
let ctx: AudioContext | null = null;
let enabled = true;

export function setSfxEnabled(on: boolean) {
  enabled = on;
}

function ac(): AudioContext | null {
  if (!enabled || typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  ctx ??= new Ctor();
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.12) {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + start;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  tap: () => tone(660, 0, 0.09, 'triangle', 0.08),
  flip: () => {
    tone(520, 0, 0.07, 'triangle', 0.07);
    tone(780, 0.05, 0.08, 'triangle', 0.06);
  },
  pop: () => tone(880, 0, 0.12, 'sine', 0.1),
  wrong: () => {
    tone(330, 0, 0.16, 'sine', 0.09);
    tone(262, 0.12, 0.22, 'sine', 0.08);
  },
  success: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.22, 'triangle', 0.1)),
  star: () => [1047, 1319, 1568].forEach((f, i) => tone(f, i * 0.06, 0.18, 'sine', 0.08)),
  fanfare: () =>
    [523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.26, i % 2 ? 'sine' : 'triangle', 0.1)),
};
