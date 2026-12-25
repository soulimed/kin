import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { KinText, colors, spacing } from '@kin/design-system';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message }: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary[500]} />
      {message && (
        <KinText variant="bodySmall" color={colors.neutral[400]} style={styles.text}>
          {message}
        </KinText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing['3xl'],
  },
  text: { marginTop: spacing.lg },
});
