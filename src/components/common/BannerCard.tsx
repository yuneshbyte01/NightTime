/**
 * BannerCard – promotional/feature card for bottom section
 */

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Layout, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface BannerCardProps {
  title?: string;
  subtitle?: string;
  onPress?: () => void;
}

/**
 * Renders a banner card for the home screen bottom section
 */
export const BannerCard = React.memo<BannerCardProps>(({
  title = 'NightTime',
  subtitle = 'Your offline music companion',
  onPress,
}) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.divider,
        },
        pressed && styles.pressed,
      ]}
      accessibilityLabel={`${title}: ${subtitle}`}
      accessibilityRole="button">
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
      </View>
    </Pressable>
  );
});

BannerCard.displayName = 'BannerCard';

const styles = StyleSheet.create({
  container: {
    padding: Spacing.Large,
    borderRadius: 12,
    borderWidth: 1,
    marginHorizontal: Layout.screenPadding,
    marginBottom: Layout.screenPadding,
  },
  pressed: {
    opacity: 0.95,
  },
  content: {
    gap: Spacing.XS,
  },
  title: {
    fontSize: Typography.H2.size,
    fontWeight: Typography.H2.weight,
  },
  subtitle: {
    fontSize: Typography.BodyRegular.size,
    fontWeight: Typography.BodyRegular.weight,
  },
});
