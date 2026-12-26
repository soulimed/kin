import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Switch,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { KinText, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import { useRelationships } from '../lib/relationships-context';

export default function PrivacySettingsScreen() {
  const { getPrivacySettings, updatePrivacySettings } = useRelationships();
  const [isPrivate, setIsPrivate] = useState(true);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getPrivacySettings();
      setIsPrivate(data.is_private);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [getPrivacySettings]);

  useEffect(() => {
    load();
  }, [load]);

  function handleToggle(newValue: boolean) {
    if (!newValue) {
      Alert.alert(t('make_public_title'), t('make_public_warning'), [
        { text: t('cancel'), style: 'cancel' },
        {
          text: t('confirm'),
          onPress: () => doToggle(false),
        },
      ]);
    } else {
      doToggle(true);
    }
  }

  async function doToggle(value: boolean) {
    setUpdating(true);
    try {
      const data = await updatePrivacySettings(value);
      setIsPrivate(data.is_private);
    } catch (e: unknown) {
      Alert.alert(t('error'), e instanceof Error ? e.message : t('error_generic'));
    } finally {
      setUpdating(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary[500]} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <KinText variant="bodyMedium" color={colors.primary[500]}>
            {t('back')}
          </KinText>
        </TouchableOpacity>
        <KinText variant="headingLarge" color={colors.neutral[900]}>
          {t('privacy')}
        </KinText>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.section}>
          <View style={styles.row}>
            <View style={styles.labelArea}>
              <KinText variant="labelMedium" color={colors.neutral[900]}>
                {t('private_account')}
              </KinText>
              <KinText
                variant="caption"
                color={colors.neutral[500]}
                style={styles.hint}
              >
                {t('private_account_desc')}
              </KinText>
            </View>
            <Switch
              value={isPrivate}
              onValueChange={handleToggle}
              disabled={updating}
              trackColor={{
                true: colors.primary[500],
                false: colors.neutral[200],
              }}
            />
          </View>
        </View>

        <View style={styles.infoCard}>
          <KinText variant="labelMedium" color={colors.neutral[800]}>
            {isPrivate ? t('private_info_title') : t('public_info_title')}
          </KinText>
          <KinText
            variant="bodySmall"
            color={colors.neutral[600]}
            style={styles.infoBody}
          >
            {isPrivate ? t('private_info_body') : t('public_info_body')}
          </KinText>
        </View>

        <View style={styles.linkSection}>
          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => router.push('/follow-requests')}
          >
            <KinText variant="bodyMedium" color={colors.neutral[800]}>
              {t('follow_requests')}
            </KinText>
            <KinText variant="bodyMedium" color={colors.neutral[400]}>
              {'>'}
            </KinText>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.linkRow}
            onPress={() => router.push('/blocked-users')}
          >
            <KinText variant="bodyMedium" color={colors.neutral[800]}>
              {t('blocked_users')}
            </KinText>
            <KinText variant="bodyMedium" color={colors.neutral[400]}>
              {'>'}
            </KinText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  placeholder: { width: 40 },
  container: { paddingBottom: spacing['5xl'] },
  section: {
    marginTop: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  labelArea: { flex: 1, marginRight: spacing.md },
  hint: { marginTop: spacing.xs },
  infoCard: {
    margin: spacing.lg,
    backgroundColor: colors.neutral[50],
    borderRadius: 12,
    padding: spacing.lg,
  },
  infoBody: { marginTop: spacing.sm },
  linkSection: {
    marginTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[50],
  },
});
