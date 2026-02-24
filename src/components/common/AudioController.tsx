/**
 * Mounts audio playback and syncs with MusicContext. Stays mounted for app lifetime.
 */

import React from 'react';

import { useMusic } from '../../context/MusicContext';
import { useAudioPlayback } from '../../hooks/useAudioPlayback';

export const AudioController: React.FC = () => {
  const { currentSong, isPlaying, next } = useMusic();

  useAudioPlayback({
    currentSong,
    isPlaying,
    onSongEnd: next,
  });

  return null;
};
