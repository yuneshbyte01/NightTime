/**
 * MusicContext – global state for playback, favorites, playlists
 * Persists to AsyncStorage: favorites, playlists, lastPlayedSong
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { loadSongs } from '../utils/loadSongs';
import { devError } from '../utils/logger';
import { safeGet } from '../utils/safeStorage';
import type { MusicContextValue, Playlist, Song } from '../types';

import { AudioController } from '../components/common/AudioController';

const STORAGE_KEYS = {
  FAVORITES: '@nighttime/favorites',
  PLAYLISTS: '@nighttime/playlists',
  LAST_PLAYED: '@nighttime/lastPlayed',
} as const;

const MusicContext = createContext<MusicContextValue | null>(null);

/**
 * Load persisted data from AsyncStorage; resets corrupted keys safely
 */
const loadPersisted = async (): Promise<{
  favorites: string[];
  playlists: Playlist[];
  lastPlayedId: string | null;
}> => {
  const [favorites, playlists, lastPlayedId] = await Promise.all([
    safeGet<string[]>(STORAGE_KEYS.FAVORITES, []),
    safeGet<Playlist[]>(STORAGE_KEYS.PLAYLISTS, []),
    safeGet<string | null>(STORAGE_KEYS.LAST_PLAYED, null),
  ]);

  const validFavorites = Array.isArray(favorites) ? favorites.filter((id) => typeof id === 'string') : [];
  const validPlaylists = Array.isArray(playlists)
    ? playlists.filter((p) => p && typeof p.id === 'string' && typeof p.name === 'string' && Array.isArray(p.songIds))
    : [];
  const validLastPlayed = typeof lastPlayedId === 'string' ? lastPlayedId : null;

  return { favorites: validFavorites, playlists: validPlaylists, lastPlayedId: validLastPlayed };
};

/**
 * Save data to AsyncStorage
 */
const saveItem = async (key: string, value: unknown): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    devError(`Failed to save ${key}`, e);
  }
};

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [favorites, setFavoritesState] = useState<string[]>([]);
  const [playlists, setPlaylistsState] = useState<Playlist[]>([]);
  const [queue, setQueue] = useState<Song[]>(() => loadSongs());
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    loadPersisted().then(({ favorites: f, playlists: p, lastPlayedId }) => {
      setFavoritesState(Array.isArray(f) ? f : []);
      setPlaylistsState(Array.isArray(p) ? p : []);
      if (lastPlayedId && typeof lastPlayedId === 'string') {
        const song = loadSongs().find((s) => s.id === lastPlayedId);
        if (song) setCurrentSong(song);
      }
      setQueue(loadSongs());
      setIsHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    saveItem(STORAGE_KEYS.FAVORITES, favorites);
  }, [favorites, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    saveItem(STORAGE_KEYS.PLAYLISTS, playlists);
  }, [playlists, isHydrated]);

  useEffect(() => {
    if (!isHydrated || !currentSong) return;
    saveItem(STORAGE_KEYS.LAST_PLAYED, currentSong.id);
  }, [currentSong, isHydrated]);

  const play = useCallback((song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    setQueue(loadSongs());
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const next = useCallback(() => {
    setCurrentSong((prev) => {
      if (!prev) return null;
      const list = loadSongs();
      const idx = list.findIndex((s) => s.id === prev.id);
      const nextIdx = idx >= 0 && idx < list.length - 1 ? idx + 1 : 0;
      return list[nextIdx] ?? null;
    });
  }, []);

  const prev = useCallback(() => {
    setCurrentSong((prev) => {
      if (!prev) return null;
      const list = loadSongs();
      const idx = list.findIndex((s) => s.id === prev.id);
      const prevIdx = idx > 0 ? idx - 1 : list.length - 1;
      return list[prevIdx] ?? null;
    });
  }, []);

  const toggleFavorite = useCallback((songId: string) => {
    setFavoritesState((f) =>
      f.includes(songId) ? f.filter((id) => id !== songId) : [...f, songId]
    );
  }, []);

  const addToPlaylist = useCallback((playlistId: string, songId: string) => {
    setPlaylistsState((p) =>
      p.map((pl) =>
        pl.id === playlistId && !pl.songIds.includes(songId)
          ? { ...pl, songIds: [...pl.songIds, songId] }
          : pl
      )
    );
  }, []);

  const removeFromPlaylist = useCallback((playlistId: string, songId: string) => {
    setPlaylistsState((p) =>
      p.map((pl) =>
        pl.id === playlistId ? { ...pl, songIds: pl.songIds.filter((id) => id !== songId) } : pl
      )
    );
  }, []);

  const createPlaylist = useCallback((name: string): string => {
    const id = `playlist_${Date.now()}`;
    const newPlaylist: Playlist = { id, name, songIds: [], createdAt: Date.now() };
    setPlaylistsState((p) => [...p, newPlaylist]);
    return id;
  }, []);

  const value = useMemo<MusicContextValue>(
    () => ({
      currentSong,
      isPlaying,
      favorites,
      playlists,
      queue,
      play,
      pause,
      next,
      prev,
      toggleFavorite,
      addToPlaylist,
      removeFromPlaylist,
      createPlaylist,
    }),
    [
      currentSong,
      isPlaying,
      favorites,
      playlists,
      queue,
      play,
      pause,
      next,
      prev,
      toggleFavorite,
      addToPlaylist,
      removeFromPlaylist,
      createPlaylist,
    ]
  );

  return (
    <MusicContext.Provider value={value}>
      <AudioController />
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = (): MusicContextValue => {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used within MusicProvider');
  return ctx;
};
