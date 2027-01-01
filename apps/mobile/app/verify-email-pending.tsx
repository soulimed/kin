import React, { useState } from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import { useAuth } from '../lib/auth-context';
import { usePhoneColumn } from '../lib/screen-layout';

export default function VerifyEmailPendingScreen() {
  const { width } = useWindowDimensions();
  const isWide = usePhoneColumn(width);
  const { user, resendVerification } = useAuth();
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMessage, setResendMessage] = useState('');

  async function handleResend() {
    setResendLoading(true);
    setResendMessage('');
    try {
      await resendVerification();
      setResendMessage(t('verification_resent'));
    } catch {
      setResendMessage(t('verification_resend_error'));
    } finally {
      setResendLoading(false);
    }
  }

  return (
    <View style={[styles.container, isWide && styles.containerWide]}>
      <View style={styles.iconWrapper}>
        <KinText variant="displayLarge" align="center">{'\u2709\uFE0F'}</KinText>
      </View>

      <KinText variant="displayMedium" color={colors.neutral[900]} align="center">
        {t('check_email')}
      </KinText>

      <KinText variant="bodyMedium" color={colors.neutral[500]} align="center" style={styles.desc}>
        {t('verification_sent_to')} {user?.email || t('your_email')}
      </KinText>

      <KinText variant="bodySmall" color={colors.neutral[400]} align="center" style={styles.note}>
        {t('verification_note')}
      </KinText>

      {resendMessage ? (
        <KinText variant="bodySmall" color={colors.primary[500]} align="center" style={styles.resendMsg}>
          {resendMessage}
        </KinText>
      ) : null}

      <View style={styles.actions}>
        <KinButton
          title={t('resend_email')}
          variant="outline"
          size="md"
          onPress={handleResend}
          loading={resendLoading}
          disabled={resendLoading}
          style={styles.button}
        />
        <KinButton
          title={t('continue_to_login')}
          variant="primary"
          size="lg"
          onPress={() => router.replace('/login')}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: spacing['3xl'], backgroundColor: '#FFFFFF' },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' },
  iconWrapper: { marginBottom: spacing.xl },
  desc: { marginTop: spacing.md },
  note: { marginTop: spacing.lg },
  resendMsg: { marginTop: spacing.md },
  actions: { marginTop: spacing['3xl'], gap: spacing.md },
  button: { width: '100%' },
});
