#!/usr/bin/env node
/**
 * The single list of audio clips Noor Kids can play, built from the app content.
 *
 *   node scripts/audio-jobs.mjs            rewrite public/audio/README.md
 *   node scripts/audio-jobs.mjs --check    which recordings exist / are missing (exit 1 with --strict if any missing)
 *   node scripts/audio-jobs.mjs --json     print the job list (used by scripts/generate_audio.py)
 *
 * Every job: { key, kind, lang, text, label }. `key` is the path under public/audio/ without ".mp3".
 * `lang` is the language of `text` ("ar", "en", "hi", "ur"); Hinglish reuses the Hindi files.
 * Requires Node 24+ (imports the TypeScript content files directly).
 */
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (p) => import(join(root, 'src', p));
const { audioKey, buildAudioIndex, guidePhraseId, BUDDY_CLIPS } = await src('lib/audioPaths.ts');
const { LETTERS } = await src('content/letters.ts');
const { DUAS } = await src('content/duas.ts');
const { SURAHS, AYAT_UL_KURSI } = await src('content/surahs.ts');
const { STORIES } = await src('content/stories.ts');
const { ADAB } = await src('content/adab.ts');
const { WUDU, SALAH } = await src('content/guides.ts');
const { S } = await src('i18n/strings.ts');
const { TRIVIA } = await src('content/trivia.ts');
const { SPECIAL_DAYS } = await src('content/specialDays.ts');

/** Languages that get their own narration. Hinglish plays the Hindi files. */
const NARRATION = { en: 'English', hi: 'Hindi', ur: 'Urdu' };
const audioDir = join(root, 'public/audio');
const first = (k) => (Array.isArray(k) ? k[0] : k);

export function buildJobs() {
  const jobs = [];
  const add = (section, key, kind, lang, text, label) => jobs.push({ section, key: first(key), kind, lang, text, label });

  for (const [file, strKey] of Object.entries(BUDDY_CLIPS))
    for (const lang of Object.keys(NARRATION)) add('buddy', audioKey.buddy(file, lang), 'buddy', lang, S[strKey][lang], `Noor (${NARRATION[lang]})`);

  for (const l of LETTERS) add('letters', audioKey.letter(l.id), 'letter', 'ar', l.nameAr, `${l.glyph}  ${l.name}`);
  for (const l of LETTERS) add('letters', audioKey.letterExample(l.id), 'example', 'ar', l.example.ar, `${l.name} example: ${l.example.tr} (${l.example.meaning.en})`);

  for (const d of DUAS) add('duas', audioKey.dua(d.audio), 'dua', 'ar', d.ar, d.title.en);
  for (const d of DUAS)
    for (const lang of Object.keys(NARRATION)) add('duas', audioKey.duaMeaning(d.audio, lang), 'meaning', lang, d.meaning[lang], `${d.title.en}: meaning (${NARRATION[lang]})`);

  for (const s of [...SURAHS, AYAT_UL_KURSI])
    s.ayahs.forEach((a, i) => add('surahs', audioKey.ayah(s.id, i + 1), 'ayah', 'ar', a.ar, `${s.name} ${i + 1}: ${a.tr}`));

  for (const st of STORIES)
    for (const lang of Object.keys(NARRATION)) {
      st.pages.forEach((p, i) => add('stories', audioKey.storyPage(st.id, lang, i + 1), 'story', lang, p.text[lang], `${st.title.en} (${NARRATION[lang]}) page ${i + 1}`));
      add('stories', audioKey.storyMoral(st.id, lang), 'story', lang, `${S.lesson[lang]}. ${st.moral[lang]}`, `${st.title.en} (${NARRATION[lang]}) lesson`);
    }

  for (const c of ADAB) if (c.say) add('phrases', audioKey.phrase(`adab-${c.id}`), 'phrase', 'ar', c.say.ar, `${c.title.en}: ${c.say.tr}`);
  for (const g of [WUDU, SALAH])
    g.steps.forEach((st, i) => st.say && add('phrases', audioKey.phrase(guidePhraseId(g.id, i)), 'phrase', 'ar', st.say.ar, `${g.title.en}, step ${i + 1}: ${st.say.tr}`));

  // Spoken explanations. Texts mirror exactly what each screen reads aloud.
  const L = Object.keys(NARRATION);
  for (const s of [...SURAHS, AYAT_UL_KURSI])
    for (const lang of L)
      s.ayahs.forEach((a, i) => add('meanings', audioKey.ayahMeaning(s.id, i + 1, lang), 'ayah-meaning', lang, a.meaning[lang], `${s.name} ${i + 1}: meaning (${NARRATION[lang]})`));
  for (const g of [WUDU, SALAH])
    for (const lang of L)
      g.steps.forEach((st, i) => add('guides', audioKey.guideStep(g.id, i, lang), 'step', lang, `${st.title[lang]}. ${st.text[lang]}`, `${g.title.en}, step ${i + 1}: ${st.title.en} (${NARRATION[lang]})`));
  for (const c of ADAB) for (const lang of L) add('adab', audioKey.adab(c.id, lang), 'adab', lang, c.text[lang], `${c.title.en} (${NARRATION[lang]})`);
  for (const q of TRIVIA) for (const lang of L) add('quiz', audioKey.quizTrivia(q.id, lang), 'quiz', lang, q.prompt[lang], `Trivia: ${q.prompt.en} (${NARRATION[lang]})`);
  for (const d of DUAS)
    for (const lang of L)
      add('quiz', audioKey.quizDua(d.audio, lang), 'quiz', lang, S.whichDua[lang].replace('{when}', d.when[lang]), `Dua quiz: ${d.when.en} (${NARRATION[lang]})`);
  for (const d of SPECIAL_DAYS)
    for (const lang of L)
      add('special', audioKey.special(d.id, lang), 'special', lang, `${d.title[lang]}. ${d.points.map((p) => p[lang]).join(' ')}`, `${d.title.en} (${NARRATION[lang]})`);

  return jobs;
}

