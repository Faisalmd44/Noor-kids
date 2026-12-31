import { useCallback, useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { useStore } from '../state/store';
import { useNav } from '../state/nav';
import { LETTERS, letterById } from '../content/letters';
import { recordTrace } from '../lib/progress';
import { dilate, scoreTrace } from '../lib/trace';
import { sfx } from '../lib/sfx';
import { AudioButton, Button, Screen, StarRow, useStopOnLeave } from '../components/ui';
import { Glyph } from '../components/art/Glyph';
import { sayLetter } from './Qaida';

const BRUSHES = ['rainbow', '#ff6b6b', '#ff9f43', '#2ecc71', '#3a86ff', '#b05cff', '#ff5fa2'] as const;
type Brush = (typeof BRUSHES)[number];
const GRID = 64;

function letterFont(px: number) {
  return `700 ${px}px Amiri, 'Noto Naskh Arabic', serif`;
}

/** Draws the glyph centred using its real ink bounds (Arabic glyph metrics vary a lot). */
function drawGlyph(ctx: CanvasRenderingContext2D, glyph: string, size: number, mode: 'fill' | 'guide') {
  const fontPx = size * 0.8;
  ctx.font = letterFont(fontPx);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.direction = 'rtl';
  const m = ctx.measureText(glyph);
  const asc = m.actualBoundingBoxAscent || fontPx * 0.5;
  const desc = m.actualBoundingBoxDescent || fontPx * 0.2;
  const left = m.actualBoundingBoxLeft || 0;
  const right = m.actualBoundingBoxRight || 0;
  const x = size / 2 + (left - right) / 2;
  const y = size / 2 + (asc - desc) / 2;
  if (mode === 'fill') {
    ctx.fillStyle = '#000';
    ctx.fillText(glyph, x, y);
    return;
  }
  ctx.fillStyle = 'rgba(43,58,103,0.09)';
  ctx.fillText(glyph, x, y);
  ctx.setLineDash([Math.max(4, size / 60), Math.max(5, size / 45)]);
  ctx.lineWidth = Math.max(2, size / 140);
  ctx.strokeStyle = 'rgba(43,58,103,0.55)';
  ctx.strokeText(glyph, x, y);
  ctx.setLineDash([]);
}

export function Trace({ id }: { id: string }) {
  const { tr, award } = useStore();
  const nav = useNav();
  const letter = letterById(id) ?? LETTERS[0];
  const wrapRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef<HTMLCanvasElement>(null);
  const [size, setSize] = useState(320);
  const [brush, setBrush] = useState<Brush>('rainbow');
  const [result, setResult] = useState<{ stars: number } | null>(null);
  const [hint, setHint] = useState(false);
  const [hasInk, setHasInk] = useState(false);
  const target = useRef<{ target: boolean[]; allowed: boolean[] } | null>(null);
  const drawing = useRef<{ x: number; y: number; hue: number } | null>(null);
  useStopOnLeave();

  // Responsive square canvas.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize(Math.min(440, Math.floor(el.clientWidth))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const resetInk = useCallback(() => {
    const c = drawRef.current;
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height);
    setResult(null);
    setHint(false);
    setHasInk(false);
  }, []);

  // Render guide and build the scoring mask once fonts are ready.
  useEffect(() => {
    let cancelled = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const render = () => {
      if (cancelled) return;
      for (const c of [guideRef.current, drawRef.current]) {
        if (!c) continue;
        c.width = Math.round(size * dpr);
        c.height = Math.round(size * dpr);
        c.style.width = `${size}px`;
        c.style.height = `${size}px`;
        c.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      const g = guideRef.current?.getContext('2d');
      if (g) {
        g.clearRect(0, 0, size, size);
        drawGlyph(g, letter.glyph, size, 'guide');
      }
      const off = document.createElement('canvas');
      off.width = GRID;
      off.height = GRID;
      const o = off.getContext('2d', { willReadFrequently: true });
      if (o) {
        drawGlyph(o, letter.glyph, GRID, 'fill');
        const data = o.getImageData(0, 0, GRID, GRID).data;
        const t = Array.from({ length: GRID * GRID }, (_, i) => data[i * 4 + 3] > 100);
        target.current = { target: t, allowed: dilate(t, GRID, GRID, 4) };
      }
      setResult(null);
      setHasInk(false);
    };
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.load) {
      fonts.load(letterFont(100), letter.glyph).then(render, render);
    } else {
      render();
    }
    return () => {
      cancelled = true;
    };
  }, [letter.glyph, size]);

  const pos = (e: RPointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const strokeTo = (x: number, y: number) => {
    const ctx = drawRef.current?.getContext('2d');
    const d = drawing.current;
    if (!ctx || !d) return;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(16, size * 0.075);
    const dist = Math.hypot(x - d.x, y - d.y);
    d.hue = (d.hue + dist * 0.8) % 360;
    ctx.strokeStyle = brush === 'rainbow' ? `hsl(${d.hue} 90% 60%)` : brush;
    ctx.beginPath();
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();
    d.x = x;
    d.y = y;
  };

  const evaluate = (finalCheck: boolean) => {
    const c = drawRef.current;
    const t = target.current;
    if (!c || !t) return;
    const small = document.createElement('canvas');
    small.width = GRID;
    small.height = GRID;
    const s = small.getContext('2d', { willReadFrequently: true });
    if (!s) return;
    s.drawImage(c, 0, 0, GRID, GRID);
    const data = s.getImageData(0, 0, GRID, GRID).data;
    const drawn = Array.from({ length: GRID * GRID }, (_, i) => data[i * 4 + 3] > 30);
    const score = scoreTrace(t.target, drawn, t.allowed);
    if (score.stars === 3 || (finalCheck && score.stars > 0)) {
      setResult({ stars: score.stars });
      sfx.star();
      award((p) => recordTrace(p, letter.id, score.stars));
    } else if (finalCheck) {
      sfx.wrong();
      setHint(true);
    }
  };

  const idx = LETTERS.findIndex((l) => l.id === letter.id);
  const next = LETTERS[(idx + 1) % LETTERS.length];

  return (
    <Screen title={`${tr('traceIt')} · ${letter.name}`}>
      <div className="flex items-center justify-between gap-3">
        <p className="font-bold text-ink-soft">{tr('traceHint')}</p>
        <AudioButton id={`letter-${letter.id}`} size={52} label={tr('hearIt')} onPlay={() => void sayLetter(letter)} />
      </div>

      <div ref={wrapRef} className="mx-auto mt-3 w-full max-w-[440px]">
        <div
          className="relative mx-auto overflow-hidden rounded-[32px] border-4 border-white bg-[#fffdf6] shadow-[0_8px_0_rgba(43,58,103,0.1)]"
          style={{ width: size, height: size }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage: 'linear-gradient(rgba(143,211,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(143,211,255,.35) 1px, transparent 1px)',
              backgroundSize: `${size / 8}px ${size / 8}px`,
            }}
          />
          <canvas ref={guideRef} className="absolute inset-0" />
          <canvas
            ref={drawRef}
            className="absolute inset-0 touch-none"
            style={{ touchAction: 'none' }}
            onPointerDown={(e) => {
              if (result) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              const p = pos(e);
              drawing.current = { ...p, hue: Math.random() * 360 };
              strokeTo(p.x, p.y);
              setHasInk(true);
              setHint(false);
            }}
            onPointerMove={(e) => {
              if (!drawing.current) return;
              const p = pos(e);
              strokeTo(p.x, p.y);
            }}
            onPointerUp={() => {
              if (!drawing.current) return;
              drawing.current = null;
              evaluate(false);
            }}
            onPointerCancel={() => (drawing.current = null)}
          />
          {result && (
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/90 to-transparent p-4 pt-10 text-center animate-fade-in">
              <StarRow count={result.stars} />
              <p className="mt-1 text-lg font-extrabold">{result.stars === 3 ? tr('traceGreat') : tr('traceGood')}</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2" role="radiogroup" aria-label="Brush">
        {BRUSHES.map((b) => (
          <button
            key={b}
            type="button"
            role="radio"
            aria-checked={brush === b}
            aria-label={b === 'rainbow' ? 'Rainbow' : b}
            onClick={() => {
              sfx.tap();
              setBrush(b);
            }}
            className={`h-11 w-11 rounded-full border-4 transition-transform ${brush === b ? 'scale-110 border-ink' : 'border-white'}`}
            style={{
              background: b === 'rainbow' ? 'conic-gradient(#ff6b6b,#ffd54d,#2ecc71,#3a86ff,#b05cff,#ff6b6b)' : b,
            }}
          />
        ))}
      </div>

      <p className="mt-3 h-7 text-center text-lg font-bold text-[#c0392b]" aria-live="polite">
        {hint ? tr('traceMore') : ''}
      </p>

      <div className="mt-1 grid grid-cols-2 gap-3">
        <Button variant="soft" onClick={resetInk}>
          <Glyph name="eraser" size={22} /> {tr('clear')}
        </Button>
        {result ? (
          <Button variant="gold" onClick={() => nav.replace({ name: 'trace', id: next.id })}>
            {tr('nextLetter')} <Glyph name="next" size={22} className="rtl:rotate-180" />
          </Button>
        ) : (
          <Button variant="primary" disabled={!hasInk} onClick={() => evaluate(true)}>
            <Glyph name="check" size={22} /> {tr('checkTrace')}
          </Button>
        )}
      </div>
    </Screen>
  );
}
