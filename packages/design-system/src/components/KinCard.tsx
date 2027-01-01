import React, { ReactNode } from 'react';
import { View, ViewProps, StyleSheet, Platform } from 'react-native';
import { spacing } from '../tokens/spacing';
import { radius } from '../tokens/radius';
import { elevation } from '../tokens/elevation';
import { isRtlLayout } from '../rtl';

interface KinCardProps extends ViewProps {
  children: ReactNode;
  variant?: 'flat' | 'elevated' | 'outlined';
  padding?: keyof typeof spacing;
}

export function KinCard({
  children,
  variant = 'elevated',
  padding = 'lg',
  style,
  ...rest
}: KinCardProps) {
  return (
    <View
      style={[
        styles.base,
        { padding: spacing[padding] },
        variant === 'elevated' && elevation.sm,
        variant === 'outlined' && styles.outlined,
        Platform.OS === 'web' ? null : { direction: isRtlLayout() ? 'rtl' : 'ltr' },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  outlined: {
    borderWidth: 1,
    borderColor: '#D4D4D8',
  },
});
