/**
 * Global Error Boundary – catches render errors and shows fallback UI
 */

import React, { type ErrorInfo, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { devError } from '../../utils/logger';
import { Colors, Layout, Spacing, Typography } from '@/constants/theme';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    devError('ErrorBoundary caught:', error, errorInfo.componentStack);
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: null });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <SafeAreaView style={[styles.container, { backgroundColor: Colors.light.background }]} edges={['top', 'bottom', 'left', 'right']}>
          <Text style={[styles.title, { color: Colors.light.text }]}>
            Something went wrong
          </Text>
          <Text style={[styles.message, { color: Colors.light.textSecondary }]}>
            We encountered an unexpected error. Please try again.
          </Text>
          <Pressable
            onPress={this.handleRetry}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: Colors.light.primaryAccent },
              pressed && styles.pressed,
            ]}>
            <Text style={styles.buttonText}>Try again</Text>
          </Pressable>
        </SafeAreaView>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Layout.screenPadding,
  },
  title: {
    fontSize: Typography.H1.size,
    fontWeight: Typography.H1.weight,
    marginBottom: Spacing.Small,
  },
  message: {
    fontSize: Typography.BodyRegular.size,
    textAlign: 'center',
    marginBottom: Spacing.Large,
  },
  button: {
    paddingHorizontal: Spacing.Large,
    paddingVertical: Spacing.Small,
    borderRadius: 12,
  },
  pressed: {
    opacity: 0.9,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: Typography.BodyRegular.size,
    fontWeight: '600',
  },
});
