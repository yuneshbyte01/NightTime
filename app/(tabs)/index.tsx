/**
 * Home Screen – Categories, Quick Picks, Banner
 */

import { useRouter } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useMusic } from '@/src/context/MusicContext';
import { loadSongs } from '@/src/utils/loadSongs';
import type { Song } from '@/src/types';

import { AddToPlaylistModal } from '@/src/components/common/AddToPlaylistModal';
import { BannerCard } from '@/src/components/common/BannerCard';
import { CategoryButton } from '@/src/components/common/CategoryButton';
import { SongCard } from '@/src/components/common/SongCard';

import {
  FLATLIST_INITIAL_NUM_TO_RENDER,
  FLATLIST_MAX_TO_RENDER_PER_BATCH,
  FLATLIST_WINDOW_SIZE,
} from '@/src/constants/performance';
import { Colors, Layout, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const SONG_ITEM_HEIGHT = 50 + Layout.screenPadding * 2;

export default function HomeScreen() {
  const router = useRouter();
  const { play, favorites, toggleFavorite, playlists, addToPlaylist } = useMusic();
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [addToPlaylistSong, setAddToPlaylistSong] = useState<Song | null>(null);

  const songs = useMemo(() => loadSongs(), []);
  const categories = useMemo(() => {
    const cats = new Set<string>(['All']);
    songs.forEach((s) => s.category && cats.add(s.category));
    return Array.from(cats);
  }, [songs]);

  const filteredSongs = useMemo(() => {
    if (selectedCategory === 'All') return songs;
    return songs.filter((s) => s.category === selectedCategory);
  }, [songs, selectedCategory]);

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
      <>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Categories
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}>
            {categories.map((cat) => (
              <CategoryButton
                key={cat}
                label={cat}
                active={selectedCategory === cat}
                onPress={() => setSelectedCategory(cat)}
              />
            ))}
          </ScrollView>
        </View>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Quick Picks
          </Text>
        </View>
      </>
    ),
    [categories, selectedCategory, colors.text]
  );

  const renderFooter = useCallback(
    () => (
      <View style={styles.bannerSection}>
        <BannerCard
          title="NightTime"
          subtitle="Your offline music companion"
        />
      </View>
    ),
    []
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
        data={filteredSongs}
        keyExtractor={keyExtractor}
        getItemLayout={getItemLayout}
        initialNumToRender={FLATLIST_INITIAL_NUM_TO_RENDER}
        maxToRenderPerBatch={FLATLIST_MAX_TO_RENDER_PER_BATCH}
        windowSize={FLATLIST_WINDOW_SIZE}
        removeClippedSubviews
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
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
  section: {
    marginTop: Layout.sectionSpacing,
    paddingHorizontal: Layout.screenPadding,
  },
  sectionTitle: {
    fontSize: Typography.H2.size,
    fontWeight: Typography.H2.weight,
    marginBottom: Spacing.Small,
  },
  categoryList: {
    flexDirection: 'row',
    gap: Spacing.Small,
    paddingVertical: Spacing.XS,
  },
  bannerSection: {
    marginTop: Layout.sectionSpacing,
  },
});
