import React from 'react';
import { View, StyleSheet } from 'react-native';
import { KinText, colors, spacing } from '@kin/design-system';

interface BrandLockupProps {
  title: string;
  align?: 'center' | 'auto';
}

export function BrandLockup({ title, align = 'auto' }: BrandLockupProps) {
  return (
    <View style={styles.wrap}>
      <KinText variant="displayMedium" color={colors.neutral[900]} align={align}>
        {title}
      </KinText>
      <KinText variant="displayMedium" color={colors.neutral[900]} align={align}>
        KIN
      </KinText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.xs },
});