function scan(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? scan(f) : [relative(audioDir, f).split(sep).join('/')];
  });
}

const SECTIONS = {
  buddy: ['Buddy (Noor the moon)', 'One file per language: `buddy/en/`, `buddy/hi/` (also used for Hinglish), `buddy/ur/`. An optional `buddy/<name>.mp3` is used for any language without its own file. The greeting with the child\u2019s name plays `salam`.'],
  letters: ['Letters (Huroof-e-Tahajji)', 'Letter names, plus the example word for each letter in `letters/examples/`. The Slow button plays them at 0.8x.'],
  duas: ['Duas', 'The Arabic dua in `duas/`, and its meaning per language in `duas/meaning/<lang>/`.'],
  surahs: ['Surahs', 'Real Qari recitations from EveryAyah, fetched by `scripts/fetch_qari.py` (default: Husary Muallim) and marked `qari` in `.generated.json` so the TTS generators never touch them. One file per ayah; Ayat-ul-Kursi\u2019s recitation is `surahs/kursi.mp3` (one ayah, played for "Play all" and Bedtime), while `surahs/kursi/NN` are the generated phrase clips. A hand-placed `surahs/<surah>.mp3` always wins for "Play all".'],
  stories: ['Stories', 'Narration of each page per language; `moral.mp3` is the closing lesson page. Hinglish uses the Hindi narration.'],
  meanings: ['Ayah meanings', 'The simple meaning of each ayah (and each Ayat-ul-Kursi phrase), per language, in `surahs/meaning/<lang>/<surah>/NN`. Played by the speaker button under each ayah.'],
  guides: ['Wudu & Salah instructions', 'Each step\u2019s title and instruction, read when the step opens.'],
  adab: ['Good manners cards', 'The explanation on the back of each card, read when it flips.'],
  quiz: ['Quiz questions', 'Trivia questions (`trivia-<id>`) and dua-quiz questions (`dua-<dua>`).'],
  special: ['Special days', 'The whole card (title and points) for Ramadan, both Eids and Muharram.'],
  phrases: ['Phrases', 'Arabic phrases from the manners cards (`adab-…`) and the Wudu/Salah guide steps (`wudu-NN`, `salah-NN`).'],
};

