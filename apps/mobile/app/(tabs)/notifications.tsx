import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, colors } from '@kin/design-system';

const NOTIFICATIONS = [
  {
    id: 'n1',
    emoji: '♥',
    text: 'Maya Rahmani liked your Golden Hour post.',
    sub: '12m ago',
    unread: true,
  },
  {
    id: 'n2',
    emoji: '🛡️',
    text: 'Escrow #4091 — Buyer confirmed delivery for "Vintage Denim Jacket". $58 released to your payout.',
    sub: '45m ago',
    unread: true,
  },
  {
    id: 'n3',
    emoji: '👥',
    text: 'Omar Khalil started following you.',
    sub: '1h ago',
    unread: true,
  },
  {
    id: 'n4',
    emoji: '✓',
    text: 'Face-Match Verified! Your latest post was published with the Real badge.',
    sub: '1h ago',
    unread: false,
  },
  {
    id: 'n5',
    emoji: '📺',
    text: 'Lina Benali went live: "Community Q&A: Building Closer Cities"',
    sub: '2h ago',
    unread: false,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <KinText variant="bodyLarge">←</KinText>
        </TouchableOpacity>
        <KinText variant="headingSmall" color={colors.kin.navy}>Notifications</KinText>
        <TouchableOpacity>
          <KinText variant="caption" color={colors.kin.purple} style={{ fontWeight: '700' }}>
            Mark all read
          </KinText>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {NOTIFICATIONS.map(n => (
          <View key={n.id} style={[styles.notifRow, n.unread && styles.notifUnread]}>
            <View style={styles.emojiCircle}>
              <KinText variant="bodyMedium">{n.emoji}</KinText>
            </View>
            <View style={styles.notifContent}>
              <KinText variant="bodySmall" color={colors.kin.navy} style={styles.notifText}>
                {n.text}
              </KinText>
              <KinText variant="caption" color={colors.neutral[400]} style={{ marginTop: 2 }}>
                {n.sub}
              </KinText>
            </View>
          </View>
        ))}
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
  list: { flex: 1 },
  listContent: { paddingBottom: 100 },
  notifRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[100],
  },
  notifUnread: {
    backgroundColor: 'rgba(123,44,191,0.04)',
  },
  emojiCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.neutral[50],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.neutral[100],
  },
  notifContent: { flex: 1 },
  notifText: { lineHeight: 16 },
});
