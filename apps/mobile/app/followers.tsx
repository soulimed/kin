import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { KinText, KinAvatar, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import { useAuth } from '../lib/auth-context';
import {
  useRelationships,
  type FollowEntry,
} from '../lib/relationships-context';

export default function FollowersScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const { user: currentUser } = useAuth();
  const { getFollowers, removeFollower } = useRelationships();
  const [followers, setFollowers] = useState<FollowEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const isOwnProfile = currentUser?.id === userId;

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const data = await getFollowers(userId);
      setFollowers(data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [userId, getFollowers]);

  useEffect(() => {
    load();
  }, [load]);

  function handleRemove(followerId: string, name: string) {
    if (!userId) return;
    Alert.alert(t('remove_follower'), `${t('remove_follower_confirm')} ${name}?`, [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('remove'),
        style: 'destructive',
        onPress: async () => {
          try {
            await removeFollower(userId, followerId);
            setFollowers((prev) => prev.filter((f) => f.user.id !== followerId));
          } catch {
            // silent
          }
        },
      },
    ]);
  }

  function renderItem({ item }: { item: FollowEntry }) {
    return (
      <TouchableOpacity
        style={styles.row}
        onPress={() =>
          router.push({ pathname: '/user-profile', params: { id: item.user.id } })
        }
      >
        <KinAvatar name={item.user.display_name} size="md" />
        <View style={styles.info}>
          <KinText variant="labelMedium" color={colors.neutral[900]}>
            {item.user.display_name}
          </KinText>
          <KinText variant="caption" color={colors.neutral[500]}>
            @{item.user.username}
          </KinText>
        </View>
        {isOwnProfile && (
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => handleRemove(item.user.id, item.user.display_name)}
          >
            <KinText variant="caption" color={colors.semantic.error}>
              {t('remove')}
            </KinText>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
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
          {t('followers')}
        </KinText>
        <View style={styles.placeholder} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary[500]} />
        </View>
      ) : followers.length === 0 ? (
        <View style={styles.center}>
          <KinText variant="bodyMedium" color={colors.neutral[400]}>
            {t('no_followers')}
          </KinText>
        </View>
      ) : (
        <FlatList
          data={followers}
          keyExtractor={(item) => item.user.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
        />
      )}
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
  list: { paddingBottom: spacing['3xl'] },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[50],
  },
  info: { flex: 1, marginLeft: spacing.md },
  removeBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.semantic.error,
    borderRadius: 6,
  },
});
