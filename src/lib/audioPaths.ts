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

/**
 * Folders tried for a UI language, in order. Hinglish has no recordings of its own: its sentences
 * are the Hindi ones written in Roman letters, so the Hindi narration is used.
 */
export const audioLangFolders = (lang: string): string[] => (lang === 'hing' ? ['hing', 'hi'] : [lang]);
const perLang = (lang: string, path: (l: string) => string) => audioLangFolders(lang).map(path);

export const audioKey = {
  /** Letter name: `letters/alif` */
  letter: (letterId: string) => `letters/${letterId}`,
  /** Example word for a letter (e.g. أَسَد for Alif): `letters/examples/alif` */
  letterExample: (letterId: string) => `letters/examples/${letterId}`,
  /** Arabic dua: `duas/sleeping` */
  dua: (file: string) => `duas/${file}`,
  /** Meaning of a dua in a UI language: [`duas/meaning/ur/sleeping`] */
  duaMeaning: (file: string, lang: string) => perLang(lang, (l) => `duas/meaning/${l}/${file}`),
  /** One ayah: `surahs/fatiha/01`. */
  ayah: (surahId: string, n: number) => `surahs/${surahId}/${pad2(n)}`,
  /** Whole surah in one file: `surahs/fatiha`. Used for "Play all" when per-ayah files are missing. */
  surah: (surahId: string) => `surahs/${surahId}`,
  /** One story page: [`stories/nuh/en/01`] (Hinglish: [`stories/nuh/hing/01`, `stories/nuh/hi/01`]). */
  storyPage: (storyId: string, lang: string, n: number) => perLang(lang, (l) => `stories/${storyId}/${l}/${pad2(n)}`),
  /** The closing lesson of a story: [`stories/nuh/en/moral`] */
  storyMoral: (storyId: string, lang: string) => perLang(lang, (l) => `stories/${storyId}/${l}/moral`),
  /** Buddy phrase, language folder first, then an optional shared file: [`buddy/ur/shabash`, `buddy/shabash`]. */
  buddy: (clip: string, lang: string) => [...perLang(lang, (l) => `buddy/${l}/${clip}`), `buddy/${clip}`],
  /** Short Arabic phrase from the Wudu/Salah guides or manners cards: `phrases/salah-02` */
  phrase: (id: string) => `phrases/${id}`,
  /** Meaning of one ayah: [`surahs/meaning/en/fatiha/01`] */
  ayahMeaning: (surahId: string, n: number, lang: string) => perLang(lang, (l) => `surahs/meaning/${l}/${surahId}/${pad2(n)}`),
  /** Wudu / Salah step instruction (title + text): [`guides/en/wudu-01`] */
  guideStep: (guideId: string, stepIndex: number, lang: string) => perLang(lang, (l) => `guides/${l}/${guideId}-${pad2(stepIndex + 1)}`),
  /** Manners card explanation: [`adab/en/salam`] */
  adab: (cardId: string, lang: string) => perLang(lang, (l) => `adab/${l}/${cardId}`),
  /** Trivia question: [`quiz/en/trivia-creator`] */
  quizTrivia: (questionId: string, lang: string) => perLang(lang, (l) => `quiz/${l}/trivia-${questionId}`),
  /** Dua-quiz question ("Before you sleep: which dua?"): [`quiz/en/dua-sleeping`] */
  quizDua: (duaFile: string, lang: string) => perLang(lang, (l) => `quiz/${l}/dua-${duaFile}`),
  /** Special-day card read aloud: [`special/en/ramadan`] */
  special: (dayId: string, lang: string) => perLang(lang, (l) => `special/${l}/${dayId}`),
};

/** Phrase ids for guide steps: `wudu-10`, `salah-02` (step number, 2 digits). */
export const guidePhraseId = (guideId: string, stepIndex: number) => `${guideId}-${pad2(stepIndex + 1)}`;

/** Buddy phrases that are pre-recorded: file name → UI string key. */
export const BUDDY_CLIPS = {
  salam: 'buddyGreet',
  shabash: 'buddyCheer1',
  subhanallah: 'buddyCheer2',
  alhamdulillah: 'buddyCheer3',
  'try-again': 'buddyTry',
  'lets-learn': 'whatToday',
  bedtime: 'bedtimeHello',
  'good-night': 'goodNight',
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
