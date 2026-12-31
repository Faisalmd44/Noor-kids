#!/usr/bin/env node
/**
 * Lists every recording Noor Kids can use, straight from the app content.
 *
 *   node scripts/audio-files.mjs          rewrite public/audio/README.md
 *   node scripts/audio-files.mjs --check  show which recordings exist and which are still missing
 *
 * Requires Node 24+ (imports the TypeScript content files directly).
 */
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (p) => import(join(root, 'src', p));
const { audioKey, buildAudioIndex, BUDDY_CLIPS } = await src('lib/audioPaths.ts');
const { LETTERS } = await src('content/letters.ts');
const { DUAS } = await src('content/duas.ts');
const { SURAHS, AYAT_UL_KURSI } = await src('content/surahs.ts');
const { STORIES } = await src('content/stories.ts');

const LANGS = { en: 'English', hing: 'Hinglish', hi: 'Hindi', ur: 'Urdu' };
const audioDir = join(root, 'public/audio');

/** Sections of [key, what to record]. */
const sections = [
  {
    title: 'Buddy (Noor the moon)',
    note: 'Put a file in `buddy/` to use it for every language. To record a language-specific version, put it in `buddy/<lang>/` (`en`, `hing`, `hi`, `ur`); that one wins for that language. The greeting with the child\u2019s name uses `salam` (names cannot be pre-recorded).',
    rows: Object.entries(BUDDY_CLIPS).map(([k, text]) => [`buddy/${k}`, text]),
  },
  {
    title: 'Letters (Huroof-e-Tahajji)',
    note: 'The letter name as a Qari would teach it in Qaida. The Slow button plays it at 0.8x.',
    rows: LETTERS.map((l) => [audioKey.letter(l.id), `${l.glyph}  ${l.name} (${l.nameAr})`]),
  },
  {
    title: 'Duas',
    note: 'Arabic only. The Repeat button replays the same file up to 3 times.',
    rows: DUAS.map((d) => [audioKey.dua(d.audio), d.title.en]),
  },
  {
    title: 'Surahs',
    note: 'One file per ayah (`01`, `02` …) enables ayah highlighting. If you only have one recording of the whole surah, name it `surahs/<surah>.mp3` instead; it is used for "Play all". Do not include the Bismillah in ayah files, except Al-Fatiha `01` (it is ayah 1 there).',
    rows: [...SURAHS, AYAT_UL_KURSI].flatMap((s) => [
      [`${audioKey.surah(s.id)}`, `${s.name}: whole surah (optional alternative to the ayah files)`],
      ...s.ayahs.map((a, i) => [audioKey.ayah(s.id, i + 1), `${s.name} ${i + 1}: ${a.tr}`]),
    ]),
  },
  {
    title: 'Stories',
    note: 'Narration of each page in each language. `moral.mp3` is the closing lesson page (say "Lesson." first). Record only the languages you need; missing ones use the voice fallback.',
    rows: STORIES.flatMap((st) =>
      Object.keys(LANGS).flatMap((lang) => [
        ...st.pages.map((p, i) => [audioKey.storyPage(st.id, lang, i + 1), `${st.title.en} (${LANGS[lang]}) page ${i + 1}: ${p.text[lang].slice(0, 70)}${p.text[lang].length > 70 ? '…' : ''}`]),
        [audioKey.storyMoral(st.id, lang), `${st.title.en} (${LANGS[lang]}) lesson: ${st.moral[lang]}`],
      ]),
    ),
  },
];

function scan(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    return statSync(f).isDirectory() ? scan(f) : [relative(audioDir, f).split(sep).join('/')];
  });
}

if (process.argv.includes('--check')) {
  const idx = buildAudioIndex(scan(audioDir));
  let have = 0;
  let total = 0;
  for (const s of sections) {
    const rows = s.rows.filter(([k]) => !(s.title === 'Surahs' && !/\/\d\d$/.test(k)));
    const present = rows.filter(([k]) => idx.has(k));
    have += present.length;
    total += rows.length;
    console.log(`${s.title}: ${present.length}/${rows.length}`);
    for (const [k] of rows) if (!idx.has(k)) console.log(`  missing  ${k}.mp3`);
  }
  console.log(`\n${have}/${total} recordings present. Missing ones use the voice fallback.`);
  process.exit(0);
}

const table = (rows) => ['| File | What to record |', '| --- | --- |', ...rows.map(([k, w]) => `| \`${k}.mp3\` | ${String(w).replace(/\|/g, '\\|')} |`)].join('\n');

const md = `# Bundled audio for Noor Kids

Drop recordings into this folder using the exact file names below. The app picks them up at
build time and plays them instead of the text-to-speech voice. Anything not recorded yet falls
back to the most natural voice on the device, so you can add files gradually.

> This file is generated. After changing app content, run \`node scripts/audio-files.mjs\`.
> To see which files are still missing, run \`node scripts/audio-files.mjs --check\`.

## Recording tips

- **Format:** \`.mp3\` (mono, 44.1 kHz, 96–128 kbps is plenty). \`.m4a\`, \`.ogg\` and \`.wav\` also work; \`.mp3\` wins if several exist.
- **Names:** lowercase, exactly as listed. Folders matter.
- **Trim silence** at the start and end; the app adds its own pauses between clips.
- **Even volume** across files (normalise to about −16 LUFS).
- **Slow mode** plays recordings at 0.8x with the pitch preserved, so record at a natural pace.
- Quran and dua audio should be recorded by a qualified Qari (or reviewed by one if AI-generated).
- After adding files: \`npm run build\` (or restart \`npm run dev\`), then \`npx cap sync android\`.
  Everything is bundled into the APK and works offline.

${sections.map((s) => `## ${s.title}\n\n${s.note}\n\n${table(s.rows)}`).join('\n\n')}

## Not pre-recorded

Meanings, Wudu/Salah step instructions, adab cards, quiz questions and special-day cards are
spoken by the voice fallback in the child's chosen language.
`;

for (const d of ['letters', 'duas', 'surahs', 'stories', 'buddy']) {
  mkdirSync(join(audioDir, d), { recursive: true });
  const keep = join(audioDir, d, '.gitkeep');
  if (!existsSync(keep)) writeFileSync(keep, '');
}
writeFileSync(join(audioDir, 'README.md'), md);
const count = sections.reduce((n, s) => n + s.rows.length, 0);
console.log(`Wrote public/audio/README.md (${count} file names).`);
