<p align="center"><img src="resources/logo-512.png" width="180" alt="Noor Kids logo"></p>

# Noor Kids

An offline-first, ad-free Islamic learning app for children aged 3–10. Built with React,
TypeScript, Tailwind CSS and Capacitor, packaged as an Android APK by GitHub Actions.

**No ads. No tracking. No accounts. No internet permission.** All progress stays on the device.

## What's inside

| Module | Highlights |
| --- | --- |
| Qaida (Huroof-e-Tahajji) | 28-letter grid (right-to-left), tap-to-hear, slow mode, example words |
| Finger tracing | Canvas tracing with rainbow and colour brushes, coverage scoring, 1–3 instant stars |
| Easy Surahs | Al-Fatiha, Al-Ikhlas, Al-Falaq, An-Nas, Al-Kawthar, Al-Asr, Al-Kafirun, An-Nasr, Ayat-ul-Kursi; Arabic, transliteration, simple meaning; play-all, per-ayah play, slow, repeat |
| Daily Duas | 12 duas (waking, sleeping, eating, washroom, travel, home, masjid, knowledge, parents, sneezing) with sources |
| Adab flashcards | Flip cards: Salam, respecting parents, honesty, kindness, sharing and more |
| Stories | 7 illustrated swipeable stories (Prophet Muhammad ﷺ, Nuh, Yunus, Ibrahim (AS), Abdullah ibn Mas'ud (RA), the crying camel, the Sunnah way to sleep) with hands-free Read-to-Me and a one-line lesson |
| Wudu & Salah | Tap-through illustrated steps with audio cues; 2-rakat prayer from Qiyam to Salam |
| Play | Letter memory match, Find-the-Letter, Dua quiz, age-based Islamic trivia |
| Coloring studio | Tap-to-fill masjid, moon & stars, lantern, star pattern + free drawing; autosaved |
| Good deeds | Daily checklist, streaks, stars, stickers for perfect days, 18 badges |
| Bedtime mode | Dark, low-contrast screens, Ayat-ul-Kursi and Sone ki Dua playlist, bedtime stories, sleep timer |
| Special days | Hijri date (Umm al-Qura via `Intl`, tabular fallback, ±2 day moon-sighting adjustment); Ramzan, Eid-ul-Fitr, Eid-ul-Adha, Muharram cards highlighted when they arrive |
| Noor buddy | Smiling crescent mascot greets with "Assalamu Alaikum!" and cheers "MashaAllah, Shabash!"; mute toggle |
| Parents | Math-question or PIN gate; age level (Little Explorers 3–5 / Young Learners 6–10); English, Hinglish, Hindi, Urdu (RTL); voice, speed, sound; daily screen-time limit; Hijri adjustment; reset |

## Development

Requires Node.js 24+ (Capacitor 9).

```bash
npm install
npm run dev        # web preview at http://localhost:5173
npm test           # unit tests (quiz scoring, progress, badges, tracing, Hijri, screen time, content)
npm run build      # typecheck + production bundle in dist/
```

## Android

The native `android/` project is generated, not committed. CI and local builds use the same steps:

```bash
npm run build
npx cap add android                 # first time only
node scripts/android-customize.mjs  # icons, splash, no INTERNET permission, no cloud backup, versioning
npx cap sync android
cd android && ./gradlew assembleDebug
```

Requires JDK 21 and the Android SDK (compile SDK 37).

### GitHub Actions

`.github/workflows/android.yml` runs on every push and pull request:

1. installs, runs unit tests, typechecks and builds the web bundle (`web-dist` artifact)
2. generates the Android project and builds a debug APK (`noor-kids-debug-apk` artifact)
3. if signing secrets exist, also builds a signed release APK and AAB (`noor-kids-release` artifact)

Signing secrets: `ANDROID_KEYSTORE_BASE64` (base64 of the `.jks`), `ANDROID_KEYSTORE_PASSWORD`,
`ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`.

## Audio

All spoken content ships as **neural-voice MP3s** in `public/audio/` (309 clips: Noor's greetings,
letters and example words, duas and their meanings, every surah ayah, story narration in English,
Hindi and Urdu, and Wudu/Salah phrases). They are generated with free Microsoft Edge neural voices
through [`edge-tts`](https://github.com/rany2/edge-tts):

| Content | Voice |
| --- | --- |
| Arabic (Arabic script with tashkeel, never Roman text) | `ar-SA-ZariyahNeural` |
| English | `en-IN-NeerjaNeural` |
| Hindi, Hinglish | `hi-IN-SwaraNeural` |
| Urdu | `ur-PK-UzmaNeural` |

```bash
pip install edge-tts==7.4.3
npm run audio:generate   # generate missing/changed clips, refresh public/audio/README.md
npm run audio:check      # what exists / what is missing
```

The **Generate neural audio** workflow does this on GitHub whenever content changes (or on demand)
and commits the files. The APK workflow also generates any missing clips before building, so every
APK contains the audio. Human recordings can replace any file with the same name; the generator
never overwrites files it did not create (tracked in `public/audio/.generated.json`).

Playback (`src/lib/audioService.ts`) uses the bundled file first (served by Capacitor from
`./audio/…` inside the APK) and only falls back to the device voice, tagged `ar-SA`, `hi-IN`,
`ur-PK` or `en-US`/`en-IN`, for text that has no clip (step instructions, quiz questions, meanings
of ayahs).

## Project layout

```
src/
  lib/          pure logic (progress, badges, quiz, trace scoring, hijri, screen time, storage, speech)
  content/      letters, surahs, duas, adab, stories, guides, trivia, special days, coloring pages
  i18n/         UI strings in English, Hinglish, Hindi, Urdu
  state/        store (settings/progress), navigation + Android back button, bedtime timer
  components/   UI kit, mascot, custom SVG icons, story scenes, salah/wudu poses, overlays
  screens/      one file per module
tests/          vitest unit tests
resources/      brand artwork and Android icon/splash resources
scripts/        android-customize.mjs, render-icons.mjs
```

## Content notes

Arabic texts follow the standard Mushaf text with simplified spelling. Hadith references are
listed on each dua and story. Small differences in prayer details between schools exist; the
Salah guide reminds children to learn with their parents. Please review content with a local
scholar before publishing.
