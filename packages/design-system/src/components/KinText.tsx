import React from 'react';
import { Text, TextProps, StyleSheet, I18nManager } from 'react-native';
import { typography } from '../tokens/typography';

type TypographyVariant = keyof typeof typography;

interface KinTextProps extends TextProps {
  variant?: TypographyVariant;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'auto';
}

export function KinText({
  variant = 'bodyMedium',
  color,
  align = 'auto',
  style,
  children,
  ...rest
}: KinTextProps) {
  const textAlign = align === 'auto' ? (I18nManager.isRTL ? 'right' : 'left') : align;

  return (
    <Text
      style={[
        typography[variant],
        { textAlign, writingDirection: I18nManager.isRTL ? 'rtl' : 'ltr' },
        color ? { color } : undefined,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
