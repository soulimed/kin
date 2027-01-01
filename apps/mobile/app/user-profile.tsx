import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { KinText, KinAvatar, KinButton, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import { useAuth } from '../lib/auth-context';
import {
  useRelationships,
  type PublicProfile,
} from '../lib/relationships-context';
import { usePhoneColumn } from '../lib/screen-layout';

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const isWide = usePhoneColumn(width);
  const { user: currentUser } = useAuth();
  const {
    getUserProfile,
    followUser,
    unfollowUser,
    blockUser,
    unblockUser,
  } = useRelationships();

  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isOwnProfile = currentUser?.id === id;

  const loadProfile = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getUserProfile(id);
      setProfile(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : t('error_loading'));
    } finally {
      setLoading(false);
    }
  }, [id, getUserProfile]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  async function handleFollow() {
    if (!id || actionLoading) return;
    setActionLoading(true);
    try {
      await followUser(id);
      await loadProfile();
    } catch (e: unknown) {
      Alert.alert(t('error'), e instanceof Error ? e.message : t('error_generic'));
    } finally {
      setActionLoading(false);
    }
  }

  async function handleUnfollow() {
    if (!id || actionLoading) return;
    setActionLoading(true);
    try {
      await unfollowUser(id);
      await loadProfile();
    } catch (e: unknown) {
      Alert.alert(t('error'), e instanceof Error ? e.message : t('error_generic'));
    } finally {
      setActionLoading(false);
    }
  }

  function handleBlock() {
    if (!id) return;
    Alert.alert(t('block_user'), t('block_confirm'), [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('block'),
        style: 'destructive',
        onPress: async () => {
          setActionLoading(true);
          try {
            await blockUser(id);
            await loadProfile();
          } catch (e: unknown) {
            Alert.alert(
              t('error'),
              e instanceof Error ? e.message : t('error_generic'),
            );
          } finally {
            setActionLoading(false);
          }
        },
      },
    ]);
  }

  async function handleUnblock() {
    if (!id || actionLoading) return;
    setActionLoading(true);
    try {
      await unblockUser(id);
      await loadProfile();
    } catch (e: unknown) {
      Alert.alert(t('error'), e instanceof Error ? e.message : t('error_generic'));
    } finally {
      setActionLoading(false);
    }
  }

  function renderFollowButton() {
    if (!profile || isOwnProfile) return null;
    const rel = profile.relationship;

    if (rel.is_blocked) {
      return (
        <KinButton
          title={t('unblock')}
          variant="outline"
          onPress={handleUnblock}
          loading={actionLoading}
          style={styles.actionBtn}
        />
      );
    }

    if (rel.is_following) {
      return (
        <KinButton
          title={t('following')}
          variant="outline"
          onPress={handleUnfollow}
          loading={actionLoading}
          style={styles.actionBtn}
        />
      );
    }

    if (rel.has_pending_request) {
      return (
        <KinButton
          title={t('requested')}
          variant="outline"
          onPress={handleUnfollow}
          loading={actionLoading}
          style={styles.actionBtn}
        />
      );
    }

    return (
      <KinButton
        title={t('follow')}
        variant="primary"
        onPress={handleFollow}
        loading={actionLoading}
        style={styles.actionBtn}
      />
    );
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

  if (error || !profile) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <KinText variant="bodyMedium" color={colors.primary[500]}>
              {t('back')}
            </KinText>
          </TouchableOpacity>
        </View>
        <View style={styles.center}>
          <KinText variant="bodyMedium" color={colors.semantic.error}>
            {error ?? t('user_not_found')}
          </KinText>
        </View>
      </SafeAreaView>
    );
  }

  const isLimited = profile.access_level === 'limited';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <KinText variant="bodyMedium" color={colors.primary[500]}>
            {t('back')}
          </KinText>
        </TouchableOpacity>
        {!isOwnProfile && !profile.relationship.is_blocked && (
          <TouchableOpacity onPress={handleBlock}>
            <KinText variant="bodyMedium" color={colors.semantic.error}>
              {t('block')}
            </KinText>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.container,
          isWide && styles.containerWide,
        ]}
      >
        <View style={styles.profileHeader}>
          <KinAvatar name={profile.display_name} size="xl" />
          <KinText
            variant="displaySmall"
            color={colors.neutral[900]}
            style={styles.nameText}
          >
            {profile.display_name}
          </KinText>
          <View style={styles.usernameRow}>
            <KinText variant="bodyMedium" color={colors.neutral[500]}>
              @{profile.username}
            </KinText>
            {profile.is_private && (
              <View style={styles.privateBadge}>
                <KinText variant="caption" color={colors.neutral[600]}>
                  {t('private_account')}
                </KinText>
              </View>
            )}
          </View>

          {profile.bio && !isLimited ? (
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
              !isLimited &&
              router.push({ pathname: '/followers', params: { userId: id } })
            }
            disabled={isLimited}
          >
            <KinText variant="headingLarge" color={colors.neutral[900]}>
              {isLimited ? '-' : String(profile.follower_count)}
            </KinText>
            <KinText variant="caption" color={colors.neutral[500]}>
              {t('followers')}
            </KinText>
          </TouchableOpacity>
          <View style={styles.statDivider} />
          <TouchableOpacity
            style={styles.stat}
            onPress={() =>
              !isLimited &&
              router.push({ pathname: '/following-list', params: { userId: id } })
            }
            disabled={isLimited}
          >
            <KinText variant="headingLarge" color={colors.neutral[900]}>
              {isLimited ? '-' : String(profile.following_count)}
            </KinText>
            <KinText variant="caption" color={colors.neutral[500]}>
              {t('following')}
            </KinText>
          </TouchableOpacity>
        </View>

        {renderFollowButton()}

        {isLimited && (
          <View style={styles.limitedBanner}>
            <KinText variant="bodyMedium" color={colors.neutral[500]}>
              {t('private_profile_msg')}
            </KinText>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.xl },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  container: { padding: spacing['2xl'] },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' as const },
  profileHeader: { alignItems: 'center', marginBottom: spacing.xl },
  nameText: { marginTop: spacing.lg },
  usernameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.xs },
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
    marginBottom: spacing.xl,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.neutral[100],
  },
  stat: { alignItems: 'center', flex: 1 },
  statDivider: { width: 1, height: 32, backgroundColor: colors.neutral[200] },
  actionBtn: { alignSelf: 'center', minWidth: 200, marginBottom: spacing.lg },
  limitedBanner: {
    backgroundColor: colors.neutral[50],
    borderRadius: 8,
    padding: spacing.lg,
    alignItems: 'center',
  },
});
