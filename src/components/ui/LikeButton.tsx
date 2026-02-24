/**
 * LikeButton – quick scale bounce on tap per visualstyles
 */

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useCallback } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { MIN_TOUCH_TARGET } from '@/src/constants/accessibility';
import { ANIMATION_DURATION } from '@/src/constants/animations';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export interface LikeButtonProps {
  isFavorite: boolean;
  onPress: () => void;
  size?: number;
}

export const LikeButton: React.FC<LikeButtonProps> = ({
  isFavorite,
  onPress,
  size = 24,
}) => {
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];
  const scale = useSharedValue(1);

  const handlePress = useCallback(() => {
    scale.value = withSequence(
      withTiming(1.2, { duration: ANIMATION_DURATION / 2 }),
      withTiming(1, { duration: ANIMATION_DURATION / 2 })
    );
    onPress();
  }, [onPress, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPress={handlePress}
      style={styles.button}
      hitSlop={8}
      accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      accessibilityRole="button">
      <Animated.View style={animatedStyle}>
        <MaterialIcons
          name={isFavorite ? 'favorite' : 'favorite-border'}
          size={size}
          color={isFavorite ? colors.primaryAccent : colors.textSecondary}
        />
      </Animated.View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 4,
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
