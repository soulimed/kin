import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
  Alert,
  Platform,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, colors, spacing } from '@kin/design-system';
import { useAuth } from '../../lib/auth-context';

function getApiBase(): string {
  if (Platform.OS === 'web' && typeof globalThis !== 'undefined') {
    return (globalThis as Record<string, unknown>).__EXPO_PUBLIC_API_URL as string
      || process.env.EXPO_PUBLIC_API_URL
      || 'http://localhost:8000/api/v1';
  }
  return process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
}
const API_BASE = getApiBase();

interface VerificationStatus {
  status: string;
  provider_available: boolean;
  biometric_available: boolean;
  required_for_posts: boolean;
  is_verified: boolean;
  message: string;
}

export default function CreatePostScreen() {
  const { tokens } = useAuth();
  const router = useRouter();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGate, setShowGate] = useState(false);
  const [verification, setVerification] = useState<VerificationStatus | null>(null);
  const [verLoading, setVerLoading] = useState(false);
  const [bioResult, setBioResult] = useState<string | null>(null);

  const canPost = content.trim().length > 0 && !loading;

  const loadVerification = useCallback(async () => {
    if (!tokens?.access_token) {
      setVerification(null);
      return;
    }
    setVerLoading(true);
    try {
      const resp = await fetch(`${API_BASE}/verification/me`, {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      if (!resp.ok) throw new Error(`status ${resp.status}`);
      setVerification(await resp.json());
    } catch {
      setVerification({
        status: 'unavailable',
        provider_available: false,
        biometric_available: false,
        required_for_posts: true,
        is_verified: false,
        message: 'Could not load verification status.',
      });
    } finally {
      setVerLoading(false);
    }
  }, [tokens?.access_token]);

  useEffect(() => { loadVerification(); }, [loadVerification]);

  function openSelfieGate() {
    if (!canPost) return;
    setBioResult(null);
    setShowGate(true);
    loadVerification();
  }

  async function attemptBiometric() {
    if (!tokens?.access_token) return;
    setBioResult(null);
    try {
      const resp = await fetch(`${API_BASE}/verification/biometric`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      const data = await resp.json();
      if (data.success) {
        // Should never happen without a real provider.
        setBioResult('Unexpected success flag — rechecking verification…');
        await loadVerification();
      } else {
        setBioResult(data.message || 'Biometric scan unavailable.');
      }
    } catch {
      setBioResult('Biometric request failed.');
    }
  }

  async function handlePublish() {
    if (!tokens?.access_token) {
      Alert.alert('Sign in required', 'Sign in to publish posts.');
      return;
    }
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
        const code = err?.error?.code || '';
        const msg = err?.error?.message || err.detail || err.message || `Error ${resp.status}`;
        throw new Error(code ? `${code}: ${msg}` : msg);
      }
      setContent('');
      setShowGate(false);
      Alert.alert('Published', 'Your post is live.');
      router.replace('/(tabs)/home');
    } catch (e: any) {
      Alert.alert('Cannot publish', e?.message || 'Failed to publish');
    } finally {
      setLoading(false);
    }
  }

  if (!tokens) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.authPrompt}>
          <KinText variant="headingMedium" color={colors.kin.navy}>
            Sign in to create a post
          </KinText>
          <TouchableOpacity style={styles.signInBtn} onPress={() => router.push('/login')}>
            <KinText variant="labelLarge" color="#FFFFFF">Sign In</KinText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const verified = verification?.is_verified === true;
  const statusLabel = verification?.status ?? 'loading';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <KinText variant="bodyLarge" color={colors.neutral[400]}>✕</KinText>
        </TouchableOpacity>
        <KinText variant="headingSmall" color={colors.kin.navy}>Create Post</KinText>
        <TouchableOpacity
          style={[styles.publishBtn, !canPost && styles.publishBtnDisabled]}
          onPress={openSelfieGate}
          disabled={!canPost || loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <KinText variant="labelLarge" color="#FFFFFF">Publish</KinText>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.gateNotice}>
        <KinText variant="caption" color={colors.kin.navy} style={styles.gateNoticeText}>
          Identity verification is required to publish. Backend enforces this —
          client UI cannot grant a match.
        </KinText>
      </View>

      <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">
        <TextInput
          style={styles.textInput}
          placeholder="Share something real..."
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

      <Modal visible={showGate} animationType="fade" transparent>
        <View style={styles.gateOverlay}>
          <View style={styles.gateContent}>
            <View style={styles.gateBadge}>
              <KinText variant="caption" color="#FFFFFF" style={styles.gateBadgeText}>
                Identity verification gate
              </KinText>
            </View>

            {verLoading ? (
              <ActivityIndicator color={colors.kin.teal} />
            ) : (
              <>
                <KinText variant="labelLarge" color="#FFFFFF" style={styles.gateTitle}>
                  Status: {statusLabel}
                </KinText>
                <KinText variant="caption" color="rgba(255,255,255,0.75)" style={styles.gateDesc}>
                  {verification?.message
                    || 'Verification status unknown.'}
                </KinText>

                {!verification?.biometric_available && (
                  <View style={styles.unavailableCard}>
                    <KinText variant="caption" color="#FEF3C7" style={{ textAlign: 'center', lineHeight: 16 }}>
                      Biometric / liveness scan is unavailable — no approved
                      biometric provider is configured. No match will be claimed.
                    </KinText>
                  </View>
                )}

                <TouchableOpacity style={styles.scanBtn} onPress={attemptBiometric}>
                  <KinText variant="labelLarge" color="#FFFFFF">
                    Attempt biometric (honest)
                  </KinText>
                </TouchableOpacity>

                {bioResult && (
                  <KinText variant="caption" color="#FCA5A5" style={{ textAlign: 'center', marginBottom: 12 }}>
                    {bioResult}
                  </KinText>
                )}

                {verified ? (
                  <TouchableOpacity
                    style={styles.scanBtn}
                    onPress={handlePublish}
                    disabled={loading}
                  >
                    <KinText variant="labelLarge" color="#FFFFFF">
                      Publish (verified)
                    </KinText>
                  </TouchableOpacity>
                ) : (
                  <View style={styles.unavailableCard}>
                    <KinText variant="caption" color="#FECACA" style={{ textAlign: 'center' }}>
                      Cannot publish — verification is not approved
                      ({statusLabel}).
                    </KinText>
                  </View>
                )}
              </>
            )}

            <TouchableOpacity
              style={styles.cancelGate}
              onPress={() => setShowGate(false)}
            >
              <KinText variant="caption" color="rgba(255,255,255,0.5)">Cancel</KinText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  publishBtnDisabled: { opacity: 0.4 },
  gateNotice: {
    marginHorizontal: 14,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  gateNoticeText: { fontSize: 11, fontWeight: '600' },
  body: { flex: 1, padding: spacing.lg },
  textInput: {
    fontSize: 16,
    color: colors.kin.navy,
    minHeight: 150,
    lineHeight: 24,
  },
  charCount: { textAlign: 'right', marginTop: spacing.sm },
  authPrompt: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
  signInBtn: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
  },
  gateOverlay: {
    flex: 1,
    backgroundColor: 'rgba(26,26,46,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  gateContent: {
    width: '100%',
    maxWidth: 320,
    alignItems: 'center',
  },
  gateBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    marginBottom: 20,
  },
  gateBadgeText: { fontSize: 10, fontWeight: '700' },
  gateTitle: { marginBottom: 4, textAlign: 'center' },
  gateDesc: { textAlign: 'center', maxWidth: 280, marginBottom: 16, lineHeight: 16 },
  unavailableCard: {
    width: '100%',
    padding: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    marginBottom: 12,
  },
  scanBtn: {
    width: '100%',
    paddingVertical: 14,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
    alignItems: 'center',
    marginBottom: 10,
  },
  cancelGate: { paddingVertical: 10 },
});
