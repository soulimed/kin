import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions, Switch } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, KinInput, colors, spacing } from '@kin/design-system';
import { useAuth } from '../lib/auth-context';
import { useLocale } from '../lib/locale-context';
import { getBackChevron } from '../lib/locale-layout';
import { BrandLockup } from '../components/BrandLockup';
import { usePhoneColumn } from '../lib/screen-layout';

export default function RegisterScreen() {
  const { width } = useWindowDimensions();
  const isWide = usePhoneColumn(width);
  const { register, loading, error, clearError } = useAuth();
  const { t, locale } = useLocale();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [isAdultAttested, setIsAdultAttested] = useState(false);
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!displayName.trim()) errs.displayName = t('field_required');
    if (!username.trim()) errs.username = t('field_required');
    else if (username.length < 3) errs.username = t('username_too_short');
    else if (!/^[a-zA-Z0-9_]+$/.test(username)) errs.username = t('username_invalid_chars');
    if (!email.trim()) errs.email = t('field_required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = t('email_invalid');
    if (!password) errs.password = t('field_required');
    else if (password.length < 8) errs.password = t('password_too_short');
    else if (!/[A-Z]/.test(password)) errs.password = t('password_needs_uppercase');
    else if (!/[a-z]/.test(password)) errs.password = t('password_needs_lowercase');
    else if (!/\d/.test(password)) errs.password = t('password_needs_digit');
    if (!isAdultAttested) errs.adult = t('adult_attestation_required');
    setLocalErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleRegister() {
    clearError();
    if (!validate()) return;
    try {
      await register({
        email: email.trim(),
        password,
        display_name: displayName.trim(),
        username: username.trim().toLowerCase(),
        is_adult_attested: isAdultAttested,
      });
      router.replace('/verify-email-pending');
    } catch {
      // error is set in context
    }
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={[styles.container, isWide && styles.containerWide]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.back}>
        <KinText variant="bodyLarge" color={colors.primary[500]}>{getBackChevron(locale)}</KinText>
      </TouchableOpacity>

      <View style={styles.header}>
        <BrandLockup title={t('register')} />
        <KinText variant="bodyMedium" color={colors.neutral[500]} style={styles.subtitle}>
          {t('adults_only')}
        </KinText>
      </View>

      {error && (
        <View style={styles.errorBanner}>
          <KinText variant="bodySmall" color={colors.semantic.error}>{error}</KinText>
        </View>
      )}

      <View style={styles.form}>
        <KinInput
          label={t('full_name')}
          placeholder="Amine Ben Salah"
          autoCapitalize="words"
          value={displayName}
          onChangeText={setDisplayName}
          error={localErrors.displayName}
        />
        <KinInput
          label={t('username')}
          placeholder="amine_bs"
          autoCapitalize="none"
          value={username}
          onChangeText={setUsername}
          error={localErrors.username}
        />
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
          hint={t('password_hint')}
        />

        <View style={styles.attestation}>
          <Switch
            value={isAdultAttested}
            onValueChange={setIsAdultAttested}
            trackColor={{ true: colors.primary[500], false: colors.neutral[200] }}
          />
          <View style={styles.attestationText}>
            <KinText variant="bodySmall" color={colors.neutral[700]}>
              {t('adult_attestation')}
            </KinText>
            <KinText variant="caption" color={colors.neutral[400]}>
              {t('adult_attestation_note')}
            </KinText>
          </View>
        </View>
        {localErrors.adult && (
          <KinText variant="caption" color={colors.semantic.error} style={styles.attestError}>
            {localErrors.adult}
          </KinText>
        )}

        <KinButton
          title={t('register')}
          variant="primary"
          size="lg"
          style={styles.button}
          onPress={handleRegister}
          loading={loading}
          disabled={loading}
        />
      </View>

      <TouchableOpacity onPress={() => router.push('/login')} style={styles.switchLink}>
        <KinText variant="bodySmall" color={colors.neutral[400]} align="center">
          {t('have_account')}{' '}
        </KinText>
        <KinText variant="labelMedium" color={colors.primary[500]}>{t('login')}</KinText>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { padding: spacing['3xl'], paddingBottom: spacing['5xl'] },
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
  attestation: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  attestationText: { flex: 1, gap: 2 },
  attestError: { marginBottom: spacing.sm },
  button: { width: '100%', marginTop: spacing.md },
  switchLink: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing['2xl'] },
});
