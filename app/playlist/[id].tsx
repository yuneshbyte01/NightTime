/**
 * Playlist detail screen – view songs, remove from playlist
 */

import { useLocalSearchParams, useRouter } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useCallback, useMemo } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMusic } from '@/src/context/MusicContext';
import { getSongById } from '@/src/utils/loadSongs';
import type { Song } from '@/src/types';

import { SongCard } from '@/src/components/common/SongCard';

import {
  FLATLIST_INITIAL_NUM_TO_RENDER,
  FLATLIST_MAX_TO_RENDER_PER_BATCH,
  FLATLIST_WINDOW_SIZE,
} from '@/src/constants/performance';
import { Colors, Layout, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const SONG_ITEM_HEIGHT = 50 + Layout.screenPadding * 2;

export default function PlaylistDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { playlists, play, removeFromPlaylist } = useMusic();
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  const playlist = useMemo(
    () => playlists.find((p) => p.id === id),
    [playlists, id]
  );

  const songs = useMemo(() => {
    if (!playlist) return [];
    return playlist.songIds
      .map((sid) => getSongById(sid))
      .filter((s): s is Song => s !== undefined);
  }, [playlist]);

  const handleSongPress = useCallback(
    (song: Song) => {
      play(song);
      router.push('/player');
    },
    [play, router]
  );

  const handleRemove = useCallback(
    (song: Song) => {
      if (!playlist) return;
      Alert.alert(
        'Remove from playlist',
        `Remove "${song.title}" from ${playlist.name}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Remove', style: 'destructive', onPress: () => removeFromPlaylist(playlist.id, song.id) },
        ]
      );
    },
    [playlist, removeFromPlaylist]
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
        onMenuPress={handleRemove}
      />
    ),
    [handleSongPress, handleRemove]
  );

  if (!playlist) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="chevron-left" size={32} color={colors.text} />
        </Pressable>
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Playlist not found
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
        accessibilityLabel="Go back"
        accessibilityRole="button">
        <MaterialIcons name="chevron-left" size={32} color={colors.text} />
      </Pressable>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>{playlist.name}</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {songs.length} {songs.length === 1 ? 'song' : 'songs'}
        </Text>
      </View>
      {songs.length === 0 ? (
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            No songs in this playlist. Add songs from the menu on any track.
          </Text>
        </View>
      ) : (
        <FlatList
          data={songs}
          keyExtractor={keyExtractor}
          getItemLayout={getItemLayout}
          initialNumToRender={FLATLIST_INITIAL_NUM_TO_RENDER}
          maxToRenderPerBatch={FLATLIST_MAX_TO_RENDER_PER_BATCH}
          windowSize={FLATLIST_WINDOW_SIZE}
          removeClippedSubviews
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backButton: {
    padding: Spacing.Small,
    marginLeft: Layout.screenPadding,
    minWidth: 44,
    minHeight: 44,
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
  list: {
    paddingBottom: Spacing.XL,
  },
  empty: {
    flex: 1,
    padding: Layout.screenPadding,
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: Typography.BodyRegular.size,
    lineHeight: 22,
  },
});
