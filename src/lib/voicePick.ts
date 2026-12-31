/** Pure helpers for the text-to-speech fallback: voice ranking, tuning and text splitting. */

export const VOICE_PITCH = 0.96;
export const VOICE_VOLUME = 0.92;
/** Base rates before the parent's speed setting and the 0.8x slow option are applied. */
export const VOICE_RATE = { arabic: 0.78, speech: 0.88 } as const;

export interface VoiceInfo {
  name: string;
  lang: string;
  localService?: boolean;
}

const QUALITY = /natural|neural|premium|enhanced|wavenet|studio|online/i;
const FEMALE =
  /female|woman|girl|samantha|victoria|karen|moira|tessa|fiona|zira|aria|jenny|sonia|libby|natasha|clara|emma|ava|allison|susan|serena|salma|zariyah|hoda|laila|mariam|amira|swara|kalpana|heera|neerja|lekha|uzma|gul|-x-(tpc|tpf|sfg|iob|iog|arz|hia|hie|cfn)-/i;
const MALE = /\bmale\b|david|mark|guy|daniel|\balex\b|fred|ryan|hamed|naayf|shakir|\basad\b|prabhat|ravi|hemant|madhur|-x-(iom|iol|tpd|ard|hic|hid)-/i;

/** Higher is better; negative means the voice does not speak this language. */
export function scoreVoice(v: VoiceInfo, lang: string): number {
  const want = lang.toLowerCase().replace('_', '-');
  const have = v.lang.toLowerCase().replace('_', '-');
  const base = want.split('-')[0];
  let s: number;
  if (have === want) s = 100;
  else if (have.split('-')[0] === base) s = 80;
  else return -1;
  if (QUALITY.test(v.name)) s += 20;
  if (/google/i.test(v.name)) s += 8;
  if (FEMALE.test(v.name)) s += 12;
  if (MALE.test(v.name)) s -= 12;
  // Offline-friendly voices are preferred: the app itself never goes online.
  if (v.localService === false || /network/i.test(v.name)) s -= 6;
  return s;
}

export function pickBestVoice<V extends VoiceInfo>(voices: readonly V[], lang: string): V | undefined {
  let best: V | undefined;
  let bestScore = -1;
  for (const v of voices) {
    const sc = scoreVoice(v, lang);
    if (sc > bestScore) {
      best = v;
      bestScore = sc;
    }
  }
  return best;
}

/** Chrome stops long utterances after ~15 s, so long text is split into sentences. */
export function splitForSpeech(text: string, max = 180): string[] {
  const parts = text
    .split(/(?<=[.!?؟।۔])\s+/u)
    .map((s) => s.trim())
    .filter(Boolean);
  const out: string[] = [];
  for (const p of parts) {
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
