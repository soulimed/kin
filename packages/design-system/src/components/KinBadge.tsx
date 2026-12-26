import React from 'react';
import { View, StyleSheet } from 'react-native';
import { KinText } from './KinText';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { radius } from '../tokens/radius';

interface KinBadgeProps {
  label: string;
  variant?: 'primary' | 'accent' | 'success' | 'warning' | 'error' | 'neutral';
}

const badgeColors = {
  primary: { bg: colors.primary[100], text: colors.primary[700] },
  accent: { bg: colors.accent[100], text: colors.accent[700] },
  success: { bg: '#DCFCE7', text: '#166534' },
  warning: { bg: '#FEF3C7', text: '#92400E' },
  error: { bg: '#FEE2E2', text: '#991B1B' },
  neutral: { bg: colors.neutral[100], text: colors.neutral[600] },
};

export function KinBadge({ label, variant = 'primary' }: KinBadgeProps) {
  const c = badgeColors[variant];
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }]}> 
      <KinText variant="labelSmall" color={c.text}>
        {label}
      </KinText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.full,
    alignSelf: 'flex-start',
  },
});
