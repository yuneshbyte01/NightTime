/**
 * PlaylistCard – displays playlist name and song count
 */

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Layout, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

import type { Playlist } from '../../types';

export interface PlaylistCardProps {
  playlist: Playlist;
  onPress?: (playlist: Playlist) => void;
}

export const PlaylistCard = React.memo<PlaylistCardProps>(({ playlist, onPress }) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];
  const songCount = playlist.songIds.length;

  return (
    <Pressable
      onPress={() => onPress?.(playlist)}
      style={({ pressed }) => [styles.container, pressed && styles.pressed]}
      accessibilityLabel={`${playlist.name}, ${songCount} songs`}
      accessibilityRole="button">
      <View style={[styles.iconWrap, { backgroundColor: colors.divider }]}>
        <MaterialIcons name="playlist-play" size={32} color={colors.textSecondary} />
      </View>
      <View style={styles.content}>
        <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
          {playlist.name}
        </Text>
        <Text style={[styles.count, { color: colors.textSecondary }]}>
          {songCount} {songCount === 1 ? 'song' : 'songs'}
        </Text>
      </View>
      <MaterialIcons name="chevron-right" size={24} color={colors.textSecondary} />
    </Pressable>
  );
});

PlaylistCard.displayName = 'PlaylistCard';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Layout.screenPadding,
    paddingHorizontal: Layout.screenPadding,
  },
  pressed: { opacity: 0.9 },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginLeft: Layout.screenPadding,
  },
  name: {
    fontSize: Typography.BodyLarge.size,
    fontWeight: Typography.BodyLarge.weight,
  },
  count: {
    fontSize: Typography.Caption.size,
    marginTop: 2,
  },
});
