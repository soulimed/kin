import React, { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Platform, View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { NonProductionBanner } from '@kin/design-system';
import { ThemeProvider } from '../lib/theme-context';
import { LocaleProvider, useLocale } from '../lib/locale-context';
import { applyAppLayout } from '../lib/locale-layout';
import { AuthProvider } from '../lib/auth-context';
import { ProfileProvider } from '../lib/profile-context';
import { RelationshipsProvider } from '../lib/relationships-context';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { BrandSplash } from '../components/BrandSplash';

void SplashScreen.preventAutoHideAsync();

const MIN_SPLASH_MS = 1800;

function fillWebViewport() {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;
  const html = document.documentElement;
  const body = document.body;
  const root = document.getElementById('root');
  html.style.height = '100%';
  body.style.height = '100%';
  body.style.margin = '0';
  if (root) {
    root.style.height = '100%';
    root.style.minHeight = '100%';
  }
}

function AppLayout({ children }: { children: React.ReactNode }) {
  const { locale } = useLocale();

  useEffect(() => {
    applyAppLayout(locale);
  }, [locale]);

  useEffect(() => {
    fillWebViewport();
  }, []);

  return <>{children}</>;
}

function SplashGate({ children }: { children: React.ReactNode }) {
  const { ready } = useLocale();
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);
  const splashDone = ready && minTimeElapsed;

  useEffect(() => {
    const timer = setTimeout(() => setMinTimeElapsed(true), MIN_SPLASH_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!splashDone) return;
    void SplashScreen.hideAsync();
  }, [splashDone]);

  return (
    <View style={styles.container}>
      {children}
      {splashDone ? null : <BrandSplash />}
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LocaleProvider>
        <AppLayout>
        <SplashGate>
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
        </SplashGate>
        </AppLayout>
        </LocaleProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, width: '100%', height: '100%' },
  content: { flex: 1, width: '100%' },
});
