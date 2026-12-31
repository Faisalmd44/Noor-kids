/**
 * Central audio player for Noor Kids.
 *
 * Every spoken thing is a Clip: an optional bundled-recording key plus the text to speak.
 *  1. If a recording exists in public/audio/ (listed at build time in `virtual:audio-manifest`)
 *     it is played with an HTMLAudioElement: play, pause, resume, replay, 0.8x slow speed.
 *  2. Otherwise (or if the file fails to load) the text is spoken by the warmest available
 *     text-to-speech voice (see voice.ts). This fallback is silent: no error, no delay.
 *
 * Only one sequence plays at a time; starting a new one stops the previous one.
 */
import manifest from 'virtual:audio-manifest';
import { buildAudioIndex, resolveAudio } from './audioPaths';
import { VOICE_RATE, cancelVoice, speakVoice } from './voice';

export const AR = 'ar-SA';
/** The slow-speed option for Qaida, Surahs and Duas. */
export const SLOW = 0.8;

export interface Clip {
  /** Recording key(s) relative to public/audio/, without extension. First existing one wins. */
  key?: string | readonly string[] | null;
  /** Text spoken by the fallback voice. */
  text: string;
  /** BCP-47 language of `text`. */
  lang: string;
}

export interface PlayOptions {
  /** Owner tag so UI controls know whether *they* are playing. */
  id?: string;
  /** 1 = normal, 0.8 = slow. */
  speed?: number;
  /** Pause between clips of a sequence, in ms. */
  gapMs?: number;
  /** Start again from the first clip after the last one. */
  loop?: boolean;
  onIndex?: (index: number) => void;
}

export type AudioStatus = 'idle' | 'playing' | 'paused';

export interface AudioState {
  status: AudioStatus;
  id: string | null;
  index: number;
  source: 'file' | 'voice' | null;
}

const IDLE: AudioState = { status: 'idle', id: null, index: -1, source: null };

interface Session {
  clips: Clip[];
  opts: PlayOptions;
  index: number;
  alive: boolean;
  paused: boolean;
  /** Resolves a pending wait when the session is resumed or stopped. */
  wake?: () => void;
  el?: HTMLAudioElement;
  finish: (ok: boolean) => void;
}

const base = (import.meta.env?.BASE_URL ?? './') + 'audio/';

class AudioService {
  /** Master switch (parent setting "Spoken audio"). */
  enabled = true;
  /** Parent "voice speed" setting; applies to the fallback voice only, recordings keep their natural pace. */
  voiceRate = 1;

  private index = buildAudioIndex(manifest);
  private broken = new Set<string>();
  private session: Session | null = null;
  private last: { clips: Clip[]; opts: PlayOptions } | null = null;
  private state: AudioState = IDLE;
  private listeners = new Set<(s: AudioState) => void>();
  private unavailable = new Set<() => void>();

  // ---- queries -----------------------------------------------------------------

  /** File (relative to public/audio/) for these key(s), or null. */
  fileFor(key: Clip['key']): string | null {
    const f = resolveAudio(this.index, key);
    return f && !this.broken.has(f) ? f : null;
  }

  has(key: Clip['key']): boolean {
    return this.fileFor(key) !== null;
  }

  getState(): AudioState {
    return this.state;
  }

