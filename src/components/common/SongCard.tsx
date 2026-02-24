/**
 * SongCard – horizontal layout, 50x50 album image, 3-dot menu
 */

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useCallback } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
} from 'react-native';

import { LikeButton } from '../ui/LikeButton';
import { MIN_TOUCH_TARGET } from '@/src/constants/accessibility';
import { Colors, Components, Layout, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

import type { Song } from '../../types';

export interface SongCardProps {
  song: Song;
  onPress?: (song: Song) => void;
  onMenuPress?: (song: Song) => void;
  isFavorite?: boolean;
  onFavoritePress?: (song: Song) => void;
}

/**
 * Renders a horizontal song card with album art, title, artist, and menu
 */
export const SongCard = React.memo<SongCardProps>(({
  song,
  onPress,
  onMenuPress,
  isFavorite = false,
  onFavoritePress,
}) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  const handlePress = useCallback(
    (_e: GestureResponderEvent) => {
      onPress?.(song);
    },
    [onPress, song]
  );

  const handleMenuPress = useCallback(
    (e: GestureResponderEvent) => {
      e.stopPropagation();
      onMenuPress?.(song);
    },
    [onMenuPress, song]
  );

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      accessibilityLabel={`Play ${song.title} by ${song.artist}`}
      accessibilityRole="button">
      <View style={[styles.albumArt, { backgroundColor: colors.divider }]}>
        <MaterialIcons name="music-note" size={24} color={colors.textSecondary} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {song.title}
        </Text>
        <Text style={[styles.artist, { color: colors.textSecondary }]} numberOfLines={1}>
          {song.artist}
        </Text>
      </View>
      <Text style={[styles.duration, { color: colors.textSecondary }]}>
        {formatDuration(song.duration)}
      </Text>
      {onFavoritePress && (
        <LikeButton
          isFavorite={isFavorite}
          onPress={() => onFavoritePress(song)}
        />
      )}
      <Pressable
        onPress={handleMenuPress}
        style={({ pressed }) => [styles.menuButton, pressed && styles.menuPressed]}
        hitSlop={8}
        accessibilityLabel="More options"
        accessibilityRole="button">
        <MaterialIcons name="more-vert" size={24} color={colors.textSecondary} />
      </Pressable>
    </Pressable>
  );
});

SongCard.displayName = 'SongCard';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.screenPadding,
    paddingHorizontal: Layout.screenPadding,
    minHeight: MIN_TOUCH_TARGET,
  },
  pressed: {
    opacity: 0.9,
  },
  albumArt: {
    width: Components.songCard.albumSize,
    height: Components.songCard.albumSize,
    borderRadius: Components.songCard.borderRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginLeft: Layout.screenPadding,
  },
  title: {
    fontSize: Typography.BodyLarge.size,
    fontWeight: Typography.BodyLarge.weight,
    lineHeight: Typography.lineHeight * Typography.BodyLarge.size,
  },
  artist: {
    fontSize: Typography.BodyRegular.size,
    fontWeight: Typography.BodyRegular.weight,
    lineHeight: Typography.lineHeight * Typography.BodyRegular.size,
  },
  duration: {
    fontSize: Typography.Caption.size,
    marginRight: 8,
  },
  favoriteButton: {
    padding: 4,
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuButton: {
    padding: 4,
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuPressed: {
    opacity: 0.7,
  },
});
