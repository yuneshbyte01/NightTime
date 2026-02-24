import { useContext } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { ThemeContext } from '@/src/context/ThemeContext';

/** Returns effective color scheme (respects user preference from ThemeContext) */
export function useColorScheme(): 'light' | 'dark' {
  const themeContext = useContext(ThemeContext);
  const system = useRNColorScheme();
  const scheme = themeContext?.colorScheme ?? system ?? 'light';
  return scheme === 'dark' ? 'dark' : 'light';
}
