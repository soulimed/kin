import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, colors } from '@kin/design-system';
import { useAuth } from '../../lib/auth-context';
import { useLocale } from '../../lib/locale-context';
import { getBackChevron, getForwardChevron } from '../../lib/locale-layout';

export default function SettingsScreen() {
  const router = useRouter();
  const { logout } = useAuth();
  const { locale } = useLocale();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <KinText variant="bodyLarge">{getBackChevron(locale)}</KinText>
        </TouchableOpacity>
        <KinText variant="headingSmall" color={colors.kin.navy}>Account & Security</KinText>
        <View style={{ width: 32 }} />
      </View>

      <View style={styles.content}>
        <TouchableOpacity style={styles.row}>
          <KinText variant="labelMedium" color={colors.kin.navy}>🪪 KYC & ID Verification Status</KinText>
          <KinText variant="caption" color="#059669" style={{ fontWeight: '600' }}>Verified ✓</KinText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row} onPress={() => router.push('/privacy-settings')}>
          <KinText variant="labelMedium" color={colors.kin.navy}>🔒 Privacy Settings</KinText>
          <KinText variant="caption" color={colors.neutral[400]}>{getForwardChevron(locale)}</KinText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row}>
          <KinText variant="labelMedium" color={colors.kin.navy}>🛡️ Escrow Payout Settings</KinText>
          <KinText variant="caption" color={colors.neutral[400]}>{getForwardChevron(locale)}</KinText>
        </TouchableOpacity>

        <TouchableOpacity style={styles.row}>
          <KinText variant="labelMedium" color={colors.kin.navy}>🔔 Notification Preferences</KinText>
          <KinText variant="caption" color={colors.neutral[400]}>{getForwardChevron(locale)}</KinText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.signOutRow}
          onPress={() => { logout?.(); router.replace('/'); }}
        >
          <KinText variant="labelMedium" color="#DC2626" style={{ fontWeight: '800' }}>Sign Out</KinText>
        </TouchableOpacity>
      </View>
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
  content: { padding: 14, gap: 8 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.neutral[50],
  },
  signOutRow: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    marginTop: 8,
  },
});
