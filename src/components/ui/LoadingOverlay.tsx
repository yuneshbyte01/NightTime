/**
 * LoadingOverlay – centered ActivityIndicator per visualstyles
 */

import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface LoadingOverlayProps {
  visible?: boolean;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ visible = true }) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  if (!visible) return null;

  return (
    <View style={[styles.overlay, { backgroundColor: colors.background }]} pointerEvents="box-none">
      <ActivityIndicator size="large" color={colors.primaryAccent} />
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
