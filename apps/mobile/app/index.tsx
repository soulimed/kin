import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';

export default function WelcomeScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;

  return (
    <View style={[styles.container, isWide && styles.containerWide]}>
      <View style={[styles.hero, isWide && styles.heroWide]}>
        <View style={styles.brandMark}>
          <KinText variant="displayLarge" color={colors.neutral[0]} align="center">
            KIN
          </KinText>
        </View>
        <KinText
          variant="displayMedium"
          color={colors.neutral[900]}
          align="center"
          style={styles.title}
        >
          {t('welcome_title')}
        </KinText>
        <KinText
          variant="bodyLarge"
          color={colors.neutral[500]}
          align="center"
          style={styles.subtitle}
        >
          {t('welcome_subtitle')}
        </KinText>
      </View>

      <View style={[styles.actions, isWide && styles.actionsWide]}>
        <KinButton
          title={t('get_started')}
          onPress={() => router.push('/register')}
          variant="primary"
          size="lg"
          style={styles.button}
        />
        <KinButton
          title={t('login')}
          onPress={() => router.push('/login')}
          variant="outline"
          size="lg"
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing['3xl'],
    backgroundColor: '#FFFFFF',
  },
  containerWide: {
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
  },
  hero: {
    alignItems: 'center',
    marginBottom: spacing['5xl'],
  },
  heroWide: {
    marginBottom: spacing['6xl'],
  },
  brandMark: {
    width: 88,
    height: 88,
    borderRadius: 22,
    backgroundColor: colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing['2xl'],
  },
  title: {
    marginBottom: spacing.md,
  },
  subtitle: {},
  actions: {
    gap: spacing.md,
  },
  actionsWide: {
    maxWidth: 320,
    alignSelf: 'center',
    width: '100%',
  },
  button: {
    width: '100%',
  },
});
