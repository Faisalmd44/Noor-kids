import { describe, expect, it } from 'vitest';
import { audioKey, buildAudioIndex, pad2, resolveAudio } from '../src/lib/audioPaths';
import { pickBestVoice, scoreVoice, splitForSpeech } from '../src/lib/voicePick';
import { LETTERS } from '../src/content/letters';
import { DUAS } from '../src/content/duas';

describe('audio file naming', () => {
  it('builds keys for every content type', () => {
    expect(audioKey.letter('alif')).toBe('letters/alif');
    expect(audioKey.dua('sleeping')).toBe('duas/sleeping');
    expect(audioKey.ayah('fatiha', 1)).toBe('surahs/fatiha/01');
    expect(audioKey.surah('kursi')).toBe('surahs/kursi');
    expect(audioKey.storyPage('nuh', 'en', 3)).toBe('stories/nuh/en/03');
    expect(audioKey.storyMoral('nuh', 'ur')).toBe('stories/nuh/ur/moral');
    expect(audioKey.buddy('shabash', 'hi')).toEqual(['buddy/hi/shabash', 'buddy/shabash']);
    expect(pad2(12)).toBe('12');
  });

  it('indexes files by key, prefers mp3 and ignores non-audio files', () => {
    const idx = buildAudioIndex(['letters/alif.ogg', 'letters/alif.mp3', 'letters/ba.m4a', 'README.md', 'letters/.gitkeep', '/duas/sleeping.MP3']);
    expect(idx.get('letters/alif')).toBe('letters/alif.mp3');
    expect(idx.get('letters/ba')).toBe('letters/ba.m4a');
    expect(idx.get('duas/sleeping')).toBe('duas/sleeping.MP3');
    expect(idx.has('README')).toBe(false);
  });

  it('resolves the first existing key (language-specific buddy before shared)', () => {
    const idx = buildAudioIndex(['buddy/shabash.mp3', 'buddy/ur/salam.mp3']);
    expect(resolveAudio(idx, audioKey.buddy('shabash', 'ur'))).toBe('buddy/shabash.mp3');
    expect(resolveAudio(idx, audioKey.buddy('salam', 'ur'))).toBe('buddy/ur/salam.mp3');
    expect(resolveAudio(idx, audioKey.buddy('salam', 'en'))).toBeNull();
    expect(resolveAudio(idx, null)).toBeNull();
  });

  it('every letter and dua has a unique, file-safe name', () => {
    const safe = /^[a-z0-9-]+$/;
    for (const list of [LETTERS.map((l) => l.id), DUAS.map((d) => d.audio)]) {
      expect(new Set(list).size).toBe(list.length);
      for (const n of list) expect(safe.test(n)).toBe(true);
    }
    expect(DUAS.find((d) => d.id === 'sleep')?.audio).toBe('sleeping');
  });
});

describe('fallback voice selection', () => {
  const voices = [
    { name: 'Microsoft David - English (United States)', lang: 'en-US', localService: true },
    { name: 'Google US English', lang: 'en-US', localService: false },
    { name: 'Microsoft Aria Online (Natural) - English (United States)', lang: 'en-US', localService: false },
    { name: 'Samantha', lang: 'en_US', localService: true },
    { name: 'Maged', lang: 'ar-SA', localService: true },
    { name: 'ar-xa-x-arz-local', lang: 'ar', localService: true },
  ];

  it('prefers natural/neural female voices for the language', () => {
    expect(pickBestVoice(voices, 'en-US')?.name).toContain('Aria');
    expect(pickBestVoice(voices.filter((v) => !/Aria/.test(v.name)), 'en-US')?.name).toBe('Samantha');
  });

  it('matches by base language when the region differs', () => {
    expect(pickBestVoice(voices, 'ar-SA')?.lang.startsWith('ar')).toBe(true);
    expect(pickBestVoice(voices, 'ur-PK')).toBeUndefined();
  });

  it('ranks male voices below female ones', () => {
    expect(scoreVoice(voices[0], 'en-US')).toBeLessThan(scoreVoice(voices[3], 'en-US'));
  });

  it('splits long text into sentences', () => {
    expect(splitForSpeech('One. Two! Three?')).toEqual(['One.', 'Two!', 'Three?']);
    const long = 'word '.repeat(100).trim();
    expect(splitForSpeech(long, 60).every((c) => c.length <= 60)).toBe(true);
  });
});
