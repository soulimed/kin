import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, colors } from '@kin/design-system';

interface LiveStream {
  id: string;
  host: string;
  avatar: string;
  title: string;
  sub: string;
  viewers: string;
}

const STREAMS: LiveStream[] = [
  {
    id: 'live-1',
    host: 'Lina Benali',
    avatar: 'https://placehold.co/200x200/7B2CBF/FFFFFF?text=Lina',
    title: 'Community Q&A: Building Closer Cities 🌍',
    sub: 'Zero bots • 100% ID-verified viewers',
    viewers: '1,284',
  },
  {
    id: 'live-2',
    host: 'Karim Mansour',
    avatar: 'https://placehold.co/200x200/FF7A59/FFFFFF?text=Karim',
    title: 'Late-Night Acoustic Jam Session 🎸',
    sub: 'Verified musician • Live requests open',
    viewers: '892',
  },
];

const MOCK_CHAT = [
  { id: 'c1', user: 'Omar K.', color: '#00C2CB', text: 'Love that everyone here is actually real!' },
  { id: 'c2', user: 'Maya R.', color: '#FF7A59', text: 'Greetings from Tunis! Amazing initiative 🙌' },
  { id: 'c3', user: 'Sami T.', color: '#C4B5FD', text: "Can't wait for the local meetup this Saturday." },
];

export default function LiveScreen() {
  const router = useRouter();
  const [currentStream, setCurrentStream] = useState(0);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState(MOCK_CHAT);

  const stream = STREAMS[currentStream];

  function sendChat() {
    const text = chatInput.trim();
    if (!text) return;
    setChatMessages(prev => [...prev, {
      id: `c-${Date.now()}`,
      user: 'You',
      color: '#7B2CBF',
      text,
    }]);
    setChatInput('');
  }

  return (
    <View style={styles.container}>
      {/* Full-bleed background */}
      <View style={[styles.bgGradient, currentStream === 0 ? styles.bg1 : styles.bg2]} />
      <View style={styles.bgOverlay} />

      <SafeAreaView style={styles.inner} edges={['top']}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <View style={styles.hostPill}>
            <Image source={{ uri: stream.avatar }} style={styles.hostAvatar} />
            <View>
              <View style={styles.hostNameRow}>
                <KinText variant="caption" color="#FFFFFF" style={styles.hostName}>
                  {stream.host}
                </KinText>
                <View style={styles.verifiedDot}>
                  <KinText variant="caption" color="#FFFFFF" style={styles.vText}>✓</KinText>
                </View>
              </View>
              <View style={styles.viewerRow}>
                <View style={styles.liveDot} />
                <KinText variant="caption" color="rgba(255,255,255,0.8)" style={{ fontSize: 10 }}>
                  {stream.viewers} watching
                </KinText>
              </View>
            </View>
          </View>

          <View style={styles.switchRow}>
            {STREAMS.map((s, i) => (
              <TouchableOpacity
                key={s.id}
                style={[styles.switchBtn, i === currentStream ? styles.switchActive : styles.switchInactive]}
                onPress={() => setCurrentStream(i)}
              >
                <KinText
                  variant="caption"
                  color={i === currentStream ? colors.kin.navy : '#FFFFFF'}
                  style={styles.switchText}
                >
                  {i === 0 ? 'Q&A' : 'Music Jam'}
                </KinText>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
              <KinText variant="bodyMedium" color="#FFFFFF">✕</KinText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Verified badge */}
        <View style={styles.verifiedBanner}>
          <KinText variant="caption" color="#FFFFFF" style={styles.verifiedBannerText}>
            🛡️ Verified Host • Gov ID & Live Selfie Matched
          </KinText>
        </View>

        {/* Center content */}
        <View style={styles.centerContent}>
          <Image source={{ uri: stream.avatar }} style={styles.centerAvatar} />
          <KinText variant="headingMedium" color="#FFFFFF" style={styles.streamTitle}>
            {stream.title}
          </KinText>
          <KinText variant="caption" color="rgba(255,255,255,0.7)" style={styles.streamSub}>
            {stream.sub}
          </KinText>
        </View>

        {/* Honest architecture notice */}
        <View style={styles.honestNote}>
          <KinText variant="caption" color="rgba(255,255,255,0.5)" style={styles.honestText}>
            ⚠️ Live streaming requires a provider (e.g. Agora, Mux). This screen shows the designed UX — real-time
            video will work once a streaming provider is integrated.
          </KinText>
        </View>

        {/* Chat overlay */}
        <View style={styles.chatSection}>
          <ScrollView style={styles.chatScroll} contentContainerStyle={styles.chatContent}>
            {chatMessages.map(msg => (
              <View key={msg.id} style={styles.chatBubble}>
                <KinText variant="caption" color={msg.color} style={styles.chatUser}>
                  {msg.user} ✓
                </KinText>
                <KinText variant="caption" color="#FFFFFF"> {msg.text}</KinText>
              </View>
            ))}
          </ScrollView>

          <View style={styles.chatInputRow}>
            <View style={styles.chatInputWrap}>
              <TextInput
                style={styles.chatInput}
                placeholder="Say something real..."
                placeholderTextColor="rgba(255,255,255,0.5)"
                value={chatInput}
                onChangeText={setChatInput}
                onSubmitEditing={sendChat}
                returnKeyType="send"
              />
              <TouchableOpacity onPress={sendChat}>
                <KinText variant="labelLarge" color={colors.kin.teal}>Send</KinText>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.giftBtn}>
              <KinText variant="bodyMedium">🎁</KinText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.heartBtn}>
              <KinText variant="bodyMedium" color="#FFFFFF">♥</KinText>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.kin.navy },
  bgGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  bg1: {
    backgroundColor: '#3A7BD5',
  },
  bg2: {
    backgroundColor: '#D63384',
  },
  bgOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  inner: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 14,
    paddingTop: 8,
  },
  hostPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 999,
    paddingLeft: 4,
    paddingRight: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  hostAvatar: { width: 32, height: 32, borderRadius: 16 },
  hostNameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  hostName: { fontSize: 12, fontWeight: '700' },
  verifiedDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vText: { fontSize: 8, fontWeight: '700', lineHeight: 10 },
  viewerRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#DC2626',
  },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  switchBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  switchActive: { backgroundColor: '#FFFFFF' },
  switchInactive: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  switchText: { fontSize: 10, fontWeight: '700' },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  verifiedBanner: {
    alignSelf: 'flex-start',
    marginLeft: 14,
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: 'rgba(16,185,129,0.9)',
  },
  verifiedBannerText: { fontSize: 10, fontWeight: '600' },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 60,
  },
  centerAvatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.4)',
    marginBottom: 12,
  },
  streamTitle: { textAlign: 'center', textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
  streamSub: { marginTop: 4, textAlign: 'center' },
  honestNote: {
    marginHorizontal: 14,
    padding: 10,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  honestText: { fontSize: 10, lineHeight: 14, textAlign: 'center' },
  chatSection: {
    paddingHorizontal: 14,
    paddingBottom: 10,
    paddingTop: 10,
  },
  chatScroll: { maxHeight: 120, marginBottom: 8 },
  chatContent: { gap: 6 },
  chatBubble: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chatUser: { fontWeight: '700', fontSize: 11 },
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chatInputWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chatInput: {
    flex: 1,
    fontSize: 12,
    color: '#FFFFFF',
  },
  giftBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(251,191,36,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.kin.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
