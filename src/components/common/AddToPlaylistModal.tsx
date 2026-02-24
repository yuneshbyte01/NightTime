/**
 * AddToPlaylistModal – pick a playlist to add a song to
 */

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useCallback } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Colors, Layout, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

import type { Playlist, Song } from '../../types';

export interface AddToPlaylistModalProps {
  visible: boolean;
  song: Song | null;
  playlists: Playlist[];
  onSelect: (playlistId: string, songId: string) => void;
  onClose: () => void;
}

export const AddToPlaylistModal: React.FC<AddToPlaylistModalProps> = ({
  visible,
  song,
  playlists,
  onSelect,
  onClose,
}) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  const handleSelect = useCallback(
    (playlistId: string) => {
      if (song) {
        onSelect(playlistId, song.id);
        onClose();
      }
    },
    [song, onSelect, onClose]
  );

  if (!song) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable
          style={[styles.content, { backgroundColor: colors.cardBackground }]}
          onPress={(e) => e.stopPropagation()}>
          <View style={[styles.header, { borderBottomColor: colors.divider }]}>
            <Text style={[styles.title, { color: colors.text }]}>Add to playlist</Text>
            <Text style={[styles.songName, { color: colors.textSecondary }]} numberOfLines={1}>
              {song.title}
            </Text>
            <Pressable
              onPress={onClose}
              style={styles.closeButton}
              accessibilityLabel="Close"
              accessibilityRole="button">
              <MaterialIcons name="close" size={24} color={colors.text} />
            </Pressable>
          </View>
          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {playlists.length === 0 ? (
              <Text style={[styles.empty, { color: colors.textSecondary }]}>
                No playlists yet. Create one in Library.
              </Text>
            ) : (
              playlists.map((pl) => (
                <Pressable
                  key={pl.id}
                  onPress={() => handleSelect(pl.id)}
                  style={({ pressed }) => [
                    styles.item,
                    { borderBottomColor: colors.divider },
                    pressed && styles.itemPressed,
                  ]}
                  accessibilityLabel={`Add to ${pl.name}`}
                  accessibilityRole="button"
                  accessibilityHint="Adds this song to the selected playlist">
                  <MaterialIcons name="playlist-add" size={24} color={colors.text} />
                  <Text style={[styles.itemText, { color: colors.text }]} numberOfLines={1}>
                    {pl.name}
                  </Text>
                  <Text style={[styles.itemCount, { color: colors.textSecondary }]}>
                    {pl.songIds.length}
                  </Text>
                </Pressable>
              ))
            )}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Layout.screenPadding,
  },
  content: {
    width: '100%',
    maxHeight: '70%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  header: {
    padding: Layout.screenPadding,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: Typography.H2.size,
    fontWeight: Typography.H2.weight,
  },
  songName: {
    fontSize: Typography.BodyRegular.size,
    marginTop: Spacing.XS,
  },
  closeButton: {
    position: 'absolute',
    top: Layout.screenPadding,
    right: Layout.screenPadding,
    padding: Spacing.XS,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    maxHeight: 300,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Layout.screenPadding,
    borderBottomWidth: 1,
    gap: Spacing.Small,
  },
  itemPressed: { opacity: 0.7 },
  itemText: {
    flex: 1,
    fontSize: Typography.BodyRegular.size,
  },
  itemCount: {
    fontSize: Typography.Caption.size,
  },
  empty: {
    padding: Layout.screenPadding,
    fontSize: Typography.BodyRegular.size,
  },
});
