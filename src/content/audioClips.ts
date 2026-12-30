/**
 * Optional recorded audio. Drop MP3/OGG files into `public/audio/` and register them here
 * by id (for example `'surah-fatiha-1': 'audio/fatiha-001.mp3'`). Registered clips always
 * take priority over text-to-speech, which is the built-in fallback.
 *
 * Clip id conventions used by the app:
 *   letter-<letterId>         e.g. letter-alif
 *   surah-<surahId>-<ayah#>   e.g. surah-fatiha-1   (1-based)
 *   kursi-<part#>             e.g. kursi-1
 *   dua-<duaId>               e.g. dua-sleep
 *   say-<anything>            e.g. say-salah-takbir
 */
export const AUDIO_CLIPS: Record<string, string> = {};
