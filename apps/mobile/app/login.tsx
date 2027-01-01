import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, KinInput, colors, spacing } from '@kin/design-system';
import { useLocale } from '../lib/locale-context';
import { getBackChevron } from '../lib/locale-layout';
import { useAuth } from '../lib/auth-context';
import { BrandLockup } from '../components/BrandLockup';
import { usePhoneColumn } from '../lib/screen-layout';

export default function LoginScreen() {
  const { width } = useWindowDimensions();
  const isWide = usePhoneColumn(width);
  const { login, loading, error, clearError } = useAuth();
  const { t, locale } = useLocale();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setLocalErrors((prev) => {
      if (Object.keys(prev).length === 0) return prev;
      const next: Record<string, string> = {};
      if (prev.email) next.email = t('field_required');
      if (prev.password) next.password = t('field_required');
      return next;
    });
  }, [locale, t]);

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!email.trim()) errs.email = t('field_required');
    if (!password) errs.password = t('field_required');
    setLocalErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleLogin() {
    // clearError();
    // if (!validate()) return;
    // try {
    //   await login(email.trim(), password);
      router.replace('/(tabs)/home' as any);
    // } catch {
    //   // error is set in context
    // }
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.container, isWide && styles.containerWide]}
      bounces={false}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.back}
        accessibilityRole="button"
        accessibilityLabel={t('back')}
      >
        <KinText variant="bodyLarge" color={colors.primary[500]}>{getBackChevron(locale)}</KinText>
      </TouchableOpacity>

      <View style={styles.header}>
        <BrandLockup title={t('login')} />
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, width: '100%', backgroundColor: '#FFFFFF' },
  container: { flexGrow: 1, padding: spacing['3xl'], backgroundColor: '#FFFFFF' },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' },
  back: {
    minWidth: 44,
    minHeight: 44,
    alignItems: 'flex-start',
    justifyContent: 'center',
    marginBottom: spacing['2xl'],
  },
  header: { marginBottom: spacing['3xl'] },
  errorBanner: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  form: {},
  button: { width: '100%', marginTop: spacing.sm },
  forgotLink: { alignSelf: 'center', marginTop: spacing.lg, minHeight: 44, justifyContent: 'center' },
  switchLink: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: spacing['2xl'], minHeight: 44 },
});
