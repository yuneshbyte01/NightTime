/**
 * Navigation config – tab bar, stack options from visualstyles.json
 */

import { Colors, Components } from '@/constants/theme';

/** Tab bar config per visualstyles.json */
export const TAB_BAR_CONFIG = {
  height: Components.tabBar.height,
  activeTintColor: Colors.light.primaryAccent,
  inactiveTintColor: Colors.light.textSecondary,
  labelFontSize: Components.tabBar.labelFontSize,
  backgroundColor: Colors.light.cardBackground,
} as const;

/** Screen names for type-safe navigation */
export const SCREENS = {
  TABS: '(tabs)',
  HOME: 'index',
  SAMPLES: 'samples',
  EXPLORE: 'explore',
  LIBRARY: 'library',
  PLAYER: 'player',
  PLAYLIST: 'playlist',
  MODAL: 'modal',
} as const;
