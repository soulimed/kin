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
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, KinAvatar, colors } from '@kin/design-system';
import { useAuth } from '../../lib/auth-context';
import { StoriesBar } from '../../components/StoriesBar';
import { usePhoneColumn } from '../../lib/screen-layout';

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
  group?: string | null;
}

const FILTER_PILLS = [
  { key: 'all', label: 'All' },
  { key: 'own', label: 'Yours' },
];

export default function HomeScreen() {
  const { tokens } = useAuth();
  const router = useRouter();
  const { width } = useWindowDimensions();
  const isWide = usePhoneColumn(width);

  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState<string | null>(null);
  const [unreadMessages, setUnreadMessages] = useState(0);

  const fetchUnread = useCallback(async () => {
    if (!tokens?.access_token) {
      setUnreadMessages(0);
      return;
    }
    try {
      const resp = await fetch(`${API_BASE}/messaging/conversations`, {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      if (!resp.ok) {
        setUnreadMessages(0);
        return;
      }
      const data = await resp.json();
      const total = (data.conversations || []).reduce(
        (sum: number, c: { unread_count?: number }) => sum + (c.unread_count || 0),
        0,
      );
      setUnreadMessages(total);
    } catch {
      setUnreadMessages(0);
    }
  }, [tokens?.access_token]);

  const fetchFeed = useCallback(async (isRefresh = false) => {
    if (!tokens?.access_token) {
      setPosts([]);
      setError(null);
      return;
    }
    if (isRefresh) setRefreshing(true); else setLoading(true);
    setError(null);
    try {
      const resp = await fetch(`${API_BASE}/posts/feed?filter=${filter}&limit=50`, {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      if (!resp.ok) throw new Error(`Could not load feed (${resp.status})`);
      const data = await resp.json();
      setPosts(data.posts || []);
    } catch (e: any) {
      setPosts([]);
      setError(e?.message || 'Could not load feed');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [tokens?.access_token, filter]);

  useEffect(() => { fetchFeed(); }, [fetchFeed]);
  useEffect(() => { fetchUnread(); }, [fetchUnread]);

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
        <View style={[styles.appHeader, isWide && styles.appHeaderWide]}>
          <TouchableOpacity style={styles.logoRow} onPress={() => fetchFeed()}>
            <View style={styles.logoMark}>
              <KinText variant="headingLarge" style={styles.logoK}>K</KinText>
            </View>
            <KinText variant="headingLarge" style={styles.logoText}>kin</KinText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.searchBar}
            onPress={() => router.push('/(tabs)/search' as any)}
          >
            <KinText variant="caption" color={colors.neutral[400]}>
              Search people, live, items...
            </KinText>
          </TouchableOpacity>

          <View style={styles.headerIcons}>
            <TouchableOpacity
              style={styles.headerIconBtn}
              onPress={() => router.push('/(tabs)/notifications')}
            >
              <KinText variant="bodyMedium">🔔</KinText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.headerIconBtn}
              onPress={() => router.push('/messages' as any)}
            >
              <KinText variant="bodyMedium">✈️</KinText>
              {unreadMessages > 0 && (
                <View style={styles.unreadBadge}>
                  <KinText variant="caption" color="#FFFFFF" style={styles.unreadText}>
                    {unreadMessages > 99 ? '99+' : String(unreadMessages)}
                  </KinText>
                </View>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Stories: honest empty — no fabricated story ring users */}
        <StoriesBar
          stories={[]}
          onAddStory={() => router.push('/(tabs)/create')}
        />
        <View style={styles.storiesNote}>
          <KinText variant="caption" color={colors.neutral[500]}>
            Stories unavailable — no stories API yet.
          </KinText>
        </View>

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

        {error && (
          <View style={styles.errorBanner}>
            <KinText variant="caption" color="#991B1B" style={{ flex: 1 }}>
              {error}
            </KinText>
            <TouchableOpacity onPress={() => fetchFeed()}>
              <KinText variant="caption" color={colors.kin.purple} style={{ fontWeight: '700' }}>
                Retry
              </KinText>
            </TouchableOpacity>
          </View>
        )}
      </View>
    );
  }

  function renderPost({ item }: { item: FeedPost }) {
    return (
      <View style={[styles.postCard, isWide && styles.postCardWide]}>
        {item.group && (
          <View style={styles.groupLabel}>
            <KinText variant="caption" color={colors.kin.purple} style={styles.groupText}>
              {item.group}
            </KinText>
          </View>
        )}

        <View style={styles.postHeader}>
          <View style={styles.postAuthorRow}>
            <KinAvatar name={item.author.display_name} size="md" />
            <View style={styles.postAuthorInfo}>
              <View style={styles.nameRow}>
                <KinText variant="labelLarge" color={colors.kin.navy}>
                  {item.author.display_name}
                </KinText>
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

        {item.image_url && (
          <View style={styles.postImageWrap}>
            <Image
              source={{ uri: item.image_url }}
              style={styles.postImage}
              resizeMode="cover"
            />
          </View>
        )}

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
    if (!tokens?.access_token) {
      return (
        <View style={styles.emptyContainer}>
          <KinText variant="headingSmall" color={colors.kin.navy} style={styles.emptyTitle}>
            Sign in to see your feed
          </KinText>
          <TouchableOpacity style={styles.createBtn} onPress={() => router.push('/login')}>
            <KinText variant="labelLarge" color="#FFFFFF">Sign In</KinText>
          </TouchableOpacity>
        </View>
      );
    }
    if (error) {
      return (
        <View style={styles.emptyContainer}>
          <KinText variant="headingSmall" color={colors.kin.navy} style={styles.emptyTitle}>
            Feed unavailable
          </KinText>
          <KinText variant="bodyMedium" color={colors.neutral[500]} style={styles.emptyDesc}>
            {error}
          </KinText>
          <TouchableOpacity style={styles.createBtn} onPress={() => fetchFeed()}>
            <KinText variant="labelLarge" color="#FFFFFF">Retry</KinText>
          </TouchableOpacity>
        </View>
      );
    }
    return (
      <View style={styles.emptyContainer}>
        <KinText variant="headingSmall" color={colors.kin.navy} style={styles.emptyTitle}>
          Your feed is empty
        </KinText>
        <KinText variant="bodyMedium" color={colors.neutral[500]} style={styles.emptyDesc}>
          Create your first post or follow people to see their posts here.
        </KinText>
        <TouchableOpacity
          style={styles.createBtn}
          onPress={() => router.push('/(tabs)/create')}
        >
          <KinText variant="labelLarge" color="#FFFFFF">Create Your First Post</KinText>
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
            onRefresh={() => { fetchFeed(true); fetchUnread(); }}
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
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[200],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  appHeaderWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  logoMark: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: colors.kin.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoK: { fontSize: 14, fontWeight: '800', color: '#FFFFFF', lineHeight: 18 },
  logoText: { fontSize: 20, fontWeight: '800', color: colors.kin.navy, letterSpacing: -0.5 },
  searchBar: {
    flex: 1,
    backgroundColor: colors.neutral[100],
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  headerIcons: { flexDirection: 'row', gap: 6 },
  headerIconBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.kin.purple,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
    paddingHorizontal: 3,
  },
  unreadText: { fontSize: 9, fontWeight: '700', lineHeight: 12 },
  storiesNote: {
    paddingHorizontal: 14,
    paddingBottom: 8,
    backgroundColor: 'rgba(248,249,252,0.95)',
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 10,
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
  pillActive: { backgroundColor: colors.kin.navy },
  pillInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  pillText: { fontWeight: '600', fontSize: 12 },
  errorBanner: {
    marginHorizontal: 12,
    marginTop: 8,
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  list: { paddingBottom: 100 },
  listWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  separator: { height: 10 },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 14,
    marginHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.06)',
  },
  postCardWide: { maxWidth: 600, alignSelf: 'center', width: '100%' },
  groupLabel: {
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    backgroundColor: 'rgba(123,44,191,0.08)',
    alignSelf: 'flex-start',
  },
  groupText: { fontSize: 10, fontWeight: '600' },
  postHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  postAuthorRow: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  postAuthorInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  postContent: { lineHeight: 20, marginBottom: 10, fontSize: 13 },
  postImageWrap: { borderRadius: 16, overflow: 'hidden', marginBottom: 10 },
  postImage: { width: '100%', height: 200, borderRadius: 16 },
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
  emptyContainer: { paddingVertical: 60, alignItems: 'center', paddingHorizontal: 32 },
  emptyTitle: { marginBottom: 8 },
  emptyDesc: { textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  createBtn: {
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
  },
});
