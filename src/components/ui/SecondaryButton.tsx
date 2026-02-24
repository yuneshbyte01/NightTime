/**
 * SecondaryButton – transparent, 1px coral border, per visualstyles.json
 */

import React from 'react';
import { Pressable, StyleSheet, Text, type GestureResponderEvent } from 'react-native';

import { Colors, Components, Spacing } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface SecondaryButtonProps {
  title: string;
  onPress?: (e: GestureResponderEvent) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
}

export const SecondaryButton: React.FC<SecondaryButtonProps> = ({
  title,
  onPress,
  disabled = false,
  accessibilityLabel,
}) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        {
          borderColor: disabled ? colors.divider : colors.primaryAccent,
        },
        pressed && !disabled && styles.pressed,
      ]}
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityRole="button"
      accessibilityState={{ disabled }}>
      <Text
        style={[
          styles.text,
          { color: disabled ? colors.textSecondary : colors.primaryAccent },
        ]}>
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: Components.button.primary.height,
    borderRadius: Components.button.primary.borderRadius,
    borderWidth: Components.button.secondary.borderWidth,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.Medium,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.97 }],
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
