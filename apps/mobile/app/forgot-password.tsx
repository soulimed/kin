import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, KinInput, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import { useAuth } from '../lib/auth-context';

export default function ForgotPasswordScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;
  const { requestPasswordReset } = useAuth();

  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit() {
    if (!email.trim()) {
      setError(t('field_required'));
      return;
    }
    setLoading(true);
    setError('');
    try {
      await requestPasswordReset(email.trim());
      setSent(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <View style={[styles.container, isWide && styles.containerWide]}>
        <KinText variant="displayMedium" color={colors.neutral[900]} align="center">
          {t('check_email')}
        </KinText>
        <KinText variant="bodyMedium" color={colors.neutral[500]} align="center" style={styles.desc}>
          {t('reset_email_sent')}
        </KinText>
        <KinButton
          title={t('back_to_login')}
          variant="primary"
          size="lg"
          onPress={() => router.replace('/login')}
          style={styles.button}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, isWide && styles.containerWide]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.back}>
        <KinText variant="bodyLarge" color={colors.primary[500]}>{'\u2190'}</KinText>
      </TouchableOpacity>

      <View style={styles.header}>
        <KinText variant="displayMedium" color={colors.neutral[900]}>{t('forgot_password')}</KinText>
        <KinText variant="bodyMedium" color={colors.neutral[500]} style={styles.subtitle}>
          {t('forgot_password_desc')}
        </KinText>
      </View>

      {error ? (
        <View style={styles.errorBanner}>
          <KinText variant="bodySmall" color={colors.semantic.error}>{error}</KinText>
        </View>
      ) : null}

      <KinInput
        label={t('email')}
        placeholder="name@example.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <KinButton
        title={t('send_reset_link')}
        variant="primary"
        size="lg"
        onPress={handleSubmit}
        loading={loading}
        disabled={loading}
        style={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing['3xl'], backgroundColor: '#FFFFFF', justifyContent: 'center' },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' },
  back: { marginBottom: spacing['2xl'] },
  header: { marginBottom: spacing['3xl'] },
  subtitle: { marginTop: spacing.xs },
  desc: { marginTop: spacing.md, marginBottom: spacing['3xl'] },
  errorBanner: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  button: { width: '100%', marginTop: spacing.md },
});
