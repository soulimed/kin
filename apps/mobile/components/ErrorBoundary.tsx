import React, { Component, ReactNode } from 'react';
import { View, StyleSheet } from 'react-native';
import { KinText, KinButton, colors, spacing } from '@kin/design-system';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <KinText variant="displaySmall" color={colors.neutral[900]} align="center">
            Something went wrong
          </KinText>
          <KinText
            variant="bodyMedium"
            color={colors.neutral[500]}
            align="center"
            style={styles.message}
          >
            {this.state.error?.message ?? 'An unexpected error occurred'}
          </KinText>
          <KinButton
            title="Try Again"
            onPress={() => this.setState({ hasError: false, error: undefined })}
            variant="outline"
            style={styles.button}
          />
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['3xl'],
  },
  message: { marginTop: spacing.md, marginBottom: spacing['2xl'] },
  button: { minWidth: 160 },
});
