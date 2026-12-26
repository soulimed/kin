import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, KinInput, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import { useAuth } from '../lib/auth-context';

export default function LoginScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;
  const { login, loading, error, clearError } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!email.trim()) errs.email = t('field_required');
    if (!password) errs.password = t('field_required');
    setLocalErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleLogin() {
    clearError();
    if (!validate()) return;
    try {
      await login(email.trim(), password);
      router.replace('/(tabs)' as any);
    } catch {
      // error is set in context
    }
  }

  return (
    <View style={[styles.container, isWide && styles.containerWide]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.back}>
        <KinText variant="bodyLarge" color={colors.primary[500]}>{'\u2190'}</KinText>
      </TouchableOpacity>

      <View style={styles.header}>
        <KinText variant="displayMedium" color={colors.neutral[900]}>{t('login')}</KinText>
        <KinText variant="bodyMedium" color={colors.neutral[500]} style={styles.subtitle}>KIN</KinText>
      </View>

      {error && (
        <View style={styles.errorBanner}>
          <KinText variant="bodySmall" color={colors.semantic.error}>{error}</KinText>
        </View>
      )}

      <View style={styles.form}>
        <KinInput
          label={t('email')}
          placeholder="name@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          error={localErrors.email}
        />
        <KinInput
          label={t('password')}
          placeholder={'\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022'}
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          error={localErrors.password}
        />
        <KinButton
          title={t('login')}
          variant="primary"
          size="lg"
          style={styles.button}
          onPress={handleLogin}
          loading={loading}
          disabled={loading}
        />
      </View>

      <TouchableOpacity onPress={() => router.push('/forgot-password')} style={styles.forgotLink}>
        <KinText variant="bodySmall" color={colors.primary[500]}>{t('forgot_password')}</KinText>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/register')} style={styles.switchLink}>
        <KinText variant="bodySmall" color={colors.neutral[400]} align="center">
          {t('no_account')}{' '}
        </KinText>
        <KinText variant="labelMedium" color={colors.primary[500]}>{t('register')}</KinText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing['3xl'], backgroundColor: '#FFFFFF' },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' },
  back: { marginBottom: spacing['2xl'] },
  header: { marginBottom: spacing['3xl'] },
  subtitle: { marginTop: spacing.xs },
  errorBanner: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  form: {},
  button: { width: '100%', marginTop: spacing.sm },
  forgotLink: { alignSelf: 'center', marginTop: spacing.lg },
  switchLink: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing['2xl'] },
});
