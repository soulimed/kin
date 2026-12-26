import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  KinText,
  KinAvatar,
  KinButton,
  KinInput,
  colors,
  spacing,
} from '@kin/design-system';
import { t } from '../../lib/i18n';
import { useAuth } from '../../lib/auth-context';
import { useProfile } from '../../lib/profile-context';
import { useRelationships } from '../../lib/relationships-context';

export default function ProfileScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;
  const { user, tokens } = useAuth();
  const { profile, loading, error, fetchProfile, updateProfile, clearError } =
    useProfile();
  const { getPrivacySettings, getUserProfile } = useRelationships();

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});
  const [successMsg, setSuccessMsg] = useState('');
  const [isPrivate, setIsPrivate] = useState(true);
  const [followerCount, setFollowerCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  useEffect(() => {
    if (tokens?.access_token) {
      fetchProfile();
    }
  }, [tokens?.access_token, fetchProfile]);

  const loadSocialData = useCallback(async () => {
    if (!user?.id || !tokens?.access_token) return;
    try {
      const [privacy, pub] = await Promise.all([
        getPrivacySettings(),
        getUserProfile(user.id),
      ]);
      setIsPrivate(privacy.is_private);
      setFollowerCount(pub.follower_count);
      setFollowingCount(pub.following_count);
    } catch {
      // non-critical
    }
  }, [user?.id, tokens?.access_token, getPrivacySettings, getUserProfile]);

  useEffect(() => {
    loadSocialData();
  }, [loadSocialData]);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.display_name);
      setBio(profile.bio ?? '');
    }
  }, [profile]);

  function startEditing() {
    clearError();
    setSuccessMsg('');
    setLocalErrors({});
    setEditing(true);
  }

  function cancelEditing() {
    if (profile) {
      setDisplayName(profile.display_name);
      setBio(profile.bio ?? '');
    }
    setLocalErrors({});
    setEditing(false);
  }

  function validate(): boolean {
    const errs: Record<string, string> = {};
    const trimmed = displayName.trim();
    if (!trimmed) errs.displayName = t('field_required');
    else if (trimmed.length > 100)
      errs.displayName = t('display_name') + ' max 100';
    if (bio.length > 300) errs.bio = t('bio_hint');
    setLocalErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSave() {
    if (!validate()) return;
    try {
      await updateProfile({
        display_name: displayName.trim(),
        bio: bio.trim() || undefined,
      });
      setEditing(false);
      setSuccessMsg(t('profile_updated'));
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch {
      // error is set in context
    }
  }

  if (loading && !profile) {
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
      <ScrollView
        contentContainerStyle={[
          styles.container,
          isWide && styles.containerWide,
        ]}
      >
        {error && (
          <View style={styles.errorBanner}>
            <KinText variant="bodySmall" color={colors.semantic.error}>
              {error}
            </KinText>
          </View>
        )}

        {successMsg !== '' && (
          <View style={styles.successBanner}>
            <KinText variant="bodySmall" color={colors.semantic.success}>
              {successMsg}
            </KinText>
          </View>
        )}

        {!profile?.is_complete && !editing && (
          <View style={styles.incompleteBanner}>
            <KinText variant="bodySmall" color={colors.neutral[700]}>
              {t('profile_incomplete')}
            </KinText>
          </View>
        )}

        {!editing ? (
          <>
            <View style={styles.profileHeader}>
              <KinAvatar
                name={profile?.display_name ?? '?'}
                size="xl"
              />
              <KinText
                variant="displaySmall"
                color={colors.neutral[900]}
                style={styles.nameText}
              >
                {profile?.display_name ?? ''}
              </KinText>
              <View style={styles.usernameRow}>
                <KinText variant="bodyMedium" color={colors.neutral[500]}>
                  @{profile?.username ?? ''}
                </KinText>
                {isPrivate && (
                  <View style={styles.privateBadge}>
                    <KinText variant="caption" color={colors.neutral[600]}>
                      {t('private_account')}
                    </KinText>
                  </View>
                )}
              </View>
              {profile?.bio ? (
                <KinText
                  variant="bodyMedium"
                  color={colors.neutral[600]}
                  style={styles.bio}
                >
                  {profile.bio}
                </KinText>
              ) : null}
            </View>

            <View style={styles.statsRow}>
              <TouchableOpacity
                style={styles.stat}
                onPress={() =>
                  user &&
                  router.push({
                    pathname: '/followers',
                    params: { userId: user.id },
                  })
                }
              >
                <KinText variant="headingLarge" color={colors.neutral[900]}>
                  {String(followerCount)}
                </KinText>
                <KinText variant="caption" color={colors.neutral[500]}>
                  {t('followers')}
                </KinText>
              </TouchableOpacity>
              <View style={styles.statDivider} />
              <TouchableOpacity
                style={styles.stat}
                onPress={() =>
                  user &&
                  router.push({
                    pathname: '/following-list',
                    params: { userId: user.id },
                  })
                }
              >
                <KinText variant="headingLarge" color={colors.neutral[900]}>
                  {String(followingCount)}
                </KinText>
                <KinText variant="caption" color={colors.neutral[500]}>
                  {t('following')}
                </KinText>
              </TouchableOpacity>
            </View>

            <View style={styles.buttonRow}>
              <KinButton
                title={t('edit_profile')}
                variant="outline"
                style={styles.rowBtn}
                onPress={startEditing}
              />
              <KinButton
                title={t('privacy')}
                variant="outline"
                style={styles.rowBtn}
                onPress={() => router.push('/privacy-settings')}
              />
            </View>

            <View style={styles.linksSection}>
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
          </>
        ) : (
          <View style={styles.form}>
            <KinText
              variant="headingLarge"
              color={colors.neutral[900]}
              style={styles.formTitle}
            >
              {t('edit_profile')}
            </KinText>

            <KinInput
              label={t('display_name')}
              value={displayName}
              onChangeText={setDisplayName}
              error={localErrors.displayName}
              autoCapitalize="words"
            />

            <KinInput
              label={t('bio')}
              value={bio}
              onChangeText={setBio}
              error={localErrors.bio}
              hint={`${bio.length}/300`}
              multiline
              numberOfLines={3}
            />

            <View style={styles.editButtons}>
              <KinButton
                title={t('cancel')}
                variant="outline"
                onPress={cancelEditing}
                style={styles.rowBtn}
              />
              <KinButton
                title={t('save')}
                variant="primary"
                onPress={handleSave}
                loading={loading}
                disabled={loading}
                style={styles.rowBtn}
              />
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: { padding: spacing['2xl'] },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' as const },
  errorBanner: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  successBanner: {
    backgroundColor: '#F0FDF4',
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  incompleteBanner: {
    backgroundColor: '#FFFBEB',
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  profileHeader: { alignItems: 'center', marginBottom: spacing.xl },
  nameText: { marginTop: spacing.lg },
  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  privateBadge: {
    backgroundColor: colors.neutral[100],
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  bio: { marginTop: spacing.sm, textAlign: 'center' },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.neutral[100],
  },
  stat: { alignItems: 'center', flex: 1 },
  statDivider: { width: 1, height: 32, backgroundColor: colors.neutral[200] },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  rowBtn: { flex: 1 },
  linksSection: {
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[50],
  },
  form: { marginTop: spacing.lg },
  formTitle: { marginBottom: spacing.xl },
  editButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
});
