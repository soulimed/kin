import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KinText, KinAvatar, colors, spacing } from '@kin/design-system';
import { MOCK_NOTIFICATIONS } from '../../lib/mock-data';
import { EmptyState } from '../../components/EmptyState';
import { t } from '../../lib/i18n';
import type { NotificationItem } from '@kin/shared';

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <KinText variant="displaySmall" color={colors.neutral[900]}>
          {t('notifications')}
        </KinText>
      </View>
      {MOCK_NOTIFICATIONS.length === 0 ? (
        <EmptyState icon="\ud83d\udd14" title={t('no_notifications')} />
      ) : (
        <FlatList
          data={MOCK_NOTIFICATIONS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <NotifRow item={item} />}
          contentContainerStyle={styles.list}
        />
      )}
    </SafeAreaView>
  );
}

function NotifRow({ item }: { item: NotificationItem }) {
  return (
    <View style={[styles.row, !item.read && styles.unread]}>
      <KinAvatar name={item.actorName} size="sm" />
      <View style={styles.rowContent}>
        <KinText variant="labelMedium" color={colors.neutral[800]}>
          {item.actorName}
        </KinText>
        <KinText variant="bodySmall" color={colors.neutral[500]}>
          {item.message}
        </KinText>
      </View>
      {!item.read && <View style={styles.dot} />}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  list: { paddingBottom: spacing['3xl'] },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  unread: { backgroundColor: colors.primary[50] },
  rowContent: { flex: 1 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary[500],
  },
});
