/**
 * Safe AsyncStorage helpers – handle corrupted data, reset on parse failure
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

import { devWarn } from './logger';

/**
 * Safely parse JSON, return default on failure
 */
export const safeParse = <T>(raw: string | null, defaultValue: T): T => {
  if (!raw) return defaultValue;
  try {
    const parsed = JSON.parse(raw) as T;
    return parsed ?? defaultValue;
  } catch {
    devWarn('safeParse: Invalid JSON, using default');
    return defaultValue;
  }
};

/**
 * Safely get and parse, optionally clear corrupted key
 */
export const safeGet = async <T>(
  key: string,
  defaultValue: T,
  clearOnError = true
): Promise<T> => {
  try {
    const raw = await AsyncStorage.getItem(key);
    return safeParse(raw, defaultValue);
  } catch (e) {
    devWarn(`safeGet failed for ${key}`, e);
    if (clearOnError) {
      try {
        await AsyncStorage.removeItem(key);
      } catch {
        // Ignore clear failure
      }
    }
    return defaultValue;
  }
};
