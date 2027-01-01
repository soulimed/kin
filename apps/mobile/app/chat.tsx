import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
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

interface MessageData {
  id: string;
  conversation_id: string;
  sender: { id: string; display_name: string; username: string };
  content: string;
  message_type: string;
  created_at: string;
}

export default function ChatScreen() {
  const { locale } = useLocale();
  const params = useLocalSearchParams<{ conversationId: string; name: string }>();
  const { conversationId, name } = params;

  const [messages, setMessages] = useState<MessageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [input, setInput] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    getStoredToken().then(setToken);
  }, []);

  useEffect(() => {
    if (!token) return;
    fetch(`${API_BASE}/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => setCurrentUserId(d.id))
      .catch(() => {});
  }, [token]);

  const fetchMessages = useCallback(async () => {
    if (!token || !conversationId) return;
    try {
      const res = await fetch(
        `${API_BASE}/messaging/conversations/${conversationId}/messages`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages);
      }
    } catch {
      /* network error */
    } finally {
      setLoading(false);
    }
  }, [token, conversationId]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  useEffect(() => {
    if (!token || !conversationId) return;
    fetch(`${API_BASE}/messaging/conversations/${conversationId}/read`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: '{}',
    }).catch(() => {});
  }, [token, conversationId, messages.length]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || !token || !conversationId || sending) return;

    setSending(true);
    setInput('');
    try {
      const res = await fetch(
        `${API_BASE}/messaging/conversations/${conversationId}/messages`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ content: text }),
        }
      );
      if (res.ok) {
        const msg = await res.json();
        setMessages((prev) => [...prev, msg]);
        setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
      }
    } catch {
      setInput(text);
    } finally {
      setSending(false);
    }
  };

  const renderMessage = ({ item }: { item: MessageData }) => {
    const isMe = item.sender.id === currentUserId;
    return (
      <View style={[styles.bubbleRow, isMe ? styles.bubbleRowMe : styles.bubbleRowThem]}>
        <View
          style={[
            styles.bubble,
            isMe ? styles.bubbleMe : styles.bubbleThem,
          ]}
        >
          {!isMe && (
            <KinText variant="labelSmall" color={colors.kin.teal} style={styles.senderName}>
              {item.sender.display_name}
            </KinText>
          )}
          <KinText variant="bodySmall" color={isMe ? '#FFF' : colors.kin.navy}>
            {item.content}
          </KinText>
        </View>
      </View>
    );
  };

  if (!token) {
    return (
      <View style={styles.center}>
        <KinText variant="bodyLarge" color={colors.neutral[500]}>{t('sign_in_to_post')}</KinText>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={0}
    >
      <View style={styles.chatHeader}>
        <View style={styles.chatHeaderLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <KinText variant="bodyLarge">{getBackChevron(locale)}</KinText>
          </TouchableOpacity>
          <View style={styles.chatAvatar}>
            <KinText variant="labelSmall" color="#FFF">
              {(name || '?').split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase()}
            </KinText>
          </View>
          <View style={styles.chatHeaderInfo}>
            <View style={styles.nameRow}>
              <KinText variant="labelLarge" color={colors.kin.navy} numberOfLines={1}>
                {name || t('conversation')}
              </KinText>
              <View style={styles.verifiedBadge}>
                <KinText variant="labelSmall" color="#FFF">✓</KinText>
              </View>
            </View>
            <KinText variant="bodySmall" color="#059669">
              {t('id_verified')}
            </KinText>
          </View>
        </View>
      </View>

      <View style={styles.e2eBanner}>
        <KinText variant="labelSmall" color="#075985" align="center">
          🔒 {t('e2e_chat_banner')}
        </KinText>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.kin.teal} />
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messagesList}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: false })
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <KinText variant="bodySmall" color={colors.neutral[400]}>
                {t('send_first_message')}
              </KinText>
            </View>
          }
        />
      )}

      <View style={styles.inputBar}>
        <TextInput
          style={styles.textInput}
          placeholder={t('write_message')}
          placeholderTextColor={colors.neutral[400]}
          value={input}
          onChangeText={setInput}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
          multiline={false}
          maxLength={5000}
        />
        <TouchableOpacity
          style={[styles.sendBtn, (!input.trim() || sending) && styles.sendBtnDisabled]}
          onPress={sendMessage}
          disabled={!input.trim() || sending}
        >
          <KinText variant="labelLarge" color="#FFF">
            ➤
          </KinText>
        </TouchableOpacity>
      </View>

      <View style={styles.wsFooter}>
        <KinText variant="labelSmall" color={colors.neutral[400]} align="center">
          {t('realtime_ws_note')}
        </KinText>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.kin.surface },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing['2xl'] },
  chatHeader: {
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  chatHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.neutral[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.kin.coral,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatHeaderInfo: { flex: 1, gap: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  verifiedBadge: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#0ea5e9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  e2eBanner: {
    marginHorizontal: 12,
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#f0f9ff',
    borderWidth: 1,
    borderColor: '#bae6fd',
  },
  messagesList: { padding: 12, gap: 8, flexGrow: 1 },
  bubbleRow: { flexDirection: 'row', marginBottom: 4 },
  bubbleRowMe: { justifyContent: 'flex-end' },
  bubbleRowThem: { justifyContent: 'flex-start' },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  bubbleMe: {
    backgroundColor: colors.kin.purple,
    borderBottomRightRadius: 4,
  },
  bubbleThem: {
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  senderName: { marginBottom: 2 },
  inputBar: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.neutral[100],
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 13,
    color: colors.kin.navy,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.kin.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnDisabled: { opacity: 0.5 },
  wsFooter: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    backgroundColor: colors.kin.surface,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
});
