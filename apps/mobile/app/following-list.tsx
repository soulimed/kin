import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { KinText, KinAvatar, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import {
  useRelationships,
  type FollowEntry,
} from '../lib/relationships-context';

export default function FollowingListScreen() {
  const { userId } = useLocalSearchParams<{ userId: string }>();
  const { getFollowing } = useRelationships();
  const [following, setFollowing] = useState<FollowEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const data = await getFollowing(userId);
      setFollowing(data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [userId, getFollowing]);

  useEffect(() => {
    load();
  }, [load]);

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
          {t('following')}
        </KinText>
        <View style={styles.placeholder} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary[500]} />
        </View>
      ) : following.length === 0 ? (
        <View style={styles.center}>
          <KinText variant="bodyMedium" color={colors.neutral[400]}>
            {t('not_following_anyone')}
          </KinText>
        </View>
      ) : (
        <FlatList
          data={following}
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
});
