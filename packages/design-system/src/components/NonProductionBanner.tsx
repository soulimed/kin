import React from 'react';
import { View, StyleSheet } from 'react-native';
import { KinText } from './KinText';
import { spacing } from '../tokens/spacing';

interface NonProductionBannerProps {
  message?: string;
}

export function NonProductionBanner({
  message = '\u26a0\ufe0f NON-PRODUCTION PROTOTYPE \u2014 Mock data only',
}: NonProductionBannerProps) {
  return (
    <View style={styles.banner}>
      <KinText variant="labelSmall" color="#FFFFFF" align="center">
        {message}
      </KinText>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#DC2626',
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
  },
});
