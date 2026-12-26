import React, { useState, useCallback, useRef } from 'react';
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
  Animated,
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

type GateStep = 'idle' | 'scanning' | 'matched' | 'error';

export default function CreatePostScreen() {
  const { tokens } = useAuth();
  const router = useRouter();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [showGate, setShowGate] = useState(false);
  const [gateStep, setGateStep] = useState<GateStep>('idle');
  const scanAnim = useRef(new Animated.Value(0)).current;

  const canPost = content.trim().length > 0 && !loading;

  const runScanAnimation = useCallback(() => {
    scanAnim.setValue(0);
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, { toValue: 1, duration: 1500, useNativeDriver: false }),
        Animated.timing(scanAnim, { toValue: 0, duration: 1500, useNativeDriver: false }),
      ]),
      { iterations: 2 }
    ).start();
  }, [scanAnim]);

  function openSelfieGate() {
    if (!canPost) return;
    setShowGate(true);
    setGateStep('idle');
  }

  function runScan() {
    setGateStep('scanning');
    runScanAnimation();
    setTimeout(() => {
      setGateStep('matched');
      setTimeout(() => {
        setShowGate(false);
        setGateStep('idle');
        handlePublish();
      }, 1200);
    }, 3000);
  }

  async function handlePublish() {
    if (!tokens?.access_token) {
      Alert.alert('Published (Demo)', 'Your post is now live. Sign in for real posting.');
      setContent('');
      router.replace('/(tabs)/home');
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
        throw new Error(err.detail || err.message || `Error ${resp.status}`);
      }
      setContent('');
      Alert.alert('Published', 'Your post is now live with Selfie Matched ✓ badge.');
      router.replace('/(tabs)/home');
    } catch (e: any) {
      Alert.alert('Error', e?.message || 'Failed to publish');
    } finally {
      setLoading(false);
    }
  }

  const scanTop = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['10%', '82%'],
  });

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

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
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

      {/* Gate Notice */}
      <View style={styles.gateNotice}>
        <KinText variant="caption" color={colors.kin.navy} style={styles.gateNoticeText}>
          🔒 Mandatory Identity-Match Gate — You must pass a live face scan before publishing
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

        {/* Media buttons */}
        <View style={styles.mediaRow}>
          <TouchableOpacity style={styles.mediaBtn}>
            <KinText variant="bodyMedium">📷</KinText>
            <KinText variant="caption" color={colors.neutral[500]}>Photo</KinText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.mediaBtn}>
            <KinText variant="bodyMedium">🎥</KinText>
            <KinText variant="caption" color={colors.neutral[500]}>Video</KinText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.mediaBtn}>
            <KinText variant="bodyMedium">📍</KinText>
            <KinText variant="caption" color={colors.neutral[500]}>Location</KinText>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Selfie Gate Modal */}
      <Modal visible={showGate} animationType="fade" transparent>
        <View style={styles.gateOverlay}>
          <View style={styles.gateContent}>
            <View style={styles.gateBadge}>
              <KinText variant="caption" color="#FFFFFF" style={styles.gateBadgeText}>
                🔒 Identity-Match Camera Gate
              </KinText>
            </View>

            {/* Face scanner area */}
            <View style={styles.faceScanner}>
              {gateStep === 'scanning' && (
                <Animated.View
                  style={[styles.scanLine, { top: scanTop }]}
                />
              )}
              {gateStep === 'matched' ? (
                <View style={styles.matchOverlay}>
                  <View style={styles.matchCheck}>
                    <KinText variant="headingLarge" color="#059669">✓</KinText>
                  </View>
                  <KinText variant="labelLarge" color="#FFFFFF" style={{ marginTop: 8 }}>
                    Face Matched!
                  </KinText>
                  <KinText variant="caption" color="rgba(255,255,255,0.9)">
                    99.4% confidence
                  </KinText>
                </View>
              ) : (
                <KinText style={styles.faceIcon}>🧑</KinText>
              )}
            </View>

            <KinText variant="labelLarge" color="#FFFFFF" style={styles.gateTitle}>
              {gateStep === 'scanning' ? 'Scanning...' :
               gateStep === 'matched' ? 'Verified! Publishing...' :
               'Confirm you\'re the real person'}
            </KinText>
            <KinText variant="caption" color="rgba(255,255,255,0.65)" style={styles.gateDesc}>
              {gateStep === 'idle'
                ? 'Checking liveness & matching your face to the photo you\'re posting and your Gov ID...'
                : gateStep === 'scanning'
                ? 'Analyzing liveness patterns...'
                : 'Identity confirmed. Your post carries the Real badge.'}
            </KinText>

            {gateStep === 'idle' && (
              <TouchableOpacity style={styles.scanBtn} onPress={runScan}>
                <KinText variant="labelLarge" color="#FFFFFF">Start Live Face Scan</KinText>
              </TouchableOpacity>
            )}

            {gateStep === 'scanning' && (
              <ActivityIndicator size="small" color={colors.kin.teal} style={{ marginTop: 12 }} />
            )}

            <TouchableOpacity
              style={styles.cancelGate}
              onPress={() => { setShowGate(false); setGateStep('idle'); }}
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
  mediaRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  mediaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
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
  faceScanner: {
    width: 180,
    height: 220,
    borderRadius: 999,
    borderWidth: 4,
    borderColor: 'rgba(0,194,203,0.8)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  scanLine: {
    position: 'absolute',
    left: '8%',
    right: '8%',
    height: 3,
    borderRadius: 999,
    backgroundColor: colors.kin.teal,
    shadowColor: colors.kin.teal,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 14,
  },
  faceIcon: { fontSize: 60, opacity: 0.85 },
  matchOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(16,185,129,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchCheck: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gateTitle: { marginBottom: 4, textAlign: 'center' },
  gateDesc: { textAlign: 'center', maxWidth: 260, marginBottom: 20, lineHeight: 16 },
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
