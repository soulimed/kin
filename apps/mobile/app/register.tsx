import React from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, KinInput, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';

export default function RegisterScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={[styles.container, isWide && styles.containerWide]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.back}>
        <KinText variant="bodyLarge" color={colors.primary[500]}>
          \u2190
        </KinText>
      </TouchableOpacity>

      <View style={styles.header}>
        <KinText variant="displayMedium" color={colors.neutral[900]}>
          {t('register')}
        </KinText>
        <KinText variant="bodyMedium" color={colors.neutral[500]} style={styles.subtitle}>
          KIN \u2014 18+
        </KinText>
      </View>

      <View style={styles.form}>
        <KinInput label={t('full_name')} placeholder="Amine Ben Salah" autoCapitalize="words" />
        <KinInput label={t('username')} placeholder="amine_bs" autoCapitalize="none" />
        <KinInput label={t('email')} placeholder="name@example.com" keyboardType="email-address" autoCapitalize="none" />
        <KinInput label={t('password')} placeholder="\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" secureTextEntry />
        <KinButton title={t('register')} variant="primary" size="lg" style={styles.button} />
      </View>

      <TouchableOpacity onPress={() => router.push('/login')} style={styles.switchLink}>
        <KinText variant="bodySmall" color={colors.neutral[400]} align="center">
          Already have an account?{' '}
        </KinText>
        <KinText variant="labelMedium" color={colors.primary[500]}>
          {t('login')}
        </KinText>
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
  form: {},
  button: { width: '100%', marginTop: spacing.sm },
  switchLink: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing['2xl'] },
});
