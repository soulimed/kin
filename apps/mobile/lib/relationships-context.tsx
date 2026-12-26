import React, { createContext, useContext, useCallback } from 'react';
import { useAuth } from './auth-context';

const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export interface UserSummary {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
}

export interface FollowEntry {
  user: UserSummary;
  followed_at: string;
}

export interface FollowRequestEntry {
  id: string;
  requester?: UserSummary;
  target?: UserSummary;
  created_at: string;
}

export interface RelationshipState {
  is_following: boolean;
  is_followed_by: boolean;
  has_pending_request: boolean;
  is_blocked: boolean;
  is_blocked_by: boolean;
}

export interface PublicProfile {
  id: string;
  username: string;
  display_name: string;
  bio: string | null;
  avatar_url: string | null;
  is_private: boolean;
  follower_count: number;
  following_count: number;
  relationship: RelationshipState;
  access_level: 'full' | 'limited' | 'denied';
}

export interface BlockedUserEntry {
  user: UserSummary;
  blocked_at: string;
}

interface RelationshipsContextValue {
  getUserProfile: (userId: string) => Promise<PublicProfile>;
  followUser: (userId: string) => Promise<{ status: string; follow_request_id?: string }>;
  unfollowUser: (userId: string) => Promise<void>;
  removeFollower: (userId: string, followerId: string) => Promise<void>;
  getFollowers: (userId: string) => Promise<FollowEntry[]>;
  getFollowing: (userId: string) => Promise<FollowEntry[]>;
  getIncomingRequests: () => Promise<FollowRequestEntry[]>;
  getOutgoingRequests: () => Promise<FollowRequestEntry[]>;
  acceptFollowRequest: (requestId: string) => Promise<void>;
  denyFollowRequest: (requestId: string) => Promise<void>;
  withdrawFollowRequest: (requestId: string) => Promise<void>;
  blockUser: (userId: string) => Promise<void>;
  unblockUser: (userId: string) => Promise<void>;
  getBlockedUsers: () => Promise<BlockedUserEntry[]>;
  getPrivacySettings: () => Promise<{ is_private: boolean }>;
  updatePrivacySettings: (isPrivate: boolean) => Promise<{ is_private: boolean }>;
}

const RelationshipsContext = createContext<RelationshipsContextValue | null>(null);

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

export function RelationshipsProvider({ children }: { children: React.ReactNode }) {
  const { tokens } = useAuth();

  const authHeaders = useCallback((): Record<string, string> => {
    if (!tokens?.access_token) return {};
    return {
      Authorization: `Bearer ${tokens.access_token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
  }, [tokens]);

  const apiFetch = useCallback(
    async (path: string, options: RequestInit = {}) => {
      const res = await fetch(`${API_BASE}/relationships${path}`, {
        ...options,
        headers: { ...authHeaders(), ...options.headers },
      });
      const body = await res.json();
      if (!res.ok) throw new Error(extractErrorMessage(body));
      return body;
    },
    [authHeaders],
  );

  const getUserProfile = useCallback(
    (userId: string) => apiFetch(`/users/${userId}/profile`),
    [apiFetch],
  );

  const followUser = useCallback(
    (userId: string) => apiFetch(`/users/${userId}/follow`, { method: 'POST' }),
    [apiFetch],
  );

  const unfollowUser = useCallback(
    (userId: string) => apiFetch(`/users/${userId}/follow`, { method: 'DELETE' }),
    [apiFetch],
  );

  const removeFollower = useCallback(
    (userId: string, followerId: string) =>
      apiFetch(`/users/${userId}/followers/${followerId}`, { method: 'DELETE' }),
    [apiFetch],
  );

  const getFollowers = useCallback(
    (userId: string) => apiFetch(`/users/${userId}/followers`),
    [apiFetch],
  );

  const getFollowing = useCallback(
    (userId: string) => apiFetch(`/users/${userId}/following`),
    [apiFetch],
  );

  const getIncomingRequests = useCallback(
    () => apiFetch('/follow-requests/incoming'),
    [apiFetch],
  );

  const getOutgoingRequests = useCallback(
    () => apiFetch('/follow-requests/outgoing'),
    [apiFetch],
  );

  const acceptFollowRequest = useCallback(
    (requestId: string) =>
      apiFetch(`/follow-requests/${requestId}/accept`, { method: 'POST' }),
    [apiFetch],
  );

  const denyFollowRequest = useCallback(
    (requestId: string) =>
      apiFetch(`/follow-requests/${requestId}/deny`, { method: 'POST' }),
    [apiFetch],
  );

  const withdrawFollowRequest = useCallback(
    (requestId: string) =>
      apiFetch(`/follow-requests/${requestId}`, { method: 'DELETE' }),
    [apiFetch],
  );

  const blockUser = useCallback(
    (userId: string) => apiFetch(`/users/${userId}/block`, { method: 'POST' }),
    [apiFetch],
  );

  const unblockUser = useCallback(
    (userId: string) => apiFetch(`/users/${userId}/block`, { method: 'DELETE' }),
    [apiFetch],
  );

  const getBlockedUsers = useCallback(() => apiFetch('/blocked-users'), [apiFetch]);

  const getPrivacySettings = useCallback(
    () => apiFetch('/settings/privacy'),
    [apiFetch],
  );

  const updatePrivacySettings = useCallback(
    (isPrivate: boolean) =>
      apiFetch('/settings/privacy', {
        method: 'PATCH',
        body: JSON.stringify({ is_private: isPrivate }),
      }),
    [apiFetch],
  );

  return (
    <RelationshipsContext.Provider
      value={{
        getUserProfile,
        followUser,
        unfollowUser,
        removeFollower,
        getFollowers,
        getFollowing,
        getIncomingRequests,
        getOutgoingRequests,
        acceptFollowRequest,
        denyFollowRequest,
        withdrawFollowRequest,
        blockUser,
        unblockUser,
        getBlockedUsers,
        getPrivacySettings,
        updatePrivacySettings,
      }}
    >
      {children}
    </RelationshipsContext.Provider>
  );
}

export function useRelationships(): RelationshipsContextValue {
  const ctx = useContext(RelationshipsContext);
  if (!ctx)
    throw new Error('useRelationships must be used within a RelationshipsProvider');
  return ctx;
}
