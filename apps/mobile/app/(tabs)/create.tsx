import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, colors, spacing } from '@kin/design-system';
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

export default function CreatePostScreen() {
  const { tokens } = useAuth();
  const router = useRouter();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const canPost = content.trim().length > 0 && !loading;

  async function handlePublish() {
    if (!canPost || !tokens?.access_token) return;
    setLoading(true);
    try {
      const resp = await fetch(`${API_BASE}/posts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${tokens.access_token}`,
        },
        body: JSON.stringify({ content: content.trim() }),
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.detail || err.message || `Error ${resp.status}`);
      }
      setContent('');
      Alert.alert('Published', 'Your post is now live in the feed.');
      router.replace('/(tabs)/home');
    } catch (e: any) {
      const msg = e?.message || 'Failed to publish post';
      Alert.alert('Error', msg);
    } finally {
      setLoading(false);
    }
  }

  if (!tokens) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.authPrompt}>
          <KinText variant="headingMedium" color={colors.kin.navy}>
            {t('sign_in_to_post') || 'Sign in to create a post'}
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
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <KinText variant="headingMedium" color={colors.kin.navy}>
          {t('create_post') || 'Create Post'}
        </KinText>
        <TouchableOpacity
          style={[styles.publishBtn, !canPost && styles.publishBtnDisabled]}
          onPress={handlePublish}
          disabled={!canPost}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <KinText variant="labelLarge" color="#FFFFFF">
              {t('publish') || 'Publish'}
            </KinText>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">
        <TextInput
          style={styles.textInput}
          placeholder={t('whats_on_your_mind') || "What's on your mind?"}
          placeholderTextColor={colors.neutral[400]}
          value={content}
          onChangeText={setContent}
          multiline
          maxLength={5000}
          autoFocus
          textAlignVertical="top"
        />
        <KinText variant="caption" color={colors.neutral[400]} style={styles.charCount}>
          {content.length}/5000
        </KinText>
      </ScrollView>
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
  publishBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
  },
  publishBtnDisabled: {
    opacity: 0.4,
  },
  body: {
    flex: 1,
    padding: spacing.lg,
  },
  textInput: {
    fontSize: 16,
    color: colors.kin.navy,
    minHeight: 150,
    lineHeight: 24,
  },
  charCount: {
    textAlign: 'right',
    marginTop: spacing.sm,
  },
  authPrompt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  signInBtn: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
  },
});
