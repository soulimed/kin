import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KinText, colors } from '@kin/design-system';

export default function LiveScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <KinText variant="caption" color="#FFFFFF">
            🔒 Streaming Provider Required
          </KinText>
        </View>
        <KinText variant="displaySmall" style={styles.emoji}>📺</KinText>
        <KinText variant="headingMedium" color="#FFFFFF">
          Kin Live
        </KinText>
        <KinText variant="bodyMedium" style={styles.desc}>
          Vertical live streaming with real-time verified chat.{'\n'}
          Zero bots — 100% ID-verified viewers.
        </KinText>
        <View style={styles.infoCard}>
          <KinText variant="caption" color={colors.kin.navy}>
            Live streaming requires a streaming provider integration.
            This screen will connect to the provider once configured.
          </KinText>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.kin.navy },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    marginBottom: 24,
  },
  emoji: { fontSize: 48, marginBottom: 16, color: '#FFFFFF' },
  desc: {
    textAlign: 'center',
    marginTop: 8,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 20,
  },
  infoCard: {
    marginTop: 24,
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    maxWidth: 300,
  },
});
