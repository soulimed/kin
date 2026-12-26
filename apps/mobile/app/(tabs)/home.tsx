import React from 'react';
import { View, FlatList, StyleSheet, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KinText, colors, spacing } from '@kin/design-system';
import { PostCard } from '../../components/PostCard';
import { MOCK_POSTS } from '../../lib/mock-data';
import { t } from '../../lib/i18n';

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={[styles.header, isWide && styles.headerWide]}>
        <KinText variant="displaySmall" color={colors.primary[500]}>
          KIN
        </KinText>
      </View>
      <FlatList
        data={MOCK_POSTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={isWide ? styles.cardWide : undefined}>
            <PostCard post={item} />
          </View>
        )}
        contentContainerStyle={[styles.list, isWide && styles.listWide]}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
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
  headerWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  list: { paddingBottom: spacing['3xl'] },
  listWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  cardWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  separator: { height: 1, backgroundColor: colors.neutral[100] },
});
