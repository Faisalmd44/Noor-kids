/** Builds audio clips (recording key + fallback text) for each kind of content. */
import type { Letter } from '../content/letters';
import type { Dua } from '../content/duas';
import type { Surah } from '../content/surahs';
import type { StringKey } from '../i18n/strings';
import { speechLang, type Lang } from '../i18n/types';
import { audioKey, type BuddyClip } from './audioPaths';
import { AR, audio, type Clip } from './audioService';

export const letterClip = (l: Letter): Clip => ({ key: audioKey.letter(l.id), text: l.nameAr, lang: AR });

export const duaClip = (d: Dua): Clip => ({ key: audioKey.dua(d.audio), text: d.ar, lang: AR });

export const ayahClip = (s: Surah, i: number): Clip => ({ key: audioKey.ayah(s.id, i + 1), text: s.ayahs[i].ar, lang: AR });

/**
 * Clips for "Play all". Per-ayah recordings give ayah highlighting; when they are not all present
 * but a whole-surah recording is, that single file is used instead.
 */
export function surahClips(s: Surah): { clips: Clip[]; perAyah: boolean } {
  const perAyah = s.ayahs.map((_, i) => ayahClip(s, i));
  const allAyahFiles = perAyah.every((c) => audio.has(c.key));
  if (!allAyahFiles && audio.has(audioKey.surah(s.id))) {
    return { clips: [{ key: audioKey.surah(s.id), text: s.ayahs.map((a) => a.ar).join(' '), lang: AR }], perAyah: false };
  }
  return { clips: perAyah, perAyah: true };
}

export const storyClip = (storyId: string, lang: Lang, page: number | 'moral', text: string): Clip => ({
  key: page === 'moral' ? audioKey.storyMoral(storyId, lang) : audioKey.storyPage(storyId, lang, page + 1),
  text,
  lang: speechLang[lang],
});

/** UI-language text with no recording. */
export const speechClip = (text: string, lang: Lang): Clip => ({ text, lang: speechLang[lang] });

const BUDDY_FOR: Partial<Record<StringKey, BuddyClip>> = {
  buddyGreet: 'salam',
  helloName: 'salam',
  buddyCheer1: 'shabash',
  buddyCheer2: 'subhanallah',
  buddyCheer3: 'alhamdulillah',
  buddyTry: 'try-again',
  whatToday: 'lets-learn',
};

/** Noor's phrases: recorded file if present (language folder first), otherwise the spoken text. */
export const buddyClip = (key: StringKey, lang: Lang, text: string): Clip => {
  const file = BUDDY_FOR[key];
  return { key: file ? audioKey.buddy(file, lang) : null, text, lang: speechLang[lang] };
};
