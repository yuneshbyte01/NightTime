/**
 * EmptyState – minimal icon + clear CTA per visualstyles
 */

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { PrimaryButton } from './PrimaryButton';
import { Colors, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface EmptyStateProps {
  icon?: 'inbox' | 'queue-music' | 'playlist-remove';
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

const DEFAULT_ICON = 'inbox';

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = DEFAULT_ICON,
  message,
  actionLabel,
  onAction,
}) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  return (
    <View style={styles.container}>
      <MaterialIcons
        name={icon}
        size={48}
        color={colors.textSecondary}
        style={styles.icon}
      />
      <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
      {actionLabel && onAction && (
        <PrimaryButton
          title={actionLabel}
          onPress={onAction}
          accessibilityLabel={actionLabel}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.Large,
  },
  icon: {
    marginBottom: Spacing.Medium,
  },
  message: {
    fontSize: Typography.BodyRegular.size,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.Medium,
  },
});
