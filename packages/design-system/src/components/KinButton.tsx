import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { KinText } from './KinText';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { radius } from '../tokens/radius';
import { isRtlLayout } from '../rtl';

interface KinButtonProps {
  title: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export function KinButton({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
}: KinButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
      style={[
        styles.base,
        sizeStyles[size],
        variantStyles[variant],
        isDisabled && styles.disabled,
        { flexDirection: isRtlLayout() ? 'row-reverse' : 'row' },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'primary' ? colors.neutral[0] : colors.primary[500]}
        />
      ) : (
        <KinText
          variant={size === 'lg' ? 'labelLarge' : 'labelMedium'}
          color={variant === 'primary' ? colors.neutral[0] : colors.primary[500]}
          align="center"
        >
          {title}
        </KinText>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  disabled: {
    opacity: 0.5,
  },
});

const sizeStyles = StyleSheet.create({
  sm: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
  md: { paddingVertical: spacing.md, paddingHorizontal: spacing.xl },
  lg: { paddingVertical: spacing.lg, paddingHorizontal: spacing['2xl'] },
});

const variantStyles = StyleSheet.create({
  primary: { backgroundColor: colors.primary[500] },
  secondary: { backgroundColor: colors.primary[100] },
  outline: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary[500] },
  ghost: { backgroundColor: 'transparent' },
});
