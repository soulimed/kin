import React from 'react';
import { View, ScrollView, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { KinText, KinButton, colors, spacing } from '@kin/design-system';
import { useTheme } from '../../lib/theme-context';
import { t, setLocale, getLocale } from '../../lib/i18n';
import { useAuth } from '../../lib/auth-context';
import type { Locale } from '@kin/shared';

export default function SettingsScreen() {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [, forceUpdate] = React.useState(0);
  const locale = getLocale();

  const handleLocaleChange = (newLocale: Locale) => {
    setLocale(newLocale);
    forceUpdate((n) => n + 1);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <KinText variant="displaySmall" color={colors.neutral[900]}>
            {t('settings')}
          </KinText>
        </View>

        {user && (
          <View style={styles.section}>
            <View style={styles.row}>
              <View>
                <KinText variant="labelMedium" color={colors.neutral[800]}>{user.display_name}</KinText>
                <KinText variant="caption" color={colors.neutral[400]}>@{user.username}</KinText>
              </View>
              <KinText variant="caption" color={colors.neutral[300]}>{user.email}</KinText>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.row}>
            <KinText variant="bodyMedium" color={colors.neutral[800]}>
              {t('dark_mode')}
            </KinText>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ true: colors.primary[500], false: colors.neutral[200] }}
            />
          </View>
        </View>

        <View style={styles.section}>
          <KinText variant="labelMedium" color={colors.neutral[500]} style={styles.sectionTitle}>
            {t('language')}
          </KinText>
          {(['ar', 'fr', 'en'] as Locale[]).map((loc) => (
            <TouchableOpacity
              key={loc}
              style={[styles.row, locale === loc && styles.activeRow]}
              onPress={() => handleLocaleChange(loc)}
            >
              <KinText variant="bodyMedium" color={colors.neutral[800]}>
                {loc === 'ar' ? '\u0627\u0644\u0639\u0631\u0628\u064a\u0629' : loc === 'fr' ? 'Fran\u00e7ais' : 'English'}
              </KinText>
              {locale === loc && (
                <KinText variant="bodyMedium" color={colors.primary[500]}>{'\u2713'}</KinText>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => router.push('/privacy-settings')}
          >
            <KinText variant="bodyMedium" color={colors.neutral[800]}>
              {t('privacy')}
            </KinText>
            <KinText variant="bodyMedium" color={colors.neutral[400]}>{'>'}</KinText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.row}
            onPress={() => router.push('/blocked-users')}
          >
            <KinText variant="bodyMedium" color={colors.neutral[800]}>
              {t('blocked_users')}
            </KinText>
            <KinText variant="bodyMedium" color={colors.neutral[400]}>{'>'}</KinText>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <KinText variant="bodyMedium" color={colors.neutral[800]}>
              {t('about')}
            </KinText>
            <KinText variant="caption" color={colors.neutral[400]}>
              v0.1.0 (Phase 1B.1)
            </KinText>
          </View>
        </View>

        {user && (
          <View style={styles.logoutSection}>
            <KinButton
              title={t('logout')}
              variant="outline"
              size="md"
              onPress={logout}
              style={styles.logoutBtn}
            />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { paddingBottom: spacing['5xl'] },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  section: {
    marginTop: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  sectionTitle: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[50],
  },
  activeRow: { backgroundColor: colors.primary[50] },
  logoutSection: {
    marginTop: spacing['3xl'],
    paddingHorizontal: spacing.lg,
  },
  logoutBtn: { width: '100%' },
});
