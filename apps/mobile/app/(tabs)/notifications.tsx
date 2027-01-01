import React, { useCallback, useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { KinText, colors } from '@kin/design-system';
import { useLocale } from '../../lib/locale-context';
import { getBackChevron } from '../../lib/locale-layout';

/**
 * Notifications: no hardcoded entries or unread counts.
 * Until a notifications API exists, this screen is honestly empty.
 * Unread badge on home is driven by messaging unread only.
 */
export default function NotificationsScreen() {
  const router = useRouter();
  const { locale } = useLocale();
  const [refreshing, setRefreshing] = useState(false);
  const [items] = useState<never[]>([]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    // No notifications API yet — keep empty.
    await new Promise((r) => setTimeout(r, 200));
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh]),
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <KinText variant="bodyLarge">{getBackChevron(locale)}</KinText>
        </TouchableOpacity>
        <KinText variant="headingSmall" color={colors.kin.navy}>Notifications</KinText>
        <View style={{ width: 64 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} tintColor={colors.kin.teal} />
        }
      >
        {items.length === 0 && (
          <View style={styles.empty}>
            <KinText variant="headingSmall" color={colors.kin.navy} style={{ marginBottom: 8 }}>
              No notifications
            </KinText>
            <KinText variant="bodyMedium" color={colors.neutral[500]} style={{ textAlign: 'center', lineHeight: 20 }}>
              Notifications will appear here when a notifications API is available.
              Nothing is fabricated.
            </KinText>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[200],
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: { paddingBottom: 100, flexGrow: 1 },
  empty: {
    paddingHorizontal: 32,
    paddingTop: 80,
    alignItems: 'center',
  },
});
