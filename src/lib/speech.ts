import { Capacitor } from '@capacitor/core';
import { TextToSpeech, QueueStrategy } from '@capacitor-community/text-to-speech';
import { AUDIO_CLIPS } from '../content/audioClips';

export interface SayOptions {
  /** BCP-47 language, e.g. "ar-SA", "en-US". */
  lang: string;
  /** Multiplier applied on top of the user's speech-rate setting. */
  rate?: number;
  pitch?: number;
  /** Recorded clip id to prefer over TTS (see content/audioClips.ts). */
  clipId?: string;
}

type Listener = (speaking: boolean) => void;
type ErrorListener = () => void;

/** Chrome's Web Speech stops long utterances after ~15 s, so long text is split into sentences. */
export function splitForSpeech(text: string, max = 180): string[] {
  const parts = text
    .split(/(?<=[.!?؟।۔])\s+/u)
    .map((s) => s.trim())
    .filter(Boolean);
  const out: string[] = [];
  for (const p of parts) {
    if (p.length <= max) {
      out.push(p);
      continue;
    }
    let rest = p;
    while (rest.length > max) {
      const cut = rest.lastIndexOf(' ', max);
      const at = cut > 40 ? cut : max;
      out.push(rest.slice(0, at).trim());
      rest = rest.slice(at).trim();
    }
    if (rest) out.push(rest);
  }
  return out.length ? out : [text];
}

/**
 * Speech engine with three back-ends, in priority order:
 *  1. bundled audio clips (if registered)
 *  2. native Android TTS through @capacitor-community/text-to-speech
 *  3. Web Speech API (browser / dev)
 * Every call to `say` cancels what is currently playing.
 */
class Speaker {
  enabled = true;
  baseRate = 0.9;
  private token = 0;
  private session = 0;
  private audio: HTMLAudioElement | null = null;
  private listeners = new Set<Listener>();
  private errorListeners = new Set<ErrorListener>();
  private native = Capacitor.isNativePlatform();
  private voices: SpeechSynthesisVoice[] = [];
  private langCache = new Map<string, boolean>();

  constructor() {
    if (!this.native && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const load = () => (this.voices = window.speechSynthesis.getVoices());
      load();
      window.speechSynthesis.addEventListener?.('voiceschanged', load);
    }
  }

  onChange(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  onUnavailable(fn: ErrorListener): () => void {
    this.errorListeners.add(fn);
    return () => this.errorListeners.delete(fn);
  }

  private emit(speaking: boolean) {
    this.listeners.forEach((l) => l(speaking));
  }

  /** Stops everything. Pending `say` / `sayAll` promises resolve with `false`. */
  stop(): void {
    this.session++;
    this.token++;
    this.halt();
    this.emit(false);
  }

  private halt(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio = null;
    }
    if (this.native) {
      void TextToSpeech.stop().catch(() => undefined);
    } else if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  /** Speaks text. Resolves `true` when finished, `false` when interrupted or unavailable. */
  say(text: string, opts: SayOptions): Promise<boolean> {
    this.session++;
    return this.speakOne(text, opts);
  }

  private async speakOne(text: string, opts: SayOptions): Promise<boolean> {
    const my = ++this.token;
    this.halt();
    if (!this.enabled || !text.trim()) {
      this.emit(false);
      return false;
    }
    this.emit(true);
    try {
      const clip = opts.clipId ? AUDIO_CLIPS[opts.clipId] : undefined;
      let ok: boolean;
      if (clip) ok = await this.playClip(clip, opts.rate ?? 1, my);
      else if (this.native) ok = await this.sayNative(text, opts, my);
      else ok = await this.sayWeb(text, opts, my);
      return ok && my === this.token;
    } finally {
      if (my === this.token) this.emit(false);
    }
  }

  /** Speaks a list one after another. Any other `say`/`stop` call interrupts it. */
  async sayAll(items: { text: string; opts: SayOptions }[], onIndex?: (i: number) => void, gapMs = 350): Promise<boolean> {
    const session = ++this.session;
    for (let i = 0; i < items.length; i++) {
      if (session !== this.session) return false;
      onIndex?.(i);
      const ok = await this.speakOne(items[i].text, items[i].opts);
      if (!ok || session !== this.session) return false;
      await new Promise((r) => setTimeout(r, gapMs));
    }
    return session === this.session;
  }

  private rate(opts: SayOptions) {
    return Math.max(0.3, Math.min(1.5, this.baseRate * (opts.rate ?? 1)));
  }

  private playClip(src: string, rate: number, my: number): Promise<boolean> {
    return new Promise((resolve) => {
      const a = new Audio(src);
      a.playbackRate = Math.max(0.5, Math.min(1.5, rate * this.baseRate));
      this.audio = a;
      a.onended = () => resolve(my === this.token);
      a.onerror = () => resolve(false);
      a.play().catch(() => resolve(false));
    });
  }

  private async nativeLang(lang: string): Promise<string | null> {
    const candidates = [lang, lang.split('-')[0]];
    for (const c of candidates) {
      if (!this.langCache.has(c)) {
        try {
          const { supported } = await TextToSpeech.isLanguageSupported({ lang: c });
          this.langCache.set(c, supported);
        } catch {
          this.langCache.set(c, false);
        }
      }
      if (this.langCache.get(c)) return c;
    }
    return null;
  }

  private async sayNative(text: string, opts: SayOptions, my: number): Promise<boolean> {
    const lang = await this.nativeLang(opts.lang);
    if (my !== this.token) return false;
    if (!lang) {
      this.errorListeners.forEach((l) => l());
      return false;
    }
    try {
      for (const chunk of splitForSpeech(text, 400)) {
        if (my !== this.token) return false;
        await TextToSpeech.speak({
          text: chunk,
          lang,
          rate: this.rate(opts),
          pitch: opts.pitch ?? 1.05,
          volume: 1,
          queueStrategy: QueueStrategy.Flush,
        });
      }
      return my === this.token;
    } catch {
      return false;
    }
  }

  private pickVoice(lang: string): SpeechSynthesisVoice | undefined {
    const base = lang.split('-')[0];
    return (
      this.voices.find((v) => v.lang === lang) ??
      this.voices.find((v) => v.lang.replace('_', '-').startsWith(base))
    );
  }

  private sayWeb(text: string, opts: SayOptions, my: number): Promise<boolean> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      this.errorListeners.forEach((l) => l());
      return Promise.resolve(false);
    }
    const synth = window.speechSynthesis;
    const voice = this.pickVoice(opts.lang);
    if (!voice && this.voices.length > 0) {
      this.errorListeners.forEach((l) => l());
    }
    const chunks = splitForSpeech(text);
    return new Promise((resolve) => {
      let i = 0;
      const next = () => {
        if (my !== this.token) return resolve(false);
        if (i >= chunks.length) return resolve(true);
        const u = new SpeechSynthesisUtterance(chunks[i++]);
        u.lang = voice?.lang ?? opts.lang;
        if (voice) u.voice = voice;
        u.rate = this.rate(opts);
        u.pitch = opts.pitch ?? 1.05;
        u.onend = next;
        u.onerror = () => resolve(false);
        synth.speak(u);
      };
      next();
    });
  }
}

export const speaker = new Speaker();

export const AR = 'ar-SA';
