import React, { useState } from 'react';
import {
  View,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, colors, spacing } from '@kin/design-system';

const TRENDING_TAGS = [
  { tag: '#LinaLive', color: '#F3E8FC', textColor: '#7B2CBF' },
  { tag: '#EscrowDeals', color: '#ECFDF5', textColor: '#059669' },
  { tag: '#LocalMeetup', color: '#EFF6FF', textColor: '#2563EB' },
  { tag: '#Makers', color: '#FFF1F2', textColor: '#DC2626' },
];

const SEARCH_SECTIONS = {
  people: [
    { id: 'p1', name: 'Maya Rahmani', handle: '@mayar', avatar: 'https://placehold.co/80x80/FF7A59/FFFFFF?text=MR', verified: true },
    { id: 'p2', name: 'Omar Khalil', handle: '@omark', avatar: 'https://placehold.co/80x80/00C2CB/FFFFFF?text=OK', verified: true },
    { id: 'p3', name: 'Lina Benali', handle: '@linab', avatar: 'https://placehold.co/80x80/7B2CBF/FFFFFF?text=LB', verified: true },
  ],
  live: [
    { id: 'l1', title: 'Community Q&A', host: 'Lina Benali', viewers: '1,284', isLive: true },
  ],
  items: [
    { id: 'i1', title: 'Sony WH-1000XM5', price: '$240', seller: 'Amine S.', img: 'https://placehold.co/120x100/1A1A2E/FFFFFF?text=🎧' },
    { id: 'i2', title: 'Vintage Denim Jacket', price: '$58', seller: 'Salma B.', img: 'https://placehold.co/120x100/D63384/FFFFFF?text=👕' },
  ],
};

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const hasQuery = query.trim().length > 0;
  const q = query.toLowerCase();

  const filteredPeople = hasQuery
    ? SEARCH_SECTIONS.people.filter(p => p.name.toLowerCase().includes(q) || p.handle.toLowerCase().includes(q))
    : SEARCH_SECTIONS.people;

  const filteredItems = hasQuery
    ? SEARCH_SECTIONS.items.filter(i => i.title.toLowerCase().includes(q))
    : SEARCH_SECTIONS.items;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Search Header */}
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

        {/* Trending Tags */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tagsScroll}
          contentContainerStyle={styles.tagsContent}
        >
          {TRENDING_TAGS.map(t => (
            <TouchableOpacity
              key={t.tag}
              style={[styles.tag, { backgroundColor: t.color }]}
              onPress={() => setQuery(t.tag.replace('#', ''))}
            >
              <KinText variant="caption" color={t.textColor} style={styles.tagText}>
                {t.tag}
              </KinText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.results} contentContainerStyle={styles.resultsContent}>
        {/* People Section */}
        <View style={styles.section}>
          <KinText variant="labelLarge" color={colors.kin.navy} style={styles.sectionTitle}>
            People
          </KinText>
          {filteredPeople.map(person => (
            <TouchableOpacity key={person.id} style={styles.personRow}>
              <Image source={{ uri: person.avatar }} style={styles.personAvatar} />
              <View style={styles.personInfo}>
                <View style={styles.nameRow}>
                  <KinText variant="labelLarge" color={colors.kin.navy}>{person.name}</KinText>
                  {person.verified && (
                    <View style={styles.verifiedBadge}>
                      <KinText variant="caption" color="#FFF" style={styles.vText}>✓</KinText>
                    </View>
                  )}
                </View>
                <KinText variant="caption" color={colors.neutral[400]}>{person.handle}</KinText>
              </View>
              <TouchableOpacity style={styles.followBtn}>
                <KinText variant="caption" color={colors.kin.purple} style={{ fontWeight: '700' }}>Follow</KinText>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Live Section */}
        {SEARCH_SECTIONS.live.length > 0 && (
          <View style={styles.section}>
            <KinText variant="labelLarge" color={colors.kin.navy} style={styles.sectionTitle}>
              Live Now
            </KinText>
            {SEARCH_SECTIONS.live.map(stream => (
              <TouchableOpacity
                key={stream.id}
                style={styles.liveCard}
                onPress={() => router.push('/(tabs)/live')}
              >
                <View style={styles.liveDotWrap}>
                  <View style={styles.liveDot} />
                  <KinText variant="caption" color="#DC2626" style={{ fontWeight: '800', fontSize: 10 }}>LIVE</KinText>
                </View>
                <KinText variant="labelLarge" color={colors.kin.navy}>{stream.title}</KinText>
                <KinText variant="caption" color={colors.neutral[500]}>
                  {stream.host} • {stream.viewers} watching
                </KinText>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Marketplace Items */}
        <View style={styles.section}>
          <KinText variant="labelLarge" color={colors.kin.navy} style={styles.sectionTitle}>
            Marketplace
          </KinText>
          <View style={styles.itemsGrid}>
            {filteredItems.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.itemCard}
                onPress={() => router.push('/(tabs)/market')}
              >
                <Image source={{ uri: item.img }} style={styles.itemImg} />
                <KinText variant="labelMedium" color={colors.kin.navy} numberOfLines={1}>
                  {item.title}
                </KinText>
                <KinText variant="caption" color={colors.kin.coral} style={{ fontWeight: '700' }}>
                  {item.price}
                </KinText>
                <KinText variant="caption" color={colors.neutral[400]}>{item.seller}</KinText>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[100],
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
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
  input: {
    flex: 1,
    fontSize: 13,
    color: colors.kin.navy,
  },
  tagsScroll: { marginTop: 10 },
  tagsContent: { gap: 6 },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tagText: { fontSize: 10, fontWeight: '700' },
  results: { flex: 1 },
  resultsContent: { padding: 14, gap: 20, paddingBottom: 100 },
  section: {},
  sectionTitle: { marginBottom: 10 },
  personRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[100],
  },
  personAvatar: { width: 40, height: 40, borderRadius: 20 },
  personInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  verifiedBadge: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#0EA5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vText: { fontSize: 8, fontWeight: '700', lineHeight: 10 },
  followBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.kin.purple,
  },
  liveCard: {
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    gap: 2,
  },
  liveDotWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#DC2626',
  },
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  itemCard: {
    width: '47%',
    borderRadius: 16,
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[100],
    padding: 10,
    gap: 2,
  },
  itemImg: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    marginBottom: 6,
  },
});