  subscribe(fn: (s: AudioState) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  /** Called when neither a recording nor any TTS voice can play a clip. */
  onUnavailable(fn: () => void): () => void {
    this.unavailable.add(fn);
    return () => this.unavailable.delete(fn);
  }

  // ---- controls ----------------------------------------------------------------

  /** Plays one clip or a sequence. Resolves true when it finished, false when stopped/interrupted. */
  play(clips: Clip | Clip[], opts: PlayOptions = {}): Promise<boolean> {
    this.stop();
    const list = Array.isArray(clips) ? clips : [clips];
    this.last = { clips: list, opts };
    if (!this.enabled || list.length === 0) return Promise.resolve(false);
    return new Promise<boolean>((resolve) => {
      let settled = false;
      const s: Session = {
        clips: list,
        opts,
        index: 0,
        alive: true,
        paused: false,
        finish: (ok) => {
          if (settled) return;
          settled = true;
          s.alive = false;
          if (this.session === s) {
            this.session = null;
            this.set(IDLE);
          }
          resolve(ok);
        },
      };
      this.session = s;
      void this.run(s);
    });
  }

  pause(): void {
    const s = this.session;
    if (!s || s.paused) return;
    s.paused = true;
    if (s.el) s.el.pause();
    else cancelVoice(); // TTS cannot pause reliably on Android; the sentence restarts on resume.
    this.set({ ...this.state, status: 'paused' });
  }

  resume(): void {
    const s = this.session;
    if (!s || !s.paused) return;
    s.paused = false;
    this.set({ ...this.state, status: 'playing' });
    if (s.el) void s.el.play().catch(() => undefined);
    s.wake?.();
  }

  /** Play → pause → resume for the control owned by `id`; starts `start()` when that control is idle. */
  toggle(id: string, start: () => void): void {
    if (this.state.id === id && this.state.status === 'playing') this.pause();
    else if (this.state.id === id && this.state.status === 'paused') this.resume();
    else start();
  }

  /** Starts the last played clip/sequence again from the beginning. */
  replay(): Promise<boolean> {
    return this.last ? this.play(this.last.clips, this.last.opts) : Promise.resolve(false);
  }

  stop(): void {
    const s = this.session;
    if (!s) return;
    s.alive = false;
    this.session = null;
    if (s.el) {
      s.el.pause();
      s.el.src = '';
    }
    cancelVoice();
    s.wake?.();
    s.finish(false);
    this.set(IDLE);
  }

  // ---- internals ---------------------------------------------------------------

  private set(s: AudioState) {
    this.state = s;
    this.listeners.forEach((l) => l(s));
  }

  private waitWhilePaused(s: Session): Promise<void> {
    if (!s.paused || !s.alive) return Promise.resolve();
    return new Promise((r) => (s.wake = () => ((s.wake = undefined), r())));
  }

  private async sleep(s: Session, ms: number) {
    const end = Date.now() + ms;
    while (s.alive && Date.now() < end) {
      await new Promise((r) => setTimeout(r, Math.min(100, end - Date.now())));
      await this.waitWhilePaused(s);
    }
  }

  private async run(s: Session) {
    const { clips, opts } = s;
    do {
      for (s.index = 0; s.index < clips.length; s.index++) {
        if (!s.alive) return;
        await this.waitWhilePaused(s);
        if (!s.alive) return;
        opts.onIndex?.(s.index);
        const ok = await this.playClip(s, clips[s.index]);
        if (!s.alive) return;
        if (!ok) return s.finish(false);
        if (s.index < clips.length - 1 || opts.loop) await this.sleep(s, opts.gapMs ?? 350);
      }
    } while (opts.loop && s.alive);
    s.finish(true);
  }

  private async playClip(s: Session, clip: Clip): Promise<boolean> {
    const speed = s.opts.speed ?? 1;
    const file = this.fileFor(clip.key);
    if (file) {
      this.set({ status: s.paused ? 'paused' : 'playing', id: s.opts.id ?? null, index: s.index, source: 'file' });
      const r = await this.playFile(s, file, speed);
      if (r !== 'error') return r === 'done';
      this.broken.add(file); // Corrupt or unsupported file: use the voice from now on.
      if (!s.alive) return false;
    }
    this.set({ status: s.paused ? 'paused' : 'playing', id: s.opts.id ?? null, index: s.index, source: 'voice' });
    const rate = (clip.lang.startsWith('ar') ? VOICE_RATE.arabic : VOICE_RATE.speech) * this.voiceRate * speed;
    for (;;) {
      const r = await speakVoice(clip.text, clip.lang, rate);
      if (!s.alive) return false;
      if (r === 'done') return true;
      if (r === 'unavailable') {
        this.unavailable.forEach((f) => f());
        return false;
      }
      // Cancelled by pause(): wait, then say the clip again.
      if (!s.paused) return false;
      await this.waitWhilePaused(s);
      if (!s.alive) return false;
    }
  }

  private playFile(s: Session, file: string, speed: number): Promise<'done' | 'stopped' | 'error'> {
    return new Promise((resolve) => {
      const el = new Audio(base + file);
      el.preload = 'auto';
      el.playbackRate = speed;
      el.defaultPlaybackRate = speed;
      // Keep the reciter's natural pitch when slowed down.
      (el as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
      s.el = el;
      const done = (r: 'done' | 'stopped' | 'error') => {
        el.onended = el.onerror = null;
        if (s.el === el) s.el = undefined;
        resolve(r);
      };
      el.onended = () => done('done');
      el.onerror = () => done(s.alive ? 'error' : 'stopped');
      const watch = window.setInterval(() => {
        if (!s.alive) {
          window.clearInterval(watch);
          done('stopped');
        }
      }, 150);
      el.addEventListener('ended', () => window.clearInterval(watch));
      el.addEventListener('error', () => window.clearInterval(watch));
      if (!s.paused) {
        el.play().catch((e: unknown) => {
          // AbortError happens when we stop it ourselves; anything else means the file cannot play.
          if ((e as { name?: string })?.name !== 'AbortError') done(s.alive ? 'error' : 'stopped');
        });
      }
    });
  }
}

export const audio = new AudioService();
