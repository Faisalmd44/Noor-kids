import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';
import { audioKey, buildAudioIndex, guidePhraseId, resolveAudio } from '../src/lib/audioPaths';
import { LETTERS } from '../src/content/letters';
import { DUAS } from '../src/content/duas';
import { SURAHS, AYAT_UL_KURSI } from '../src/content/surahs';
import { STORIES } from '../src/content/stories';
import { ADAB } from '../src/content/adab';
import { WUDU, SALAH } from '../src/content/guides';
import { TRIVIA } from '../src/content/trivia';
import { SPECIAL_DAYS } from '../src/content/specialDays';
// @ts-expect-error plain JS build script
import { buildJobs } from '../scripts/audio-jobs.mjs';

const LANGS = ['en', 'hing', 'hi', 'ur'];
const audioDir = join(import.meta.dirname, '..', 'public', 'audio');
const scan = (d: string): string[] =>
  existsSync(d) ? readdirSync(d).flatMap((n) => (statSync(join(d, n)).isDirectory() ? scan(join(d, n)) : [relative(audioDir, join(d, n)).split(sep).join('/')])) : [];
const index = buildAudioIndex(scan(audioDir));

/** Every key the screens ask for (Huroof, Surahs, Duayein, Kahaniyan, Adab, Wudu/Namaz, Quiz, Bedtime, Special days). */
function screenKeys(): (string | string[])[] {
  const k: (string | string[])[] = [];
  for (const l of LETTERS) k.push(audioKey.letter(l.id), audioKey.letterExample(l.id));
  for (const d of DUAS) {
    k.push(audioKey.dua(d.audio));
    for (const lang of LANGS) k.push(audioKey.duaMeaning(d.audio, lang), audioKey.quizDua(d.audio, lang));
  }
  for (const s of SURAHS) s.ayahs.forEach((_, i) => k.push(audioKey.ayah(s.id, i + 1)));
  k.push(audioKey.surah('kursi'));
  for (const s of [...SURAHS, AYAT_UL_KURSI]) for (const lang of LANGS) s.ayahs.forEach((_, i) => k.push(audioKey.ayahMeaning(s.id, i + 1, lang)));
  for (const st of STORIES)
    for (const lang of LANGS) {
      st.pages.forEach((_, i) => k.push(audioKey.storyPage(st.id, lang, i + 1)));
      k.push(audioKey.storyMoral(st.id, lang));
    }
  for (const c of ADAB) {
    for (const lang of LANGS) k.push(audioKey.adab(c.id, lang));
    if (c.say) k.push(audioKey.phrase(`adab-${c.id}`));
  }
  for (const g of [WUDU, SALAH])
    g.steps.forEach((st, i) => {
      for (const lang of LANGS) k.push(audioKey.guideStep(g.id, i, lang));
      if (st.say) k.push(audioKey.phrase(guidePhraseId(g.id, i)));
    });
  for (const q of TRIVIA) for (const lang of LANGS) k.push(audioKey.quizTrivia(q.id, lang));
  for (const d of SPECIAL_DAYS) for (const lang of LANGS) k.push(audioKey.special(d.id, lang));
  for (const b of ['salam', 'shabash', 'subhanallah', 'alhamdulillah', 'try-again', 'lets-learn', 'bedtime', 'good-night'])
    for (const lang of LANGS) k.push(audioKey.buddy(b, lang));
  return k;
}

describe('bundled audio coverage', () => {
  it('every clip a screen plays has a bundled file (no device-voice fallback)', () => {
    const missing = screenKeys().filter((key) => !resolveAudio(index, key)).map((key) => (Array.isArray(key) ? key[0] : key));
    expect(missing).toEqual([]);
  });

  it('the generator job list produces every file a screen asks for', () => {
    const jobKeys = new Set((buildJobs() as { key: string }[]).map((j) => j.key));
    const qari = new Set([...SURAHS.flatMap((s) => s.ayahs.map((_, i) => audioKey.ayah(s.id, i + 1))), audioKey.surah('kursi')]);
    const notGenerated = screenKeys()
      .map((key) => (Array.isArray(key) ? key : [key]))
      .filter((alts) => !alts.some((a) => jobKeys.has(a) || qari.has(a)))
      .map((alts) => alts[0]);
    expect(notGenerated).toEqual([]);
  });
});
