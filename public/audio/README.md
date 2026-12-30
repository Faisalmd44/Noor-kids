# Recorded audio (optional)

Noor Kids speaks with the device's text-to-speech voice by default. For the best Quran and dua
pronunciation, add recordings by a qualified reciter here and register them in
`src/content/audioClips.ts`, for example:

```ts
export const AUDIO_CLIPS: Record<string, string> = {
  'letter-alif': 'audio/letters/alif.mp3',
  'surah-fatiha-1': 'audio/fatiha/001.mp3',
  'kursi-1': 'audio/kursi/01.mp3',
  'dua-sleep': 'audio/duas/sleep.mp3',
};
```

Registered clips always win over text-to-speech and respect the Slow / Repeat controls.
Files are bundled into the APK, so they work offline.
