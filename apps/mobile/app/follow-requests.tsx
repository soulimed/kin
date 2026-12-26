import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { KinText, KinAvatar, KinButton, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import {
  useRelationships,
  type FollowRequestEntry,
} from '../lib/relationships-context';

type Tab = 'incoming' | 'outgoing';

export default function FollowRequestsScreen() {
  const {
    getIncomingRequests,
    getOutgoingRequests,
    acceptFollowRequest,
    denyFollowRequest,
    withdrawFollowRequest,
  } = useRelationships();

  const [tab, setTab] = useState<Tab>('incoming');
  const [incoming, setIncoming] = useState<FollowRequestEntry[]>([]);
  const [outgoing, setOutgoing] = useState<FollowRequestEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionIds, setActionIds] = useState<Set<string>>(new Set());

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [inc, out] = await Promise.all([
        getIncomingRequests(),
        getOutgoingRequests(),
      ]);
      setIncoming(inc);
      setOutgoing(out);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [getIncomingRequests, getOutgoingRequests]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleAccept(id: string) {
    setActionIds((prev) => new Set(prev).add(id));
    try {
      await acceptFollowRequest(id);
      setIncoming((prev) => prev.filter((r) => r.id !== id));
    } catch {
      // silent
    } finally {
      setActionIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  async function handleDeny(id: string) {
    setActionIds((prev) => new Set(prev).add(id));
    try {
      await denyFollowRequest(id);
      setIncoming((prev) => prev.filter((r) => r.id !== id));
    } catch {
      // silent
    } finally {
      setActionIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  async function handleWithdraw(id: string) {
    setActionIds((prev) => new Set(prev).add(id));
    try {
      await withdrawFollowRequest(id);
      setOutgoing((prev) => prev.filter((r) => r.id !== id));
    } catch {
      // silent
    } finally {
      setActionIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  function renderIncomingItem({ item }: { item: FollowRequestEntry }) {
    const user = item.requester;
    if (!user) return null;
    const isActing = actionIds.has(item.id);

    return (
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.userArea}
          onPress={() =>
            router.push({ pathname: '/user-profile', params: { id: user.id } })
          }
        >
          <KinAvatar name={user.display_name} size="md" />
          <View style={styles.info}>
            <KinText variant="labelMedium" color={colors.neutral[900]}>
              {user.display_name}
            </KinText>
            <KinText variant="caption" color={colors.neutral[500]}>
              @{user.username}
            </KinText>
          </View>
        </TouchableOpacity>
        <View style={styles.actions}>
          <KinButton
            title={t('accept')}
            variant="primary"
            size="sm"
            onPress={() => handleAccept(item.id)}
            loading={isActing}
            disabled={isActing}
            style={styles.smallBtn}
          />
          <KinButton
            title={t('deny')}
            variant="outline"
            size="sm"
            onPress={() => handleDeny(item.id)}
            loading={isActing}
            disabled={isActing}
            style={styles.smallBtn}
          />
        </View>
      </View>
    );
  }

  function renderOutgoingItem({ item }: { item: FollowRequestEntry }) {
    const user = item.target;
    if (!user) return null;
    const isActing = actionIds.has(item.id);

    return (
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.userArea}
          onPress={() =>
            router.push({ pathname: '/user-profile', params: { id: user.id } })
          }
        >
          <KinAvatar name={user.display_name} size="md" />
          <View style={styles.info}>
            <KinText variant="labelMedium" color={colors.neutral[900]}>
              {user.display_name}
            </KinText>
            <KinText variant="caption" color={colors.neutral[500]}>
              @{user.username}
            </KinText>
          </View>
        </TouchableOpacity>
        <KinButton
          title={t('withdraw')}
          variant="outline"
          size="sm"
          onPress={() => handleWithdraw(item.id)}
          loading={isActing}
          disabled={isActing}
          style={styles.smallBtn}
        />
      </View>
    );
  }

  const data = tab === 'incoming' ? incoming : outgoing;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()}>
          <KinText variant="bodyMedium" color={colors.primary[500]}>
            {t('back')}
          </KinText>
        </TouchableOpacity>
        <KinText variant="headingLarge" color={colors.neutral[900]}>
          {t('follow_requests')}
        </KinText>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, tab === 'incoming' && styles.activeTab]}
          onPress={() => setTab('incoming')}
        >
          <KinText
            variant="labelMedium"
            color={
              tab === 'incoming' ? colors.primary[500] : colors.neutral[400]
            }
          >
            {t('incoming')} ({incoming.length})
          </KinText>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, tab === 'outgoing' && styles.activeTab]}
          onPress={() => setTab('outgoing')}
        >
          <KinText
            variant="labelMedium"
            color={
              tab === 'outgoing' ? colors.primary[500] : colors.neutral[400]
            }
          >
            {t('outgoing')} ({outgoing.length})
          </KinText>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary[500]} />
        </View>
      ) : data.length === 0 ? (
        <View style={styles.center}>
          <KinText variant="bodyMedium" color={colors.neutral[400]}>
            {t('no_requests')}
          </KinText>
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={tab === 'incoming' ? renderIncomingItem : renderOutgoingItem}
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
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: colors.primary[500],
  },
  list: { paddingBottom: spacing['3xl'] },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[50],
  },
  userArea: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  info: { flex: 1, marginLeft: spacing.md },
  actions: { flexDirection: 'row', gap: spacing.sm },
  smallBtn: { minWidth: 70 },
});
