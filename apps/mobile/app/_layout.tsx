import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NonProductionBanner } from '@kin/design-system';
import { ThemeProvider } from '../lib/theme-context';
import { AuthProvider } from '../lib/auth-context';
import { ProfileProvider } from '../lib/profile-context';
import { RelationshipsProvider } from '../lib/relationships-context';
import { ErrorBoundary } from '../components/ErrorBoundary';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <ProfileProvider>
            <RelationshipsProvider>
            <ErrorBoundary>
              <View style={styles.container}>
                <NonProductionBanner />
                <View style={styles.content}>
                  <Stack
                    screenOptions={{
                      headerShown: false,
                      contentStyle: { backgroundColor: '#FFFFFF' },
                    }}
                  />
                </View>
              </View>
              <StatusBar style="auto" />
            </ErrorBoundary>
            </RelationshipsProvider>
          </ProfileProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1 },
});
