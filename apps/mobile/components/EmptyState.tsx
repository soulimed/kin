import React from 'react';
import { View, StyleSheet } from 'react-native';
import { KinText, colors, spacing } from '@kin/design-system';

interface EmptyStateProps {
  icon?: string;
  title: string;
  message?: string;
}

export function EmptyState({ icon, title, message }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      {icon && (
        <KinText variant="displayLarge" align="center" style={styles.icon}>
          {icon}
        </KinText>
      )}
      <KinText variant="headingMedium" color={colors.neutral[600]} align="center">
        {title}
      </KinText>
      {message && (
        <KinText variant="bodySmall" color={colors.neutral[400]} align="center" style={styles.message}>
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
  icon: { marginBottom: spacing.lg },
  message: { marginTop: spacing.sm },
});
