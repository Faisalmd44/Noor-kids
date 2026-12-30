import { useEffect, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { useStore, COLORING_PREFIX } from '../state/store';
import { useNav } from '../state/nav';
import { COLORING_PAGES, PALETTE, coloringById, type ColoringPage } from '../content/coloring';
import { recordCompletion } from '../lib/progress';
import { loadJSON, saveJSON } from '../lib/storage';
import { sfx } from '../lib/sfx';
import { Button, Screen, Segmented } from '../components/ui';
import { Glyph } from '../components/art/Glyph';

interface Saved {
  fills: Record<string, string>;
  drawing?: string;
}

const load = (id: string): Saved => loadJSON<Saved>(COLORING_PREFIX + id, { fills: {} });

function Picture({ page, fills, onTap }: { page: ColoringPage; fills: Record<string, string>; onTap?: (id: string) => void }) {
  return (
    <svg viewBox="0 0 300 300" className="block h-full w-full" aria-hidden={!onTap}>
      {page.regions.map((r) => (
        <path
          key={r.id}
          d={r.d}
          fill={fills[r.id] ?? '#ffffff'}
          fillRule="evenodd"
          stroke="#2b3a67"
          strokeWidth={3}
          strokeLinejoin="round"
          onClick={onTap ? () => onTap(r.id) : undefined}
          style={{ transition: 'fill 200ms ease' }}
        />
      ))}
      {page.details?.map((d, i) => (
        <path key={i} d={d} fill="none" stroke="#2b3a67" strokeWidth={3} strokeLinecap="round" pointerEvents="none" />
      ))}
    </svg>
  );
}

export function ColoringList() {
  const { tr, progress } = useStore();
  const nav = useNav();
  return (
    <Screen title={tr('coloringTitle')}>
      <div className="grid grid-cols-2 gap-4">
        {COLORING_PAGES.map((p) => {
          const saved = load(p.id);
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                sfx.tap();
                nav.push({ name: 'color', id: p.id });
              }}
              className="relative overflow-hidden rounded-[28px] bg-white p-2 tactile"
            >
              <div className="relative aspect-square overflow-hidden rounded-[22px]">
                <Picture page={p} fills={saved.fills} />
                {saved.drawing && <img src={saved.drawing} alt="" className="pointer-events-none absolute inset-0 h-full w-full" />}
              </div>
              <p className="py-2 text-lg font-extrabold">{tr(p.title)}</p>
              {progress.coloring.includes(p.id) && (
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

export function ColorPage({ id }: { id: string }) {
  const { tr, award, progress } = useStore();
  const page = coloringById(id) ?? COLORING_PAGES[0];
  const [fills, setFills] = useState<Record<string, string>>(() => load(page.id).fills);
  const [history, setHistory] = useState<Record<string, string>[]>([]);
  const [color, setColor] = useState(PALETTE[2]);
  const [mode, setMode] = useState<'fill' | 'draw'>('fill');
  const [thick, setThick] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const saveTimer = useRef<number | undefined>(undefined);

  const persist = (nextFills: Record<string, string>) => {
    window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      const c = canvasRef.current;
      const drawing = c && c.dataset.dirty === '1' ? c.toDataURL('image/png') : load(page.id).drawing;
      saveJSON(COLORING_PREFIX + page.id, { fills: nextFills, drawing } satisfies Saved);
    }, 400);
  };

  // Size the drawing layer and restore any saved doodles.
  useEffect(() => {
    const c = canvasRef.current;
    const box = boxRef.current;
    if (!c || !box) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = box.clientWidth;
    c.width = Math.round(size * dpr);
    c.height = Math.round(size * dpr);
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const saved = load(page.id).drawing;
    if (saved) {
      const img = new Image();
      img.onload = () => {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        ctx.restore();
      };
      img.src = saved;
    }
    return () => window.clearTimeout(saveTimer.current);
  }, [page.id]);

  const fill = (regionId: string) => {
    if (mode !== 'fill') return;
    sfx.pop();
    setHistory((h) => [...h.slice(-30), fills]);
    const next = { ...fills, [regionId]: color };
    setFills(next);
    persist(next);
  };

  const pos = (e: RPointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const line = (x: number, y: number) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !last.current) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = thick ? 18 : 7;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();
    last.current = { x, y };
    canvasRef.current!.dataset.dirty = '1';
  };

  const clearAll = () => {
    sfx.tap();
    setHistory((h) => [...h, fills]);
    setFills({});
    const c = canvasRef.current;
    if (c) {
      c.getContext('2d')?.clearRect(0, 0, c.width, c.height);
      c.dataset.dirty = '1';
    }
    persist({});
  };

  const undo = () => {
    const prev = history[history.length - 1];
    if (!prev) return;
    sfx.tap();
    setHistory((h) => h.slice(0, -1));
    setFills(prev);
    persist(prev);
  };

  const done = progress.coloring.includes(page.id);

  return (
    <Screen title={tr(page.title)}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <Segmented
          value={mode}
          onChange={setMode}
          options={[
            { value: 'fill', label: tr('fillMode') },
            { value: 'draw', label: tr('drawMode') },
          ]}
        />
        <div className="flex gap-2">
          <button type="button" aria-label={tr('undo')} onClick={undo} className="grid h-11 w-11 place-items-center rounded-full bg-white shadow">
            <Glyph name="undo" size={20} />
          </button>
          <button type="button" aria-label={tr('clear')} onClick={clearAll} className="grid h-11 w-11 place-items-center rounded-full bg-white shadow">
            <Glyph name="trash" size={20} />
          </button>
        </div>
      </div>

      <div ref={boxRef} className="relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-[30px] border-4 border-white bg-white shadow-[0_8px_0_rgba(43,58,103,0.1)]">
        <Picture page={page} fills={fills} onTap={fill} />
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full ${mode === 'draw' ? '' : 'pointer-events-none'}`}
          style={{ touchAction: mode === 'draw' ? 'none' : 'pan-y' }}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            last.current = pos(e);
            const p = pos(e);
            line(p.x, p.y);
          }}
          onPointerMove={(e) => {
            if (!last.current) return;
            const p = pos(e);
            line(p.x, p.y);
          }}
          onPointerUp={() => {
            last.current = null;
            persist(fills);
          }}
          onPointerCancel={() => (last.current = null)}
        />
      </div>

      <div className="mt-4 grid grid-cols-6 gap-2.5" role="radiogroup" aria-label="Colors">
        {PALETTE.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={color === c}
            aria-label={c}
            onClick={() => {
              sfx.tap();
              setColor(c);
            }}
            className={`aspect-square rounded-full border-4 transition-transform ${color === c ? 'scale-110 border-ink' : 'border-white'} shadow`}
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      {mode === 'draw' && (
        <div className="mt-3 flex justify-center">
          <Segmented
            value={thick ? 'b' : 's'}
            onChange={(v) => setThick(v === 'b')}
            options={[
              { value: 's', label: '•' },
              { value: 'b', label: '●' },
            ]}
          />
        </div>
      )}
      <p className="mt-3 text-center text-sm font-semibold text-ink-soft">{tr('autoSaved')}</p>
      <Button variant="gold" className="mt-3 w-full" onClick={() => award((p) => recordCompletion(p, 'coloring', page.id), { message: tr('finished') })}>
        <Glyph name="check" size={22} /> {done ? tr('learnedDone') : tr('finished')}
      </Button>
    </Screen>
  );
}