const run = import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith('audio-jobs.mjs');
if (run) {
  const jobs = buildJobs();
  const args = process.argv.slice(2);
  if (args.includes('--json')) {
    process.stdout.write(JSON.stringify(jobs.map(({ section, ...j }) => j)));
  } else if (args.includes('--check')) {
    const idx = buildAudioIndex(scan(audioDir));
    let missing = 0;
    for (const sec of Object.keys(SECTIONS)) {
      const rows = jobs.filter((j) => j.section === sec);
      const miss = rows.filter((j) => !idx.has(j.key));
      missing += miss.length;
      console.log(`${SECTIONS[sec][0]}: ${rows.length - miss.length}/${rows.length}`);
      for (const j of miss.slice(0, 20)) console.log(`  missing  ${j.key}.mp3`);
      if (miss.length > 20) console.log(`  … and ${miss.length - 20} more`);
    }
    console.log(`\n${jobs.length - missing}/${jobs.length} recordings present.${missing ? ' Missing ones use the device voice.' : ''}`);
    process.exit(missing && args.includes('--strict') ? 1 : 0);
  } else {
    const table = (rows) =>
      ['| File | Content |', '| --- | --- |', ...rows.map((j) => `| \`${j.key}.mp3\` | ${j.label.replace(/\|/g, '\\|')} |`)].join('\n');
    const md = `# Audio for Noor Kids

Every clip the app can play, with its exact file name. \`scripts/generate_audio.py\` generates them
(ElevenLabs for English/Hindi narration, edge-tts for Arabic and the rest) and they are bundled into the APK.
Replace any file with a human recording of the **same name** at any time; the generator never
overwrites a file it did not create.

> Generated file. Run the **Generate audio** workflow (Actions tab) or \`npm run audio:generate\` locally,
> \`npm run audio:list\` to refresh this README, and \`npm run audio:check\` to see what is missing.

| Content | Voice used by the generator |
| --- | --- |
| Arabic: letters, examples, duas, surahs, phrases | edge-tts \`ar-SA-ZariyahNeural\` (never ElevenLabs) |
| English/Hindi \`buddy/\`, \`stories/\`, \`duas/meaning/\` | ElevenLabs \`eleven_multilingual_v2\` (\`ELEVENLABS_VOICE_ID\`), stability 0.45, similarity 0.75 |
| Same clips without ElevenLabs credits | edge-tts \`en-IN-NeerjaNeural\`, \`hi-IN-SwaraNeural\` |
| Urdu | edge-tts \`ur-PK-UzmaNeural\` (ElevenLabs optional: Urdu is not an official multilingual v2 language) |

Which provider made each file is recorded in \`.generated.json\`.

Surah audio is real recitation (see Surahs below), not TTS.

**Recording tips for replacements:** mono MP3 (\`.m4a/.ogg/.wav\` also work), trimmed silence, even volume
(about −16 LUFS), natural pace (Slow mode plays at 0.8x with pitch preserved).

${Object.entries(SECTIONS)
  .map(([sec, [title, note]]) => `## ${title}\n\n${note}\n\n${table(jobs.filter((j) => j.section === sec))}`)
  .join('\n\n')}

## Spoken by the device voice

Nothing on any screen. The device voice is only a last resort if a file above is missing.
`;
    for (const d of Object.keys(SECTIONS)) mkdirSync(join(audioDir, d), { recursive: true });
    writeFileSync(join(audioDir, 'README.md'), md);
    console.log(`Wrote public/audio/README.md (${jobs.length} files).`);
  }
}
