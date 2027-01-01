import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Platform,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { KinText, colors, spacing } from '@kin/design-system';
import { t } from '../lib/i18n';
import { useLocale } from '../lib/locale-context';
import { getBackChevron } from '../lib/locale-layout';

async function getStoredToken(): Promise<string | null> {
  if (Platform.OS === 'web') {
    try { return localStorage.getItem('accessToken'); } catch { return null; }
  }
  return SecureStore.getItemAsync('accessToken');
}

function getApiBase(): string {
  if (Platform.OS === 'web' && typeof globalThis !== 'undefined') {
    return (globalThis as Record<string, unknown>).__EXPO_PUBLIC_API_URL as string
      || process.env.EXPO_PUBLIC_API_URL
      || 'http://localhost:8000/api/v1';
  }
  return process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
}
const API_BASE = getApiBase();

interface Participant {
  id: string;
  display_name: string;
  username: string;
}

interface LastMessage {
  id: string;
  sender: { id: string; display_name: string; username: string };
  content: string;
  created_at: string;
}

interface Conversation {
  id: string;
  is_group: boolean;
  name: string | null;
  participants: Participant[];
  last_message: LastMessage | null;
  unread_count: number;
  created_at: string;
}

function formatTime(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return t('just_now') || 'Now';
  if (diffMin < 60) return `${diffMin}m`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d`;
}

export default function MessagesScreen() {
  const { locale } = useLocale();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    getStoredToken().then(setToken);
  }, []);

  const fetchConversations = useCallback(async () => {
    if (!token) return;
    try {
      const res = await fetch(`${API_BASE}/messaging/conversations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setConversations(data.conversations);
      }
    } catch {
      /* network error */
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  const filtered = conversations.filter((c) => {
    if (!search) return true;
    const q = search.toLowerCase();
    const name = c.name || c.participants.map((p) => p.display_name).join(', ');
    return (
      name.toLowerCase().includes(q) ||
      (c.last_message?.content.toLowerCase().includes(q) ?? false)
    );
  });

  if (!token) {
    return (
      <View style={styles.center}>
        <KinText variant="bodyLarge" color={colors.neutral[500]}>{t('sign_in_to_post')}</KinText>
      </View>
    );
  }

  const renderConversation = ({ item }: { item: Conversation }) => {
    const otherParticipants = item.participants.filter(
      (p) => p.id !== '' // show all for now
    );
    const displayName =
      item.name || otherParticipants.map((p) => p.display_name).join(', ');
    const initials = displayName
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    return (
      <TouchableOpacity
        style={styles.threadRow}
        onPress={() =>
          router.push({
            pathname: '/chat' as any,
            params: { conversationId: item.id, name: displayName },
          })
        }
        activeOpacity={0.7}
      >
        <View style={styles.avatarCircle}>
          <KinText variant="labelLarge" color="#FFF">
            {initials}
          </KinText>
        </View>
        <View style={styles.threadContent}>
          <View style={styles.threadTop}>
            <KinText
              variant="labelLarge"
              color={colors.kin.navy}
              numberOfLines={1}
              style={styles.threadName}
            >
              {displayName}
            </KinText>
            {item.last_message && (
              <KinText variant="bodySmall" color={colors.neutral[400]}>
                {formatTime(item.last_message.created_at)}
              </KinText>
            )}
          </View>
          <View style={styles.threadBottom}>
            <KinText
              variant="bodySmall"
              color={colors.neutral[500]}
              numberOfLines={1}
              style={styles.lastMessage}
            >
              {item.last_message?.content || t('no_messages_yet')}
            </KinText>
            {item.unread_count > 0 && (
              <View style={styles.unreadBadge}>
                <KinText variant="labelSmall" color="#FFF">
                  {item.unread_count}
                </KinText>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <KinText variant="bodyLarge">{getBackChevron(locale)}</KinText>
          </TouchableOpacity>
          <KinText variant="headingSmall" color={colors.kin.navy}>
            {t('messages')}
          </KinText>
          <View style={styles.e2eBadge}>
            <KinText variant="labelSmall" color="#059669">
              {t('e2e_architecture_note')}
            </KinText>
          </View>
        </View>
        <View style={styles.searchBar}>
          <KinText variant="bodySmall" color={colors.neutral[400]}>🔍</KinText>
          <TextInput
            style={styles.searchInput}
            placeholder={t('search_conversations')}
            placeholderTextColor={colors.neutral[400]}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.kin.teal} />
        </View>
      ) : filtered.length === 0 ? (
        <View style={styles.center}>
          <KinText variant="bodyLarge" color={colors.neutral[400]}>
            {search ? t('no_results') : t('no_conversations_yet')}
          </KinText>
          {!search && (
            <KinText
              variant="bodySmall"
              color={colors.neutral[400]}
              style={{ marginTop: spacing.sm, textAlign: 'center' }}
            >
              {t('start_conversation_hint')}
            </KinText>
          )}
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          renderItem={renderConversation}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                fetchConversations();
              }}
              tintColor={colors.kin.teal}
            />
          }
          contentContainerStyle={styles.listContent}
        />
      )}

      <View style={styles.wsNote}>
        <KinText variant="labelSmall" color={colors.neutral[400]} align="center">
          {t('realtime_ws_note')}
        </KinText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.kin.surface },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing['2xl'] },
  header: {
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 10,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  e2eBadge: {
    marginLeft: 'auto',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.neutral[100],
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    color: colors.kin.navy,
  },
  listContent: { backgroundColor: '#FFF' },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[100],
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.kin.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  threadContent: { flex: 1, gap: 2 },
  threadTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  threadName: { flex: 1, marginRight: 8 },
  threadBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lastMessage: { flex: 1, marginRight: 8 },
  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.kin.purple,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  wsNote: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: colors.kin.surface,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
});
