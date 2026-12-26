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
import { router } from 'expo-router';
import { KinText, KinAvatar, KinButton, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import {
  useRelationships,
  type BlockedUserEntry,
} from '../lib/relationships-context';

export default function BlockedUsersScreen() {
  const { getBlockedUsers, unblockUser } = useRelationships();
  const [blocked, setBlocked] = useState<BlockedUserEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionIds, setActionIds] = useState<Set<string>>(new Set());

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getBlockedUsers();
      setBlocked(data);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [getBlockedUsers]);

  useEffect(() => {
    load();
  }, [load]);

  function handleUnblock(userId: string, name: string) {
    Alert.alert(t('unblock_user'), `${t('unblock_confirm')} ${name}?`, [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('unblock'),
        onPress: async () => {
          setActionIds((prev) => new Set(prev).add(userId));
          try {
            await unblockUser(userId);
            setBlocked((prev) => prev.filter((b) => b.user.id !== userId));
          } catch {
            // silent
          } finally {
            setActionIds((prev) => {
              const next = new Set(prev);
              next.delete(userId);
              return next;
            });
          }
        },
      },
    ]);
  }

  function renderItem({ item }: { item: BlockedUserEntry }) {
    const isActing = actionIds.has(item.user.id);
    return (
      <View style={styles.row}>
        <KinAvatar name={item.user.display_name} size="md" />
        <View style={styles.info}>
          <KinText variant="labelMedium" color={colors.neutral[900]}>
            {item.user.display_name}
          </KinText>
          <KinText variant="caption" color={colors.neutral[500]}>
            @{item.user.username}
          </KinText>
        </View>
        <KinButton
          title={t('unblock')}
          variant="outline"
          size="sm"
          onPress={() => handleUnblock(item.user.id, item.user.display_name)}
          loading={isActing}
          disabled={isActing}
          style={styles.unblockBtn}
        />
      </View>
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
          {t('blocked_users')}
        </KinText>
        <View style={styles.placeholder} />
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary[500]} />
        </View>
      ) : blocked.length === 0 ? (
        <View style={styles.center}>
          <KinText variant="bodyMedium" color={colors.neutral[400]}>
            {t('no_blocked_users')}
          </KinText>
        </View>
      ) : (
        <FlatList
          data={blocked}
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
  unblockBtn: { minWidth: 80 },
});
