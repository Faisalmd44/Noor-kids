/**
 * Naming conventions for bundled audio in `public/audio/`.
 *
 * A "key" is a path relative to `public/audio/` without the file extension,
 * e.g. `letters/alif`. Any of AUDIO_EXTS may be used; `.mp3` is preferred when
 * several exist. This module is dependency-free so it can be unit-tested and
 * used by the README generator script.
 */

export const AUDIO_EXTS = ['mp3', 'm4a', 'ogg', 'wav'] as const;

export const pad2 = (n: number) => String(n).padStart(2, '0');

export const audioKey = {
  /** `letters/alif` */
  letter: (letterId: string) => `letters/${letterId}`,
  /** `duas/sleeping` */
  dua: (file: string) => `duas/${file}`,
  /** One ayah: `surahs/fatiha/01`. */
  ayah: (surahId: string, n: number) => `surahs/${surahId}/${pad2(n)}`,
  /** Whole surah in one file: `surahs/fatiha`. Used for "Play all" when per-ayah files are missing. */
  surah: (surahId: string) => `surahs/${surahId}`,
  /** One story page narrated in a UI language: `stories/nuh/en/01`. */
  storyPage: (storyId: string, lang: string, n: number) => `stories/${storyId}/${lang}/${pad2(n)}`,
  /** The closing lesson of a story: `stories/nuh/en/moral`. */
  storyMoral: (storyId: string, lang: string) => `stories/${storyId}/${lang}/moral`,
  /** Buddy phrase. Tries the language folder first, then the shared file: [`buddy/ur/shabash`, `buddy/shabash`]. */
  buddy: (clip: string, lang: string) => [`buddy/${lang}/${clip}`, `buddy/${clip}`],
};

/** Buddy phrases that can be pre-recorded, by file name. */
export const BUDDY_CLIPS = {
  salam: 'Assalamu Alaikum! I am Noor.',
  shabash: 'MashaAllah, Shabash!',
  subhanallah: 'SubhanAllah, well done!',
  alhamdulillah: 'Alhamdulillah, you did it!',
  'try-again': 'Good try! You can do it!',
  'lets-learn': 'What shall we learn today?',
} as const;
export type BuddyClip = keyof typeof BUDDY_CLIPS;

/** Maps each key (path without extension) to its file, preferring mp3 over other formats. */
export function buildAudioIndex(files: readonly string[]): Map<string, string> {
  const rank = (f: string) => AUDIO_EXTS.indexOf(f.slice(f.lastIndexOf('.') + 1).toLowerCase() as (typeof AUDIO_EXTS)[number]);
  const index = new Map<string, string>();
  for (const raw of files) {
    const f = raw.replace(/\\/g, '/').replace(/^\/+/, '');
    const r = rank(f);
    if (r < 0) continue;
    const key = f.slice(0, f.lastIndexOf('.'));
    const prev = index.get(key);
    if (!prev || r < rank(prev)) index.set(key, f);
  }
  return index;
}

/** First key in `keys` that has a file, as a file path relative to `public/audio/`. */
export function resolveAudio(index: ReadonlyMap<string, string>, keys: string | readonly string[] | null | undefined): string | null {
  if (!keys) return null;
  for (const k of typeof keys === 'string' ? [keys] : keys) {
    const f = index.get(k);
    if (f) return f;
  }
  return null;
}
