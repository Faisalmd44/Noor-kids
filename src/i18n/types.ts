export type Lang = 'en' | 'hing' | 'hi' | 'ur';

/** A piece of text available in every supported language. */
export type T4 = Record<Lang, string>;

export const LANGS: readonly Lang[] = ['en', 'hing', 'hi', 'ur'] as const;

export const isRtl = (lang: Lang): boolean => lang === 'ur';

/** BCP-47 tags used for text-to-speech of UI / meaning text. */
export const speechLang: Record<Lang, string> = {
  en: 'en-US',
  hing: 'en-IN',
  hi: 'hi-IN',
  ur: 'ur-PK',
};
