import React, { useState } from 'react';
import {
  View,
  TextInput,
  TextInputProps,
  StyleSheet,
} from 'react-native';
import { KinText } from './KinText';
import { colors } from '../tokens/colors';
import { spacing } from '../tokens/spacing';
import { radius } from '../tokens/radius';
import { fontFamilies } from '../tokens/typography';
import { isRtlLayout } from '../rtl';

interface KinInputProps extends TextInputProps {
  label?: string;
  error?: string;
  hint?: string;
}

export function KinInput({ label, error, hint, style, ...rest }: KinInputProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      {label && (
        <KinText variant="labelMedium" color={colors.neutral[600]} style={styles.label}>
          {label}
        </KinText>
      )}
      <TextInput
        style={[
          styles.input,
          focused && styles.focused,
          error ? styles.errorBorder : undefined,
          { textAlign: isRtlLayout() ? 'right' : 'left' },
          style,
        ]}
        placeholderTextColor={colors.neutral[400]}
        onFocus={(e) => {
          setFocused(true);
          rest.onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          rest.onBlur?.(e);
        }}
        {...rest}
      />
      {error && (
        <KinText variant="caption" color={colors.semantic.error} style={styles.helper}>
          {error}
        </KinText>
      )}
      {!error && hint && (
        <KinText variant="caption" color={colors.neutral[400]} style={styles.helper}>
          {hint}
        </KinText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: spacing.lg },
  label: { marginBottom: spacing.xs },
  input: {
    fontFamily: fontFamilies.body,
    fontSize: 15,
    lineHeight: 22,
    color: colors.neutral[900],
    backgroundColor: colors.neutral[50],
    borderWidth: 1.5,
    borderColor: colors.neutral[200],
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  focused: {
    borderColor: colors.primary[500],
    backgroundColor: colors.neutral[0],
  },
  errorBorder: {
    borderColor: colors.semantic.error,
  },
  helper: { marginTop: spacing.xs },
});
