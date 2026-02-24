/**
 * NightTime theme – colors, spacing, typography from visualstyles.json
 * Light and dark mode support.
 */

import { Platform } from 'react-native';

/** Primary accent – buttons, active tabs, highlights */
const primaryAccentLight = '#E58F8F';
const primaryAccentDark = '#FF6B6B';

export const Colors = {
  light: {
    text: '#222222',
    lightCoral: 'rgba(229, 143, 143, 0.35)',
    textSecondary: '#777777',
    background: '#F4F4F4',
    cardBackground: '#FFFFFF',
    divider: '#E0E0E0',
    tint: primaryAccentLight,
    primaryAccent: primaryAccentLight,
    primaryDark: '#1E1E1E',
    icon: '#222222',
    tabIconDefault: '#777777',
    tabIconSelected: primaryAccentLight,
  },
  dark: {
    text: '#FFFFFF',
    lightCoral: 'rgba(255, 107, 107, 0.3)',
    textSecondary: '#AAAAAA',
    background: '#121212',
    cardBackground: '#1E1E1E',
    divider: '#333333',
    tint: primaryAccentDark,
    primaryAccent: primaryAccentDark,
    primaryDark: '#1E1E1E',
    icon: '#FFFFFF',
    tabIconDefault: '#AAAAAA',
    tabIconSelected: primaryAccentDark,
  },
};

/** Spacing scale (px) */
export const Spacing = {
  XS: 4,
  Small: 8,
  Medium: 16,
  Large: 24,
  XL: 32,
} as const;

/** Layout tokens */
export const Layout = {
  screenPadding: 16,
  cardPadding: 12,
  sectionSpacing: 24,
  buttonHeight: 50,
  borderRadius: 12,
  albumImageSize: 50,
  playButtonSize: 60,
  skipButtonSize: 30,
} as const;

/** Typography sizes and weights per visualstyles.json */
export const Typography = {
  H1: { size: 24, weight: '700' as const },
  H2: { size: 20, weight: '600' as const },
  BodyLarge: { size: 16, weight: '500' as const },
  BodyRegular: { size: 14, weight: '400' as const },
  Caption: { size: 12, weight: '400' as const },
  lineHeight: 1.4,
} as const;

/** Component-specific tokens from visualstyles.json */
export const Components = {
  button: {
    primary: {
      borderRadius: 24,
      height: 50,
      background: primaryAccentLight,
      text: '#FFFFFF',
    },
    secondary: {
      borderWidth: 1,
      borderColor: primaryAccentLight,
      text: primaryAccentLight,
    },
  },
  songCard: {
    albumSize: 50,
    borderRadius: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  player: {
    playButtonSize: 60,
    skipButtonSize: 30,
  },
  tabBar: {
    height: 60,
    labelFontSize: 12,
    navIconSize: 22,
  },
} as const;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
