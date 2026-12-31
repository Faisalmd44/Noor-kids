/** Builds audio clips (recording key + fallback text) for each kind of content. */
import type { Letter } from '../content/letters';
import type { Dua } from '../content/duas';
import type { Surah } from '../content/surahs';
import type { StringKey } from '../i18n/strings';
import { speechLang, type Lang } from '../i18n/types';
import { BUDDY_CLIPS, audioKey, type BuddyClip } from './audioPaths';

export { guidePhraseId } from './audioPaths';
import { AR, audio, type Clip } from './audioService';

export const letterClip = (l: Letter): Clip => ({ key: audioKey.letter(l.id), text: l.nameAr, lang: AR });

export const letterExampleClip = (l: Letter): Clip => ({ key: audioKey.letterExample(l.id), text: l.example.ar, lang: AR });

export const duaMeaningClip = (d: Dua, lang: Lang, text: string): Clip => ({ key: audioKey.duaMeaning(d.audio, lang), text, lang: speechLang[lang] });

/** Arabic phrase in the guides / manners cards. */
export const phraseClip = (id: string, ar: string): Clip => ({ key: audioKey.phrase(id), text: ar, lang: AR });

export const duaClip = (d: Dua): Clip => ({ key: audioKey.dua(d.audio), text: d.ar, lang: AR });

export const ayahClip = (s: Surah, i: number): Clip => ({ key: audioKey.ayah(s.id, i + 1), text: s.ayahs[i].ar, lang: AR });

/**
 * Clips for "Play all". A whole-surah file (`surahs/<id>.mp3`) is only ever a real recitation
 * (Qari download or a hand-placed recording), so it wins over generated per-ayah clips.
 * Ayat-ul-Kursi uses this: EveryAyah has it as one ayah, while the app shows it as 9 phrases.
 */
export function surahClips(s: Surah): { clips: Clip[]; perAyah: boolean } {
  const perAyah = s.ayahs.map((_, i) => ayahClip(s, i));
  if (audio.has(audioKey.surah(s.id))) {
    return { clips: [{ key: audioKey.surah(s.id), text: s.ayahs.map((a) => a.ar).join(' '), lang: AR }], perAyah: false };
  }
  return { clips: perAyah, perAyah: true };
}

export const storyClip = (storyId: string, lang: Lang, page: number | 'moral', text: string): Clip => ({
  key: page === 'moral' ? audioKey.storyMoral(storyId, lang) : audioKey.storyPage(storyId, lang, page + 1),
  text,
  lang: speechLang[lang],
});

export const ayahMeaningClip = (s: Surah, i: number, lang: Lang, text: string): Clip => ({
  key: audioKey.ayahMeaning(s.id, i + 1, lang),
  text,
  lang: speechLang[lang],
});

export const guideStepClip = (guideId: string, i: number, lang: Lang, text: string): Clip => ({
  key: audioKey.guideStep(guideId, i, lang),
  text,
  lang: speechLang[lang],
});

export const adabClip = (cardId: string, lang: Lang, text: string): Clip => ({ key: audioKey.adab(cardId, lang), text, lang: speechLang[lang] });

export const quizTriviaClip = (id: string, lang: Lang, text: string): Clip => ({ key: audioKey.quizTrivia(id, lang), text, lang: speechLang[lang] });

export const quizDuaClip = (d: Dua, lang: Lang, text: string): Clip => ({ key: audioKey.quizDua(d.audio, lang), text, lang: speechLang[lang] });

export const specialClip = (id: string, lang: Lang, text: string): Clip => ({ key: audioKey.special(id, lang), text, lang: speechLang[lang] });

/** UI-language text with no recording (last resort; every screen now has a recorded clip). */
export const speechClip = (text: string, lang: Lang): Clip => ({ text, lang: speechLang[lang] });

const BUDDY_FOR = Object.fromEntries(Object.entries(BUDDY_CLIPS).map(([file, key]) => [key, file])) as Partial<Record<StringKey, BuddyClip>>;
/** The personalised greeting ("Assalamu Alaikum, Aisha!") uses the plain greeting recording. */
BUDDY_FOR.helloName = 'salam';

/** Noor's phrases: recorded file if present (language folder first), otherwise the spoken text. */
export const buddyClip = (key: StringKey, lang: Lang, text: string): Clip => {
  const file = BUDDY_FOR[key];
  return { key: file ? audioKey.buddy(file, lang) : null, text, lang: speechLang[lang] };
};
