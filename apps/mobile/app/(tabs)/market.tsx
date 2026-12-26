import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KinText, colors } from '@kin/design-system';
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

interface ProviderStatus {
  available: boolean;
  provider: string | null;
  message: string;
  can_create_paid_orders: boolean;
}

export default function MarketScreen() {
  const { tokens } = useAuth();
  const [loading, setLoading] = useState(true);
  const [provider, setProvider] = useState<ProviderStatus | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    if (!tokens?.access_token) {
      setProvider(null);
      setLoading(false);
      return;
    }
    try {
      const resp = await fetch(`${API_BASE}/payments/provider`, {
        headers: { Authorization: `Bearer ${tokens.access_token}` },
      });
      if (!resp.ok) throw new Error(`Error ${resp.status}`);
      setProvider(await resp.json());
    } catch (e: any) {
      setError(e?.message || 'Could not load payment status');
      setProvider({
        available: false,
        provider: null,
        message: 'Payment / escrow unavailable.',
        can_create_paid_orders: false,
      });
    } finally {
      setLoading(false);
    }
  }, [tokens?.access_token]);

  useEffect(() => { load(); }, [load]);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <KinText variant="headingMedium" color={colors.kin.navy}>Kin Marketplace</KinText>
        <KinText variant="caption" color={colors.neutral[500]}>
          Escrow requires a licensed payment provider
        </KinText>
      </View>

      <View style={styles.body}>
        {loading ? (
          <ActivityIndicator size="large" color={colors.kin.teal} />
        ) : (
          <View style={styles.card}>
            <KinText variant="headingSmall" color={colors.kin.navy} style={{ marginBottom: 8 }}>
              Marketplace unavailable
            </KinText>
            <KinText variant="bodyMedium" color={colors.neutral[600]} style={styles.msg}>
              {provider?.message
                || error
                || 'No catalog, sellers, or transactions are shown without a real payment provider.'}
            </KinText>
            <KinText variant="caption" color={colors.neutral[500]} style={{ marginTop: 12 }}>
              Provider available: {provider?.available ? 'yes' : 'no'}
              {'\n'}
              Can create paid orders: {provider?.can_create_paid_orders ? 'yes' : 'no'}
            </KinText>
            <TouchableOpacity style={styles.retry} onPress={load}>
              <KinText variant="labelLarge" color="#FFFFFF">Refresh status</KinText>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[100],
  },
  body: { flex: 1, justifyContent: 'center', padding: 24 },
  card: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  msg: { lineHeight: 20 },
  retry: {
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
    alignItems: 'center',
  },
});
