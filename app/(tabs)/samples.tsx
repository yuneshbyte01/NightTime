/**
 * Samples tab – sample music list
 */

import { useRouter } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMusic } from '@/src/context/MusicContext';
import { loadSongs } from '@/src/utils/loadSongs';
import type { Song } from '@/src/types';

import { AddToPlaylistModal } from '@/src/components/common/AddToPlaylistModal';
import { SongCard } from '@/src/components/common/SongCard';

import {
  FLATLIST_INITIAL_NUM_TO_RENDER,
  FLATLIST_MAX_TO_RENDER_PER_BATCH,
  FLATLIST_WINDOW_SIZE,
} from '@/src/constants/performance';
import { Colors, Layout, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const SONG_ITEM_HEIGHT = 50 + Layout.screenPadding * 2;

export default function SamplesScreen() {
  const router = useRouter();
  const { play, favorites, toggleFavorite, playlists, addToPlaylist } = useMusic();
  const [addToPlaylistSong, setAddToPlaylistSong] = React.useState<Song | null>(null);
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  const songs = useMemo(() => loadSongs(), []);

  const handleSongPress = useCallback(
    (song: Song) => {
      play(song);
      router.push('/player');
    },
    [play, router]
  );

  const keyExtractor = useCallback((item: Song) => item.id, []);
  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: SONG_ITEM_HEIGHT,
      offset: SONG_ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  const renderItem = useCallback(
    ({ item }: { item: Song }) => (
      <SongCard
        song={item}
        onPress={handleSongPress}
        onMenuPress={() => setAddToPlaylistSong(item)}
        isFavorite={favorites.includes(item.id)}
        onFavoritePress={(s) => toggleFavorite(s.id)}
      />
    ),
    [handleSongPress, favorites, toggleFavorite]
  );

  const renderHeader = useCallback(
    () => (
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Samples</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {songs.length} tracks
        </Text>
      </View>
    ),
    [colors.text, colors.textSecondary, songs.length]
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <AddToPlaylistModal
        visible={!!addToPlaylistSong}
        song={addToPlaylistSong}
        playlists={playlists}
        onSelect={addToPlaylist}
        onClose={() => setAddToPlaylistSong(null)}
      />
      <FlatList
        data={songs}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        initialNumToRender={FLATLIST_INITIAL_NUM_TO_RENDER}
        maxToRenderPerBatch={FLATLIST_MAX_TO_RENDER_PER_BATCH}
        windowSize={FLATLIST_WINDOW_SIZE}
        removeClippedSubviews
        ListHeaderComponent={renderHeader}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingTop: Layout.screenPadding,
    paddingBottom: Spacing.XL,
  },
  header: {
    paddingHorizontal: Layout.screenPadding,
    paddingBottom: Spacing.Medium,
  },
  title: {
    fontSize: Typography.H1.size,
    fontWeight: Typography.H1.weight,
  },
  subtitle: {
    fontSize: Typography.BodyRegular.size,
    marginTop: Spacing.XS,
  },
});
