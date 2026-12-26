
/** DEV/TEST FIXTURES ONLY — not imported by production screens. */
import type { User, Post, NotificationItem } from '@kin/shared';

export const MOCK_CURRENT_USER: User = {
  id: 'user-1',
  displayName: 'Amine Ben Salah',
  username: 'amine_bs',
  bio: 'Building the future of Tunisian tech \ud83c\uddf9\ud83c\uddf3',
  followerCount: 248,
  followingCount: 132,
  isVerified: true,
  createdAt: '2026-01-15T10:00:00Z',
};

export const MOCK_USERS: User[] = [
  MOCK_CURRENT_USER,
  {
    id: 'user-2',
    displayName: 'Yasmine Trabelsi',
    username: 'yasmine_t',
    bio: 'Designer & caf\u00e9 lover \u2615',
    followerCount: 512,
    followingCount: 201,
    isVerified: false,
    createdAt: '2026-02-20T14:30:00Z',
  },
  {
    id: 'user-3',
    displayName: 'Mehdi Khelifi',
    username: 'mehdi_k',
    bio: 'Photography | Tunis',
    followerCount: 1024,
    followingCount: 88,
    isVerified: true,
    createdAt: '2026-03-01T09:00:00Z',
  },
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'post-1',
    authorId: 'user-2',
    author: { id: 'user-2', displayName: 'Yasmine Trabelsi', username: 'yasmine_t', isVerified: false },
    content: 'Just discovered the most beautiful caf\u00e9 in Sidi Bou Said. The view is incredible! \ud83c\udfde\ufe0f',
    likeCount: 42,
    commentCount: 7,
    shareCount: 3,
    isLiked: false,
    createdAt: '2026-12-25T10:30:00Z',
  },
  {
    id: 'post-2',
    authorId: 'user-3',
    author: { id: 'user-3', displayName: 'Mehdi Khelifi', username: 'mehdi_k', isVerified: true },
    content: 'Golden hour at Carthage ruins. Some places never get old. \ud83d\udcf8',
    likeCount: 128,
    commentCount: 15,
    shareCount: 22,
    isLiked: true,
    createdAt: '2026-12-24T17:45:00Z',
  },
  {
    id: 'post-3',
    authorId: 'user-1',
    author: { id: 'user-1', displayName: 'Amine Ben Salah', username: 'amine_bs', isVerified: true },
    content: 'Excited to be part of building something meaningful for Tunisia. Privacy-first, people-first. \ud83c\uddf9\ud83c\uddf3\u2728',
    likeCount: 86,
    commentCount: 12,
    shareCount: 8,
    isLiked: false,
    createdAt: '2026-12-23T14:00:00Z',
  },
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'like',
    actorName: 'Yasmine Trabelsi',
    message: 'liked your post',
    read: false,
    createdAt: '2026-12-25T12:00:00Z',
  },
  {
    id: 'notif-2',
    type: 'follow',
    actorName: 'Mehdi Khelifi',
    message: 'started following you',
    read: false,
    createdAt: '2026-12-25T11:30:00Z',
  },
  {
    id: 'notif-3',
    type: 'comment',
    actorName: 'Sara Mansour',
    message: 'commented on your post',
    read: true,
    createdAt: '2026-12-24T16:00:00Z',
  },
  {
    id: 'notif-4',
    type: 'system',
    actorName: 'KIN',
    message: 'Welcome to KIN! This is a non-production prototype.',
    read: true,
    createdAt: '2026-12-23T10:00:00Z',
  },
];
