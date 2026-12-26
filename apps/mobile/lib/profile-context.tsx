import React, { createContext, useContext, useState, useCallback } from 'react';
import { useAuth } from './auth-context';

const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export interface ProfileData {
  id: string;
  user_id: string;
  display_name: string;
  username: string;
  bio: string | null;
  avatar_url: string | null;
  profile_completed_at: string | null;
  is_complete: boolean;
  created_at: string;
  updated_at: string;
}

interface UsernameCheckResult {
  username: string;
  available: boolean;
  normalized: string;
}

interface ProfileContextValue {
  profile: ProfileData | null;
  loading: boolean;
  error: string | null;
  fetchProfile: () => Promise<void>;
  updateProfile: (data: { display_name?: string; username?: string; bio?: string }) => Promise<void>;
  completeProfile: (data: { display_name: string; username: string; bio?: string }) => Promise<void>;
  checkUsername: (username: string) => Promise<UsernameCheckResult>;
  clearError: () => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

function extractErrorMessage(body: Record<string, unknown>): string {
  const error = body?.error as Record<string, unknown> | undefined;
  if (error?.message) return String(error.message);
  if (body?.detail) {
    if (typeof body.detail === 'string') return body.detail;
    if (Array.isArray(body.detail)) {
      return body.detail
        .map((d: Record<string, unknown>) => d.msg || d.message || String(d))
        .join('. ');
    }
  }
  return 'An unexpected error occurred';
}

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const { tokens } = useAuth();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const authHeaders = useCallback((): Record<string, string> => {
    if (!tokens?.access_token) return {};
    return { Authorization: `Bearer ${tokens.access_token}` };
  }, [tokens]);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/profiles/me`, {
        headers: { Accept: 'application/json', ...authHeaders() },
      });
      const body = await res.json();
      if (!res.ok) throw new Error(extractErrorMessage(body));
      setProfile(body);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to load profile';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [authHeaders]);

  const updateProfile = useCallback(
    async (data: { display_name?: string; username?: string; bio?: string }) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/profiles/me`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...authHeaders() },
          body: JSON.stringify(data),
        });
        const body = await res.json();
        if (!res.ok) throw new Error(extractErrorMessage(body));
        setProfile(body);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : 'Failed to update profile';
        setError(msg);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [authHeaders],
  );

  const completeProfile = useCallback(
    async (data: { display_name: string; username: string; bio?: string }) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`${API_BASE}/profiles/me/complete`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...authHeaders() },
          body: JSON.stringify(data),
        });
        const body = await res.json();
        if (!res.ok) throw new Error(extractErrorMessage(body));
        setProfile(body);
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : 'Failed to complete profile';
        setError(msg);
        throw e;
      } finally {
        setLoading(false);
      }
    },
    [authHeaders],
  );

  const checkUsername = useCallback(
    async (username: string): Promise<UsernameCheckResult> => {
      const res = await fetch(`${API_BASE}/profiles/check-username/${encodeURIComponent(username)}`, {
        headers: { Accept: 'application/json', ...authHeaders() },
      });
      const body = await res.json();
      if (!res.ok) throw new Error(extractErrorMessage(body));
      return body;
    },
    [authHeaders],
  );

  const clearError = useCallback(() => setError(null), []);

  return (
    <ProfileContext.Provider
      value={{ profile, loading, error, fetchProfile, updateProfile, completeProfile, checkUsername, clearError }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within a ProfileProvider');
  return ctx;
}
