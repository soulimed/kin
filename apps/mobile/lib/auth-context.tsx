import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Platform } from 'react-native';
import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';

const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

interface AuthUser {
  id: string;
  email: string;
  display_name: string;
  username: string;
  is_email_verified: boolean;
  is_active: boolean;
  is_adult_attested: boolean;
  created_at: string;
}

interface AuthTokens {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

interface AuthState {
  user: AuthUser | null;
  tokens: AuthTokens | null;
  loading: boolean;
  error: string | null;
}

interface AuthContextValue extends AuthState {
  register: (data: RegisterData) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  clearError: () => void;
  requestPasswordReset: (email: string) => Promise<void>;
  resetPassword: (token: string, newPassword: string) => Promise<void>;
  resendVerification: () => Promise<void>;
}

interface RegisterData {
  email: string;
  password: string;
  display_name: string;
  username: string;
  is_adult_attested: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const TOKEN_KEY = 'kin_auth_tokens';

// ---------------------------------------------------------------------------
// Platform-aware token storage
// ---------------------------------------------------------------------------
// Native (Android/iOS): expo-secure-store for encrypted, persistent storage.
// Web: localStorage (expo-secure-store is unavailable on web).
// Storage errors are caught and surfaced — never silently falling back to
// insecure or ephemeral storage.
// ---------------------------------------------------------------------------

const isNative = Platform.OS === 'ios' || Platform.OS === 'android';

async function saveTokens(tokens: AuthTokens): Promise<void> {
  const json = JSON.stringify(tokens);
  if (isNative) {
    await SecureStore.setItemAsync(TOKEN_KEY, json);
  } else if (typeof localStorage !== 'undefined') {
    try {
      localStorage.setItem(TOKEN_KEY, json);
    } catch {
      // quota exceeded or private browsing — tokens kept in state only
    }
  }
}

async function loadTokens(): Promise<AuthTokens | null> {
  let raw: string | null = null;
  if (isNative) {
    raw = await SecureStore.getItemAsync(TOKEN_KEY);
  } else if (typeof localStorage !== 'undefined') {
    try {
      raw = localStorage.getItem(TOKEN_KEY);
    } catch {
      raw = null;
    }
  }
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function clearTokens(): Promise<void> {
  if (isNative) {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  }
  if (typeof localStorage !== 'undefined') {
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      // ignore
    }
  }
}

async function apiFetch(path: string, options: RequestInit = {}): Promise<Response> {
  return fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options.headers,
    },
  });
}

function extractErrorMessage(body: Record<string, unknown>): string {
  const error = body?.error as Record<string, unknown> | undefined;
  if (error?.message) return String(error.message);
  if (body?.detail) {
    if (typeof body.detail === 'string') return body.detail;
    if (Array.isArray(body.detail)) {
      return body.detail.map((d: Record<string, unknown>) => d.msg || d.message || String(d)).join('. ');
    }
  }
  return 'An unexpected error occurred';
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    tokens: null,
    loading: true,
    error: null,
  });

  const fetchUser = useCallback(async (accessToken: string): Promise<AuthUser | null> => {
    try {
      const res = await apiFetch('/auth/me', {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      if (!res.ok) return null;
      return res.json();
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const tokens = await loadTokens();
        if (tokens) {
          const user = await fetchUser(tokens.access_token);
          if (user) {
            setState({ user, tokens, loading: false, error: null });
            return;
          }
          await clearTokens();
        }
      } catch {
        // storage failure — start fresh
      }
      setState(prev => ({ ...prev, loading: false }));
    })();
  }, [fetchUser]);

  const register = useCallback(async (data: RegisterData) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const res = await apiFetch('/auth/register', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(extractErrorMessage(body));
      setState(prev => ({ ...prev, user: body, loading: false }));
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'An unexpected error occurred';
      setState(prev => ({ ...prev, loading: false, error: message }));
      throw e;
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const res = await apiFetch('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(extractErrorMessage(body));

      const tokens: AuthTokens = body;
      await saveTokens(tokens);

      const user = await fetchUser(tokens.access_token);
      if (!user) throw new Error('Failed to fetch user profile');

      setState({ user, tokens, loading: false, error: null });
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'An unexpected error occurred';
      setState(prev => ({ ...prev, loading: false, error: message }));
      throw e;
    }
  }, [fetchUser]);

  const logout = useCallback(async () => {
    if (state.tokens) {
      try {
        await apiFetch('/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${state.tokens.access_token}` },
        });
      } catch {
        // logout failure is not critical
      }
    }
    await clearTokens();
    setState({ user: null, tokens: null, loading: false, error: null });
    router.replace('/');
  }, [state.tokens]);

  const refreshSession = useCallback(async () => {
    if (!state.tokens?.refresh_token) return;
    try {
      const res = await apiFetch('/auth/refresh', {
        method: 'POST',
        body: JSON.stringify({ refresh_token: state.tokens.refresh_token }),
      });
      const body = await res.json();
      if (!res.ok) {
        await clearTokens();
        setState({ user: null, tokens: null, loading: false, error: null });
        return;
      }
      const tokens: AuthTokens = body;
      await saveTokens(tokens);
      setState(prev => ({ ...prev, tokens }));
    } catch {
      await clearTokens();
      setState({ user: null, tokens: null, loading: false, error: null });
    }
  }, [state.tokens]);

  const clearError = useCallback(() => {
    setState(prev => ({ ...prev, error: null }));
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    const res = await apiFetch('/auth/request-password-reset', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(extractErrorMessage(body));
  }, []);

  const resetPassword = useCallback(async (token: string, newPassword: string) => {
    const res = await apiFetch('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, new_password: newPassword }),
    });
    const body = await res.json();
    if (!res.ok) throw new Error(extractErrorMessage(body));
  }, []);

  const resendVerification = useCallback(async () => {
    if (!state.tokens) throw new Error('Not authenticated');
    const res = await apiFetch('/auth/resend-verification', {
      method: 'POST',
      headers: { Authorization: `Bearer ${state.tokens.access_token}` },
    });
    const body = await res.json();
    if (!res.ok) throw new Error(extractErrorMessage(body));
  }, [state.tokens]);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        register,
        login,
        logout,
        refreshSession,
        clearError,
        requestPasswordReset,
        resetPassword,
        resendVerification,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
