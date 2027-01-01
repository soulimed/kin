import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { typography } from '../tokens/typography';
import { isRtlLayout } from '../rtl';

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
  const rtl = isRtlLayout();
  const textAlign = align === 'auto' ? (rtl ? 'right' : 'left') : align;

  return (
    <Text
      style={[
        typography[variant],
        { textAlign, writingDirection: rtl ? 'rtl' : 'ltr' },
        color ? { color } : undefined,
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
