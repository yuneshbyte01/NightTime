import { useContext, useEffect, useState } from 'react';
import { useColorScheme as useRNColorScheme } from 'react-native';
import { ThemeContext } from '@/src/context/ThemeContext';

/**
 * Returns effective color scheme; on web, defers to client to support static rendering
 */
export function useColorScheme() {
  const [hasHydrated, setHasHydrated] = useState(false);
  useEffect(() => setHasHydrated(true), []);

  const themeContext = useContext(ThemeContext);
  const system = useRNColorScheme();

  if (!hasHydrated) return 'light';
  if (themeContext) return themeContext.colorScheme;
  return system ?? 'light';
}
