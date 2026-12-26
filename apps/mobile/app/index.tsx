import React from 'react';
import { View, Image, StyleSheet, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import { KIN_LOGO_URI } from '../assets/logo-data';

export default function WelcomeScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;

  return (
    <View style={[styles.container, isWide && styles.containerWide]}>
      <View style={[styles.hero, isWide && styles.heroWide]}>
        <Image source={{ uri: KIN_LOGO_URI }} style={styles.brandLogo} accessibilityLabel="KIN logo" />
        <KinText variant="displayMedium" color={colors.neutral[900]} align="center" style={styles.title}>
          {t('welcome_title')}
        </KinText>
        <KinText variant="bodyLarge" color={colors.neutral[500]} align="center">
          {t('welcome_subtitle')}
        </KinText>
      </View>

      <View style={[styles.actions, isWide && styles.actionsWide]}>
        <KinButton title={t('get_started')} onPress={() => router.push('/register')} variant="primary" size="lg" style={styles.button} />
        <KinButton title={t('login')} onPress={() => router.push('/login')} variant="outline" size="lg" style={styles.button} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: spacing['3xl'], backgroundColor: '#FFFFFF' },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' },
  hero: { alignItems: 'center', marginBottom: spacing['5xl'] },
  heroWide: { marginBottom: spacing['6xl'] },
  brandLogo: {
    width: 180, height: 180, resizeMode: 'contain', marginBottom: spacing['2xl'],
  },
  title: { marginBottom: spacing.md },
  actions: { gap: spacing.md },
  actionsWide: { maxWidth: 320, alignSelf: 'center', width: '100%' },
  button: { width: '100%' },
});
