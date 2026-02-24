/**
 * Loads songs from the local songs.json data file.
 * @returns Array of Song objects
 */

import type { Song } from '../types';

const songsData = require('../data/songs.json') as Song[];

/**
 * Returns all songs from the catalog
 */
export const loadSongs = (): Song[] => {
  return [...songsData];
};

/**
 * Returns a song by ID
 */
export const getSongById = (id: string): Song | undefined => {
  return songsData.find((s) => s.id === id);
};
