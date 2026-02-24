/**
 * Maps audio filenames to bundled assets.
 * Add song1.mp3, song2.mp3, song3.mp3 to assets/audio/ then uncomment the requires below.
 */

/* eslint-disable @typescript-eslint/no-require-imports */
const AUDIO_MAP: Record<string, number> = {};
// When audio files exist, add:
// 'song1.mp3': require('../../assets/audio/song1.mp3'),
// 'song2.mp3': require('../../assets/audio/song2.mp3'),
// 'song3.mp3': require('../../assets/audio/song3.mp3'),

export const getAudioSource = (filename: string): number | null => AUDIO_MAP[filename] ?? null;
