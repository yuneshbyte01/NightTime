/**
 * ToastContext – friendly toast messages per visualstyles
 */

import React, { createContext, useCallback, useContext, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Colors, Layout, Spacing, Typography } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

type ToastType = 'info' | 'error' | 'success';

interface ToastState {
  message: string;
  type: ToastType;
}

const ToastContext = createContext<{
  showToast: (message: string, type?: ToastType) => void;
} | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<ToastState | null>(null);
  const scheme = useColorScheme() ?? 'light';
  const colors = Colors[scheme];

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    setToast({ message, type });
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <View
          style={[
            styles.toast,
            {
              backgroundColor: colors.cardBackground,
              borderColor: colors.divider,
            },
          ]}>
          <Text style={[styles.text, { color: colors.text }]}>{toast.message}</Text>
        </View>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 100,
    left: Layout.screenPadding,
    right: Layout.screenPadding,
    padding: Spacing.Medium,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: Typography.BodyRegular.size,
  },
});
