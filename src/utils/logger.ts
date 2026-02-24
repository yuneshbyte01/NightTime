/**
 * Log errors only in development mode
 */

export const devLog = (message: string, ...args: unknown[]): void => {
  if (__DEV__) {
    console.log(`[NightTime] ${message}`, ...args);
  }
};

export const devWarn = (message: string, ...args: unknown[]): void => {
  if (__DEV__) {
    console.warn(`[NightTime] ${message}`, ...args);
  }
};

export const devError = (message: string, error?: unknown): void => {
  if (__DEV__) {
    console.error(`[NightTime] ${message}`, error);
  }
};
