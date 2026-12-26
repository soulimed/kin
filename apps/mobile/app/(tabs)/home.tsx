import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Platform,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, KinAvatar, colors, spacing } from '@kin/design-system';
import { useAuth } from '../../lib/auth-context';
import { t } from '../../lib/i18n';

function getApiBase(): string {
  if (Platform.OS === 'web' && typeof globalThis !== 'undefined') {
    return (globalThis as Record<string, unknown>).__EXPO_PUBLIC_API_URL as string
      || process.env.EXPO_PUBLIC_API_URL
      || 'http://localhost:8000/api/v1';
  }
  return process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
}
const API_BASE = getApiBase();

interface PostAuthor {
  id: string;
  display_name: string;
  username: string;
  is_verified?: boolean;
}

interface FeedPost {
  id: string;
  author: PostAuthor;
  content: string;
  image_url?: string | null;
  like_count: number;
  comment_count: number;
  is_liked: boolean;
  created_at: string;
}

const FILTER_PILLS = [
  { key: 'all', label: 'All' },
  { key: 'own', label: 'My Posts' },
];

export default function HomeScreen() {
  const { tokens } = useAuth();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = width > 600;

  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState<string | null>(null);

  const fetchFeed = useCallback(async (isRefresh = false) => {
    if (!tokens?.access_token) return;
    if (isRefresh) setRefreshing(true); else setLoading(true);
    setError(null);
    try {
      const resp = await fetch(`${API_BASE}/posts/feed?filter=${filter}&limit=50`, {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      if (!resp.ok) throw new Error(`Error ${resp.status}`);
      const data = await resp.json();
      setPosts(data.posts || []);
    } catch (e: any) {
      setError(e?.message || 'Failed to load feed');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [tokens?.access_token, filter]);

  useEffect(() => { fetchFeed(); }, [fetchFeed]);

  async function handleLike(postId: string) {
    if (!tokens?.access_token) return;
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      const nowLiked = !p.is_liked;
      return { ...p, is_liked: nowLiked, like_count: p.like_count + (nowLiked ? 1 : -1) };
    }));
    try {
      await fetch(`${API_BASE}/posts/${postId}/like`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
    } catch {
      setPosts(prev => prev.map(p => {
        if (p.id !== postId) return p;
        const reverted = !p.is_liked;
        return { ...p, is_liked: reverted, like_count: p.like_count + (reverted ? 1 : -1) };
      }));
    }
  }

  function formatTime(iso: string) {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  }

  function renderHeader() {
    return (
      <View>
        {/* App Header */}
        <View style={[styles.appHeader, isWide && styles.appHeaderWide]}>
          <TouchableOpacity style={styles.logoRow} onPress={() => fetchFeed()}>
            <KinText variant="headingLarge" style={styles.logoText}>kin</KinText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchBar}>
            <KinText variant="caption" color={colors.neutral[400]}>
              🔍 {t('search_placeholder') || 'Search people, live, items...'}
            </KinText>
          </TouchableOpacity>
          <View style={styles.headerIcons}>
            <TouchableOpacity
              style={styles.headerIconBtn}
              onPress={() => router.push('/(tabs)/notifications')}
            >
              <KinText variant="bodyMedium">🔔</KinText>
              <View style={styles.notifDot} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Filter Pills */}
        <View style={styles.filterRow}>
          {FILTER_PILLS.map(pill => (
            <TouchableOpacity
              key={pill.key}
              style={[
                styles.pill,
                filter === pill.key ? styles.pillActive : styles.pillInactive,
              ]}
              onPress={() => setFilter(pill.key)}
            >
              <KinText
                variant="caption"
                color={filter === pill.key ? '#FFFFFF' : colors.neutral[600]}
                style={styles.pillText}
              >
                {pill.label}
              </KinText>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  }

  function renderPost({ item }: { item: FeedPost }) {
    return (
      <View style={[styles.postCard, isWide && styles.postCardWide]}>
        <View style={styles.postHeader}>
          <View style={styles.postAuthorRow}>
            <KinAvatar name={item.author.display_name} size="md" />
            <View style={styles.postAuthorInfo}>
              <View style={styles.nameRow}>
                <KinText variant="labelLarge" color={colors.kin.navy}>
                  {item.author.display_name}
                </KinText>
                {item.author.is_verified && (
                  <View style={styles.verifiedBadge}>
                    <KinText variant="caption" color="#FFFFFF" style={styles.verifiedText}>✓</KinText>
                  </View>
                )}
              </View>
              <KinText variant="caption" color={colors.neutral[400]}>
                @{item.author.username} · {formatTime(item.created_at)}
              </KinText>
            </View>
          </View>
        </View>

        <KinText variant="bodyMedium" color={colors.neutral[800]} style={styles.postContent}>
          {item.content}
        </KinText>

        <View style={styles.postActions}>
          <View style={styles.actionGroup}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => handleLike(item.id)}
            >
              <KinText
                variant="caption"
                color={item.is_liked ? '#DC2626' : colors.neutral[500]}
              >
                {item.is_liked ? '♥' : '♡'} {item.like_count}
              </KinText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <KinText variant="caption" color={colors.neutral[500]}>
                💬 {item.comment_count}
              </KinText>
            </TouchableOpacity>
          </View>
          <View style={styles.verifiedPostBadge}>
            <KinText variant="caption" color="#16A34A" style={styles.postBadgeText}>
              Verified ✓
            </KinText>
          </View>
        </View>
      </View>
    );
  }

  function renderEmpty() {
    if (loading) {
      return (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color={colors.kin.teal} />
        </View>
      );
    }
    if (error) {
      return (
        <View style={styles.emptyContainer}>
          <KinText variant="bodyMedium" color={colors.semantic.error}>{error}</KinText>
          <TouchableOpacity style={styles.retryBtn} onPress={() => fetchFeed()}>
            <KinText variant="labelLarge" color={colors.kin.purple}>Retry</KinText>
          </TouchableOpacity>
        </View>
      );
    }
    if (!tokens) {
      return (
        <View style={styles.emptyContainer}>
          <KinText variant="bodyMedium" color={colors.neutral[500]}>
            {t('sign_in_to_see_feed') || 'Sign in to see your feed'}
          </KinText>
          <TouchableOpacity
            style={styles.signInBtn}
            onPress={() => router.push('/login')}
          >
            <KinText variant="labelLarge" color="#FFFFFF">
              {t('sign_in') || 'Sign In'}
            </KinText>
          </TouchableOpacity>
        </View>
      );
    }
    return (
      <View style={styles.emptyContainer}>
        <KinText variant="headingSmall" color={colors.kin.navy} style={styles.emptyTitle}>
          {t('empty_feed_title') || 'Your feed is empty'}
        </KinText>
        <KinText variant="bodyMedium" color={colors.neutral[500]} style={styles.emptyDesc}>
          {t('empty_feed_desc') || 'Create your first post or follow people to see their posts here.'}
        </KinText>
        <TouchableOpacity
          style={styles.createBtn}
          onPress={() => router.push('/(tabs)/create')}
        >
          <KinText variant="labelLarge" color="#FFFFFF">
            {t('create_first_post') || 'Create Your First Post'}
          </KinText>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={[styles.list, isWide && styles.listWide]}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchFeed(true)}
            tintColor={colors.kin.teal}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.kin.surface },
  appHeader: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[200],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  appHeaderWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  logoText: { fontSize: 22, fontWeight: '800', color: colors.kin.navy },
  searchBar: {
    flex: 1,
    backgroundColor: colors.neutral[100],
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  headerIcons: { flexDirection: 'row', gap: 6 },
  headerIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.kin.magenta,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: 8,
    backgroundColor: 'rgba(248,249,252,0.95)',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[200],
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  pillActive: {
    backgroundColor: colors.kin.navy,
  },
  pillInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  pillText: { fontWeight: '600' },
  list: { paddingBottom: 100 },
  listWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  separator: { height: 8 },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 14,
    marginHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  postCardWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  postAuthorRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  postAuthorInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  verifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#0EA5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifiedText: { fontSize: 9, fontWeight: '700', lineHeight: 12 },
  postContent: { lineHeight: 20, marginBottom: 10 },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.neutral[100],
  },
  actionGroup: { flexDirection: 'row', gap: 16 },
  actionBtn: { flexDirection: 'row', alignItems: 'center' },
  verifiedPostBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: '#F0FDF4',
  },
  postBadgeText: { fontSize: 9, fontWeight: '700' },
  emptyContainer: { paddingVertical: 60, alignItems: 'center', paddingHorizontal: 32 },
  emptyTitle: { marginBottom: 8 },
  emptyDesc: { textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  createBtn: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
  },
  retryBtn: { marginTop: 12, padding: 12 },
  signInBtn: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
  },
});
