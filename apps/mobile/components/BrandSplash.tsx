import React from 'react';
import { Image, Platform, StyleSheet, View } from 'react-native';
import { KIN_LOGO_URI } from '../assets/logo-data';

export function BrandSplash() {
  return (
    <View style={styles.screen} accessibilityLabel="KIN">
      <Image
        source={{ uri: KIN_LOGO_URI }}
        style={styles.logo}
        resizeMode="contain"
        accessibilityLabel="KIN logo"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    position: Platform.OS === 'web' ? 'fixed' : 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    zIndex: 20,
  },
  logo: {
    width: 180,
    height: 188,
  },
});
