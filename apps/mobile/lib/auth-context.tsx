import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Platform } from 'react-native';
import { router } from 'expo-router';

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

let _memoryTokens: string | null = null;

async function saveTokens(tokens: AuthTokens): Promise<void> {
  const json = JSON.stringify(tokens);
  _memoryTokens = json;
  try {
    if (Platform.OS === 'web') {
      localStorage.setItem(TOKEN_KEY, json);
    } else {
      try {
        const SecureStore = require('expo-secure-store');
        await SecureStore.setItemAsync(TOKEN_KEY, json);
      } catch {
        // expo-secure-store not installed — tokens kept in memory only
      }
    }
  } catch {
    // Storage not available
  }
}

async function loadTokens(): Promise<AuthTokens | null> {
  try {
    let raw: string | null = null;
    if (Platform.OS === 'web') {
      raw = localStorage.getItem(TOKEN_KEY);
    } else {
      try {
        const SecureStore = require('expo-secure-store');
        raw = await SecureStore.getItemAsync(TOKEN_KEY);
      } catch {
        raw = _memoryTokens;
      }
    }
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function clearTokens(): Promise<void> {
  _memoryTokens = null;
  try {
    if (Platform.OS === 'web') {
      localStorage.removeItem(TOKEN_KEY);
    } else {
      try {
        const SecureStore = require('expo-secure-store');
        await SecureStore.deleteItemAsync(TOKEN_KEY);
      } catch {
        // not installed
      }
    }
  } catch {
    // ignore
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

function extractErrorMessage(body: any): string {
  if (body?.error?.message) return body.error.message;
  if (body?.detail) {
    if (typeof body.detail === 'string') return body.detail;
    if (Array.isArray(body.detail)) {
      return body.detail.map((d: any) => d.msg || d.message || String(d)).join('. ');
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
    const res = await apiFetch('/auth/me', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    if (!res.ok) return null;
    return res.json();
  }, []);

  useEffect(() => {
    (async () => {
      const tokens = await loadTokens();
      if (tokens) {
        const user = await fetchUser(tokens.access_token);
        if (user) {
          setState({ user, tokens, loading: false, error: null });
          return;
        }
        await clearTokens();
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
    } catch (e: any) {
      setState(prev => ({ ...prev, loading: false, error: e.message }));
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
    } catch (e: any) {
      setState(prev => ({ ...prev, loading: false, error: e.message }));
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
