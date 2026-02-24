/**
 * Player screen – artwork, song info, like/save, playback controls
 */

import { useRouter } from 'expo-router';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useCallback } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LikeButton } from '@/src/components/ui/LikeButton';
import { useMusic } from '@/src/context/MusicContext';
import { ICON_SIZES } from '@/src/constants/accessibility';
import { Colors, Layout, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function PlayerScreen() {
  const router = useRouter();
  const { currentSong, isPlaying, play, pause, next, prev, toggleFavorite, favorites } = useMusic();
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  const handlePlayPause = useCallback(() => {
    if (!currentSong) return;
    if (isPlaying) pause();
    else play(currentSong);
  }, [currentSong, isPlaying, play, pause]);

  const handlePrev = useCallback(() => prev(), [prev]);
  const handleNext = useCallback(() => next(), [next]);

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (!currentSong) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="chevron-left" size={32} color={colors.text} />
        </Pressable>
        <View style={styles.empty}>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Select a song to play
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const isFavorite = favorites.includes(currentSong.id);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['top', 'left', 'right']}>
      <Pressable
        onPress={() => router.back()}
        style={styles.backButton}
        accessibilityLabel="Go back"
        accessibilityRole="button">
        <MaterialIcons name="chevron-left" size={32} color={colors.text} />
      </Pressable>
    <ScrollView
      style={styles.scrollFill}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      <View style={styles.artworkContainer}>
        <View style={[styles.artwork, { backgroundColor: colors.divider }]}>
          <MaterialIcons name="music-note" size={80} color={colors.textSecondary} />
        </View>
      </View>

      <View style={styles.songInfo}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {currentSong.title}
        </Text>
        <Text style={[styles.artist, { color: colors.textSecondary }]} numberOfLines={1}>
          {currentSong.artist}
        </Text>
      </View>

      <View style={styles.actions}>
        <LikeButton
          isFavorite={isFavorite}
          onPress={() => toggleFavorite(currentSong.id)}
          size={28}
        />
        <Pressable
          style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
          hitSlop={12}
          accessibilityLabel="Save to playlist"
          accessibilityRole="button">
          <MaterialIcons name="playlist-add" size={28} color={colors.textSecondary} />
        </Pressable>
      </View>

      <View style={styles.controls}>
        <Pressable
          style={styles.shuffleButton}
          accessibilityLabel="Shuffle"
          accessibilityRole="button">
          <MaterialIcons name="shuffle" size={ICON_SIZES.playerShuffle} color={colors.textSecondary} />
        </Pressable>
        <Pressable
          onPress={handlePrev}
          style={({ pressed }) => [styles.skipButton, pressed && styles.pressed]}
          accessibilityLabel="Previous song"
          accessibilityRole="button">
          <MaterialIcons name="skip-previous" size={ICON_SIZES.playerSkip} color={colors.text} />
        </Pressable>

        <Pressable
          onPress={handlePlayPause}
          style={({ pressed }) => [
            styles.playButton,
            { backgroundColor: colors.primaryAccent },
            pressed && styles.pressed,
          ]}
          accessibilityLabel={isPlaying ? 'Pause' : 'Play'}
          accessibilityRole="button">
          <MaterialIcons
            name={isPlaying ? 'pause' : 'play-arrow'}
            size={36}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          onPress={handleNext}
          style={({ pressed }) => [styles.skipButton, pressed && styles.pressed]}
          accessibilityLabel="Next song"
          accessibilityRole="button">
          <MaterialIcons name="skip-next" size={ICON_SIZES.playerSkip} color={colors.text} />
        </Pressable>
        <Pressable
          style={styles.shuffleButton}
          accessibilityLabel="Repeat"
          accessibilityRole="button">
          <MaterialIcons name="repeat" size={ICON_SIZES.playerShuffle} color={colors.textSecondary} />
        </Pressable>
      </View>

      <Text style={[styles.duration, { color: colors.textSecondary }]}>
        {formatDuration(currentSong.duration)}
      </Text>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollFill: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: Spacing.Large,
    paddingBottom: Spacing.XL,
    alignItems: 'center',
  },
  backButton: {
    alignSelf: 'flex-start',
    padding: Spacing.Small,
    marginLeft: Layout.screenPadding,
    minWidth: 44,
    minHeight: 44,
  },
  artworkContainer: {
    marginTop: Spacing.Large,
    marginBottom: Spacing.Large,
  },
  artwork: {
    width: 240,
    height: 240,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  songInfo: {
    paddingHorizontal: Layout.screenPadding,
    alignItems: 'center',
    marginBottom: Spacing.Medium,
  },
  title: {
    fontSize: Typography.H1.size,
    fontWeight: Typography.H1.weight,
    textAlign: 'center',
  },
  artist: {
    fontSize: Typography.BodyRegular.size,
    fontWeight: Typography.BodyRegular.weight,
    marginTop: Spacing.XS,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.Large,
    marginBottom: Spacing.Large,
  },
  actionButton: {
    padding: Spacing.Small,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.Large,
  },
  skipButton: {
    padding: Spacing.Small,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shuffleButton: {
    padding: Spacing.Small,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButton: {
    width: ICON_SIZES.playerPlay,
    height: ICON_SIZES.playerPlay,
    borderRadius: ICON_SIZES.playerPlay / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.97 }],
  },
  duration: {
    marginTop: Spacing.Medium,
    fontSize: Typography.Caption.size,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: Typography.BodyRegular.size,
  },
});
