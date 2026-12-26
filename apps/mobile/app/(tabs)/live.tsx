import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { KinText, colors } from '@kin/design-system';

export default function LiveScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.inner} edges={['top']}>
        <View style={styles.topBar}>
          <KinText variant="headingSmall" color="#FFFFFF">Kin Live</KinText>
          <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
            <KinText variant="bodyMedium" color="#FFFFFF">✕</KinText>
          </TouchableOpacity>
        </View>

        <View style={styles.center}>
          <KinText variant="headingMedium" color="#FFFFFF" style={{ textAlign: 'center' }}>
            Live streaming unavailable
          </KinText>
          <KinText
            variant="bodyMedium"
            color="rgba(255,255,255,0.75)"
            style={styles.msg}
          >
            No streams or viewer counts are shown. Live video requires an approved
            streaming provider (for example Agora or Mux). Until then, this screen
            stays unavailable — it does not invent hosts or chat.
          </KinText>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.kin.navy },
  inner: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 8,
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  msg: { marginTop: 12, textAlign: 'center', lineHeight: 20 },
});
