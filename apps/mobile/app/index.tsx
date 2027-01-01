import React from 'react';
import { View, Image, StyleSheet, ScrollView, useWindowDimensions } from 'react-native';
import { router } from 'expo-router';
import { KinText, KinButton, colors, spacing } from '@kin/design-system';
import { useLocale } from '../lib/locale-context';
import { KIN_LOGO_URI } from '../assets/logo-data';
import { BrandLockup } from '../components/BrandLockup';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { usePhoneColumn } from '../lib/screen-layout';

export default function WelcomeScreen() {
  const { width, height } = useWindowDimensions();
  const isWide = usePhoneColumn(width);
  const isCompact = height < 740;
  const { t, locale } = useLocale();

  return (
    <View style={styles.screen}>
      <LanguageSwitcher />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.container,
          isCompact && styles.containerCompact,
          isWide && styles.containerWide,
        ]}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.hero, isCompact && styles.heroCompact, isWide && !isCompact && styles.heroWide]}>
          <Image
            source={{ uri: KIN_LOGO_URI }}
            style={[styles.brandLogo, isCompact && styles.brandLogoCompact]}
            resizeMode="contain"
            accessibilityLabel="KIN logo"
          />
          {locale === 'ar' ? (
            <KinText variant="displayMedium" color={colors.neutral[900]} align="center">
              {t('welcome_title')}
            </KinText>
          ) : (
            <BrandLockup title={t('welcome_title')} align="center" />
          )}
          <KinText variant="bodyLarge" color={colors.neutral[500]} align="center" style={styles.subtitle}>
            {t('welcome_subtitle')}
          </KinText>
        </View>

        <View style={[styles.actions, isWide && styles.actionsWide]}>
          <KinButton title={t('get_started')} onPress={() => router.push('/register')} variant="primary" size="lg" style={styles.button} />
          <KinButton title={t('login')} onPress={() => router.push('/login')} variant="outline" size="lg" style={styles.button} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', backgroundColor: '#FFFFFF' },
  scroll: { flex: 1, width: '100%' },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing['3xl'],
    paddingTop: spacing['7xl'],
    paddingBottom: spacing['3xl'],
    backgroundColor: '#FFFFFF',
  },
  containerCompact: {
    paddingTop: spacing['6xl'],
    paddingBottom: spacing.xl,
  },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' },
  hero: { alignItems: 'center', marginBottom: spacing['5xl'] },
  heroCompact: { marginBottom: spacing.xl },
  heroWide: { marginBottom: spacing['6xl'] },
  brandLogo: {
    width: 180,
    height: 188,
    marginBottom: spacing['2xl'],
  },
  brandLogoCompact: {
    width: 132,
    height: 138,
    marginBottom: spacing.lg,
  },
  subtitle: { marginTop: spacing.md },
  actions: { gap: spacing.md },
  actionsWide: { maxWidth: 320, alignSelf: 'center', width: '100%' },
  button: { width: '100%' },
});
