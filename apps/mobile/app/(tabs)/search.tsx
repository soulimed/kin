import React, { useState } from 'react';
import {
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, colors } from '@kin/design-system';

/**
 * Search is honest: no fabricated people, live streams, or marketplace items.
 * A search API is not available yet.
 */
export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.searchRow}>
          <View style={styles.searchInput}>
            <KinText variant="caption" color={colors.neutral[400]}>🔍</KinText>
            <TextInput
              style={styles.input}
              placeholder="Search people, posts, live, items..."
              placeholderTextColor={colors.neutral[400]}
              value={query}
              onChangeText={setQuery}
              autoFocus
            />
          </View>
          <TouchableOpacity onPress={() => router.back()}>
            <KinText variant="labelLarge" color={colors.kin.purple}>Cancel</KinText>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.results} contentContainerStyle={styles.resultsContent}>
        <View style={styles.empty}>
          <KinText variant="headingSmall" color={colors.kin.navy} style={{ marginBottom: 8 }}>
            Search unavailable
          </KinText>
          <KinText variant="bodyMedium" color={colors.neutral[500]} style={{ textAlign: 'center', lineHeight: 20 }}>
            No people, live streams, or marketplace results are shown.
            A search API is not configured yet
            {query.trim() ? ` (query: “${query.trim()}”)` : ''}.
          </KinText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[100],
  },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  searchInput: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.neutral[100],
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  input: { flex: 1, fontSize: 13, color: colors.kin.navy },
  results: { flex: 1 },
  resultsContent: { paddingBottom: 100, flexGrow: 1 },
  empty: {
    paddingHorizontal: 32,
    paddingTop: 80,
    alignItems: 'center',
  },
});
