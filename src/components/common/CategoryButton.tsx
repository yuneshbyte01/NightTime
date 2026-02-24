/**
 * CategoryButton – rounded rectangle, light coral / solid coral when active
 */

import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { MIN_TOUCH_TARGET } from '@/src/constants/accessibility';
import { Colors, Components } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface CategoryButtonProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
}

/**
 * Renders a category filter button
 */
export const CategoryButton = React.memo<CategoryButtonProps>(({
  label,
  active = false,
  onPress,
}) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: active ? colors.primaryAccent : (colors.lightCoral ?? colors.divider),
        },
        pressed && styles.pressed,
      ]}
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}>
      <Text
        style={[
          styles.label,
          { color: active ? '#FFFFFF' : colors.text },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
});

CategoryButton.displayName = 'CategoryButton';

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: Components.categoryButton.paddingHorizontal,
    paddingVertical: Components.categoryButton.paddingVertical,
    borderRadius: 12,
    minHeight: MIN_TOUCH_TARGET,
    minWidth: MIN_TOUCH_TARGET,
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.97 }],
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
});
