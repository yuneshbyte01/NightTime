/**
 * Library tab – Playlists and Favorites
 */

import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMusic } from '@/src/context/MusicContext';
import { useThemeContext } from '@/src/context/ThemeContext';
import { getSongById } from '@/src/utils/loadSongs';
import type { Playlist, Song } from '@/src/types';

import { EmptyState } from '@/src/components/ui/EmptyState';
import { PrimaryButton } from '@/src/components/ui/PrimaryButton';
import { CreatePlaylistModal } from '@/src/components/common/CreatePlaylistModal';
import { PlaylistCard } from '@/src/components/common/PlaylistCard';
import { SongCard } from '@/src/components/common/SongCard';

import {
  FLATLIST_INITIAL_NUM_TO_RENDER,
  FLATLIST_MAX_TO_RENDER_PER_BATCH,
} from '@/src/constants/performance';
import { Colors, Layout, Spacing, Typography } from '@/constants/theme';

const SONG_ITEM_HEIGHT = 50 + Layout.screenPadding * 2;

const THEME_OPTIONS: { value: 'light' | 'dark' | 'system'; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
];

export default function LibraryScreen() {
  const router = useRouter();
  const { favorites, playlists, play, toggleFavorite, createPlaylist } = useMusic();
  const { colorScheme, preference, setPreference } = useThemeContext();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const colors = Colors[colorScheme];

  const favoriteSongs = useMemo(() => {
    return favorites
      .map((id) => getSongById(id))
      .filter((s): s is Song => s !== undefined);
  }, [favorites]);

  const handlePlaylistPress = useCallback(
    (playlist: Playlist) => {
      router.push(`/playlist/${playlist.id}`);
    },
    [router]
  );

  const handleCreatePlaylist = useCallback(
    (name: string) => {
      const id = createPlaylist(name);
      setShowCreateModal(false);
      router.push(`/playlist/${id}`);
    },
    [createPlaylist, router]
  );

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

  const renderFavoriteItem = useCallback(
    ({ item }: { item: Song }) => (
      <SongCard
        song={item}
        onPress={handleSongPress}
        isFavorite
        onFavoritePress={(s) => toggleFavorite(s.id)}
      />
    ),
    [handleSongPress, toggleFavorite]
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Library</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Your playlists and favorites
        </Text>
      </View>

      <View style={[styles.section, styles.themeSection]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
        <View style={styles.themeRow}>
          {THEME_OPTIONS.map((opt) => (
            <Pressable
              key={opt.value}
              onPress={() => setPreference(opt.value)}
              style={[
                styles.themeChip,
                { backgroundColor: colors.cardBackground, borderColor: colors.divider },
                preference === opt.value && {
                  backgroundColor: colors.primaryAccent,
                  borderColor: colors.primaryAccent,
                },
              ]}
              accessibilityLabel={`${opt.label} theme`}
              accessibilityRole="button"
              accessibilityState={{ selected: preference === opt.value }}>
              <Text
                style={[
                  styles.themeChipText,
                  { color: preference === opt.value ? '#FFFFFF' : colors.text },
                ]}>
                {opt.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <View style={styles.sectionRow}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Playlists
            </Text>
            <PrimaryButton
              title="Create"
              onPress={() => setShowCreateModal(true)}
              accessibilityLabel="Create playlist"
            />
          </View>
          {playlists.length === 0 ? (
            <EmptyState
              icon="playlist-remove"
              message="No playlists yet. Tap Create to make one."
              actionLabel="Create playlist"
              onAction={() => setShowCreateModal(true)}
            />
          ) : (
            playlists.map((pl) => (
              <PlaylistCard
                key={pl.id}
                playlist={pl}
                onPress={handlePlaylistPress}
              />
            ))
          )}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Favorites
          </Text>
          {favoriteSongs.length === 0 ? (
            <EmptyState
              icon="queue-music"
              message="No favorites yet. Tap the heart on any song to add it here."
            />
          ) : (
            <FlatList
              data={favoriteSongs}
              keyExtractor={keyExtractor}
              getItemLayout={getItemLayout}
              initialNumToRender={FLATLIST_INITIAL_NUM_TO_RENDER}
              maxToRenderPerBatch={FLATLIST_MAX_TO_RENDER_PER_BATCH}
              renderItem={renderFavoriteItem}
              scrollEnabled={false}
              style={styles.favoritesList}
            />
          )}
        </View>
      </ScrollView>

      <CreatePlaylistModal
        visible={showCreateModal}
        onCreate={handleCreatePlaylist}
        onClose={() => setShowCreateModal(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Layout.screenPadding,
    paddingTop: Layout.screenPadding,
    paddingBottom: Spacing.Small,
  },
  title: {
    fontSize: Typography.H1.size,
    fontWeight: Typography.H1.weight,
  },
  subtitle: {
    fontSize: Typography.BodyRegular.size,
    marginTop: Spacing.XS,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.XL,
  },
  section: {
    marginTop: Layout.sectionSpacing,
    paddingHorizontal: Layout.screenPadding,
  },
  themeSection: {
    marginTop: Spacing.Small,
  },
  themeRow: {
    flexDirection: 'row',
    gap: Spacing.Small,
    marginTop: Spacing.Small,
  },
  themeChip: {
    paddingHorizontal: Spacing.Medium,
    paddingVertical: Spacing.Small,
    borderRadius: 20,
    borderWidth: 1,
  },
  themeChipText: {
    fontSize: 14,
    fontWeight: '500',
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.Small,
  },
  sectionTitle: {
    fontSize: Typography.H2.size,
    fontWeight: Typography.H2.weight,
  },
  emptyText: {
    fontSize: Typography.BodyRegular.size,
    lineHeight: 22,
  },
  favoritesList: {
    flexGrow: 0,
  },
});
