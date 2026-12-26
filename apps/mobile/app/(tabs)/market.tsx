import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KinText, colors, spacing } from '@kin/design-system';

export default function MarketScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <KinText variant="headingMedium" color={colors.kin.navy}>
          Kin Marketplace
        </KinText>
        <View style={styles.badge}>
          <KinText variant="caption" color="#16A34A">
            🛡️ Buyer Safe
          </KinText>
        </View>
      </View>
      <View style={styles.container}>
        <View style={styles.escrowCard}>
          <KinText variant="bodyMedium" color={colors.kin.navy}>
            🛡️
          </KinText>
          <KinText variant="bodySmall" color={colors.neutral[600]} style={styles.escrowText}>
            <KinText variant="labelLarge" color={colors.kin.navy}>
              Kin holds the money.
            </KinText>
            {' '}Sellers only get paid after you confirm delivery. Zero scams.
          </KinText>
        </View>

        <View style={styles.placeholder}>
          <KinText variant="displaySmall" style={styles.emoji}>🛍️</KinText>
          <KinText variant="headingSmall" color={colors.kin.navy}>
            Marketplace Coming Soon
          </KinText>
          <KinText variant="bodySmall" color={colors.neutral[500]} style={styles.desc}>
            Browse verified local items with Kin Escrow protection.
            Every trade is protected — payment provider integration required.
          </KinText>
        </View>

        <View style={styles.honestNote}>
          <KinText variant="caption" color={colors.neutral[500]}>
            ⚠️ Marketplace requires a licensed payment provider for escrow transactions.
            No funds are held or processed without proper integration.
          </KinText>
        </View>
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
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    backgroundColor: '#F0FFF4',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  container: {
    flex: 1,
    padding: spacing.lg,
  },
  escrowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    backgroundColor: '#EFF6FF',
    marginBottom: 24,
  },
  escrowText: { flex: 1, lineHeight: 18 },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: { fontSize: 48, marginBottom: 16 },
  desc: { textAlign: 'center', marginTop: 8, maxWidth: 280, lineHeight: 18 },
  honestNote: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
});
