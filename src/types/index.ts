/**
 * Song metadata from songs.json
 */
export interface Song {
  id: string;
  title: string;
  artist: string;
  category?: string;
  audioFile: string;
  coverImage: string;
  duration: number;
}

/**
 * Playlist with name and song IDs
 */
export interface Playlist {
  id: string;
  name: string;
  songIds: string[];
  createdAt: number;
}

/**
 * Music context state shape
 */
export interface MusicContextState {
  currentSong: Song | null;
  isPlaying: boolean;
  favorites: string[];
  playlists: Playlist[];
  queue: Song[];
}

/**
 * Actions available in MusicContext
 */
export interface MusicContextActions {
  play: (song: Song) => void;
  pause: () => void;
  next: () => void;
  prev: () => void;
  toggleFavorite: (songId: string) => void;
  addToPlaylist: (playlistId: string, songId: string) => void;
  removeFromPlaylist: (playlistId: string, songId: string) => void;
  createPlaylist: (name: string) => string;
}

export type MusicContextValue = MusicContextState & MusicContextActions;
