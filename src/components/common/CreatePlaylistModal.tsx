/**
 * CreatePlaylistModal – prompt for new playlist name
 */

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useCallback, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { PrimaryButton } from '../ui/PrimaryButton';
import { Colors, Layout, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface CreatePlaylistModalProps {
  visible: boolean;
  onCreate: (name: string) => void;
  onClose: () => void;
}

export const CreatePlaylistModal: React.FC<CreatePlaylistModalProps> = ({
  visible,
  onCreate,
  onClose,
}) => {
  const [name, setName] = useState('');
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  const handleCreate = useCallback(() => {
    const trimmed = name.trim();
    if (trimmed) {
      onCreate(trimmed);
      setName('');
      onClose();
    }
  }, [name, onCreate, onClose]);

  const handleClose = useCallback(() => {
    setName('');
    onClose();
  }, [onClose]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}>
      <Pressable style={styles.overlay} onPress={handleClose}>
        <Pressable
          style={[styles.content, { backgroundColor: colors.cardBackground }]}
          onPress={(e) => e.stopPropagation()}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>New playlist</Text>
            <Pressable
              onPress={handleClose}
              style={styles.closeButton}
              accessibilityLabel="Close"
              accessibilityRole="button">
              <MaterialIcons name="close" size={24} color={colors.text} />
            </Pressable>
          </View>
          <TextInput
            style={[
              styles.input,
              {
                color: colors.text,
                backgroundColor: colors.background,
                borderColor: colors.divider,
              },
            ]}
            placeholder="Playlist name"
            placeholderTextColor={colors.textSecondary}
            value={name}
            onChangeText={setName}
            autoFocus
            autoCapitalize="words"
            accessibilityLabel="Playlist name"
            accessibilityHint="Enter a name for your new playlist"
          />
          <View style={styles.buttonWrap}>
            <PrimaryButton
              title="Create"
              onPress={handleCreate}
              disabled={!name.trim()}
              accessibilityLabel="Create playlist"
            />
          </View>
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
    borderRadius: 12,
    padding: Layout.screenPadding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.Medium,
  },
  title: {
    flex: 1,
    fontSize: Typography.H2.size,
    fontWeight: Typography.H2.weight,
  },
  closeButton: {
    padding: Spacing.XS,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    fontSize: Typography.BodyRegular.size,
    padding: Layout.screenPadding,
    borderRadius: 8,
    borderWidth: 1,
  },
  buttonWrap: {
    marginTop: Spacing.Medium,
  },
});
