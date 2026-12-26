import React from 'react';
import { View, ScrollView, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KinText, KinAvatar, KinBadge, KinButton, colors, spacing } from '@kin/design-system';
import { MOCK_CURRENT_USER } from '../../lib/mock-data';
import { t } from '../../lib/i18n';

export default function ProfileScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;
  const user = MOCK_CURRENT_USER;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.container, isWide && styles.containerWide]}>
        <View style={styles.profileHeader}>
          <KinAvatar name={user.displayName} size="xl" />
          <View style={styles.nameRow}>
            <KinText variant="displaySmall" color={colors.neutral[900]}>
              {user.displayName}
            </KinText>
            {user.isVerified && <KinBadge label="Verified" variant="primary" />}
          </View>
          <KinText variant="bodyMedium" color={colors.neutral[500]}>
            @{user.username}
          </KinText>
          {user.bio && (
            <KinText variant="bodyMedium" color={colors.neutral[600]} style={styles.bio}>
              {user.bio}
            </KinText>
          )}
        </View>

        <View style={styles.stats}>
          <StatItem value={user.followerCount} label={t('followers')} />
          <StatItem value={user.followingCount} label={t('following')} />
          <StatItem value={3} label={t('posts')} />
        </View>

        <KinButton title="Edit Profile" variant="outline" style={styles.editBtn} />
      </ScrollView>
    </SafeAreaView>
  );
}

function StatItem({ value, label }: { value: number; label: string }) {
  return (
    <View style={styles.stat}>
      <KinText variant="headingLarge" color={colors.neutral[900]} align="center">
        {value}
      </KinText>
      <KinText variant="caption" color={colors.neutral[500]} align="center">
        {label}
      </KinText>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { padding: spacing['2xl'] },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' },
  profileHeader: { alignItems: 'center', marginBottom: spacing['2xl'] },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.lg },
  bio: { marginTop: spacing.sm, textAlign: 'center' },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.xl,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.neutral[100],
    marginBottom: spacing['2xl'],
  },
  stat: { alignItems: 'center' },
  editBtn: { alignSelf: 'center', minWidth: 200 },
});
