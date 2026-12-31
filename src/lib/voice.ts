/**
 * Text-to-speech fallback, used only when no bundled recording exists for a clip.
 *
 * - Browser / dev: Web Speech API with the most natural voice available.
 * - Android app: the system TTS engine through @capacitor-community/text-to-speech
 *   (Android WebView does not implement Web Speech synthesis).
 *
 * Voices are tuned to sound warmer: a slightly softer pitch and a slower rate.
 */
import { Capacitor } from '@capacitor/core';
import { QueueStrategy, TextToSpeech } from '@capacitor-community/text-to-speech';

import { VOICE_PITCH, VOICE_VOLUME, pickBestVoice, splitForSpeech, type VoiceInfo } from './voicePick';

export { VOICE_RATE } from './voicePick';

export type VoiceResult = 'done' | 'cancelled' | 'unavailable';

const native = Capacitor.isNativePlatform();
let token = 0;
let webVoices: SpeechSynthesisVoice[] = [];
let nativeVoices: VoiceInfo[] | null = null;
const nativeChoice = new Map<string, { lang: string; voice?: number } | null>();

if (!native && typeof window !== 'undefined' && 'speechSynthesis' in window) {
  const load = () => (webVoices = window.speechSynthesis.getVoices());
  load();
  window.speechSynthesis.addEventListener?.('voiceschanged', load);
}

/** Cancels whatever the fallback voice is saying. */
export function cancelVoice(): void {
  token++;
  if (native) void TextToSpeech.stop().catch(() => undefined);
  else if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}

async function chooseNative(lang: string) {
  if (nativeChoice.has(lang)) return nativeChoice.get(lang)!;
  let choice: { lang: string; voice?: number } | null = null;
  try {
    const voices: VoiceInfo[] = nativeVoices ?? (await TextToSpeech.getSupportedVoices()).voices;
    nativeVoices = voices;
    const best = pickBestVoice(voices, lang);
    if (best) choice = { lang, voice: voices.indexOf(best) };
  } catch {
    nativeVoices = [];
  }
  if (!choice) {
    for (const c of [lang, lang.split('-')[0]]) {
      try {
        if ((await TextToSpeech.isLanguageSupported({ lang: c })).supported) {
          choice = { lang: c };
          break;
        }
      } catch {
        /* try next */
      }
    }
  }
  nativeChoice.set(lang, choice);
  return choice;
}

/** Speaks `text`. `rate` is the final multiplier (base × parent setting × slow). */
export async function speakVoice(text: string, lang: string, rate: number): Promise<VoiceResult> {
  cancelVoice();
  const my = ++token;
  const r = Math.max(0.4, Math.min(1.4, rate));
  if (native) {
    const choice = await chooseNative(lang);
    if (my !== token) return 'cancelled';
    if (!choice) return 'unavailable';
    try {
      for (const chunk of splitForSpeech(text, 400)) {
        if (my !== token) return 'cancelled';
        await TextToSpeech.speak({
          text: chunk,
          lang: choice.lang,
          voice: choice.voice,
          rate: r,
          pitch: VOICE_PITCH,
          volume: VOICE_VOLUME,
          queueStrategy: QueueStrategy.Flush,
        });
      }
      return my === token ? 'done' : 'cancelled';
    } catch {
      return my === token ? 'unavailable' : 'cancelled';
    }
  }

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return 'unavailable';
  const voice = pickBestVoice(webVoices, lang);
  if (!voice && webVoices.length > 0) return 'unavailable';
  const chunks = splitForSpeech(text);
  return new Promise<VoiceResult>((resolve) => {
    let i = 0;
    const next = () => {
      if (my !== token) return resolve('cancelled');
      if (i >= chunks.length) return resolve('done');
      const u = new SpeechSynthesisUtterance(chunks[i++]);
      u.lang = lang; // Always the requested tag: ar-SA, hi-IN, ur-PK, en-US/en-IN.
      if (voice) u.voice = voice;
      u.rate = r;
      u.pitch = VOICE_PITCH;
      u.volume = VOICE_VOLUME;
      u.onend = next;
      u.onerror = () => resolve(my === token ? 'unavailable' : 'cancelled');
      window.speechSynthesis.speak(u);
    };
    next();
  });
}
