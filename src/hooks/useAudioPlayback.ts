/**
 * Syncs Expo AV playback with MusicContext state.
 * Unloads previous audio before loading new, supports background playback.
 */

import { Audio } from 'expo-av';
import { useEffect, useRef } from 'react';
import type { Sound } from 'expo-av/build/Audio';

import { getAudioSource } from '../utils/audioSources';
import { devWarn } from '../utils/logger';
import type { Song } from '../types';

interface UseAudioPlaybackParams {
  currentSong: Song | null;
  isPlaying: boolean;
  onSongEnd?: () => void;
}

export const useAudioPlayback = ({
  currentSong,
  isPlaying,
  onSongEnd,
}: UseAudioPlaybackParams): void => {
  const soundRef = useRef<Sound | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const onSongEndRef = useRef(onSongEnd);
  isPlayingRef.current = isPlaying;
  onSongEndRef.current = onSongEnd;

  useEffect(() => {
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });
  }, []);

  useEffect(() => {
    if (!currentSong) {
      soundRef.current?.unloadAsync().catch(() => {});
      soundRef.current = null;
      return;
    }

    const source = getAudioSource(currentSong.audioFile);
    if (!source) return;

    let cancelled = false;

    const loadAndPlay = async () => {
      try {
        if (soundRef.current) {
          await soundRef.current.unloadAsync();
          soundRef.current = null;
        }

        const { sound } = await Audio.Sound.createAsync(
          source,
          { shouldPlay: isPlayingRef.current },
          (status) => {
            if (status.isLoaded && status.didJustFinish && !status.isLooping) {
              onSongEndRef.current?.();
            }
          }
        );

        if (!cancelled) {
          soundRef.current = sound;
          if (!isPlayingRef.current) {
            await sound.pauseAsync();
          }
        } else {
          await sound.unloadAsync();
        }
      } catch (e) {
        devWarn('Audio load failed – add audio files to assets/audio/', e);
      }
    };

    loadAndPlay();

    return () => {
      cancelled = true;
      soundRef.current?.unloadAsync().catch(() => {});
      soundRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- depends on id only to avoid reload on object ref change
  }, [currentSong?.id]);

  useEffect(() => {
    const sound = soundRef.current;
    if (!sound || !currentSong) return;

    if (isPlaying) {
      sound.playAsync().catch(() => {});
    } else {
      sound.pauseAsync().catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- depends on id only to avoid unnecessary re-runs
  }, [isPlaying, currentSong?.id]);
};
