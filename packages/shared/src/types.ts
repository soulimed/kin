export interface User {
  id: string;
  displayName: string;
  username: string;
  avatarUrl?: string;
  bio?: string;
  followerCount: number;
  followingCount: number;
  isVerified: boolean;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  author: Pick<User, 'id' | 'displayName' | 'username' | 'avatarUrl' | 'isVerified'>;
  content: string;
  imageUrl?: string;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  isLiked: boolean;
  createdAt: string;
}

export interface FeedItem {
  type: 'post';
  data: Post;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'system';
  actorName: string;
  actorAvatar?: string;
  message: string;
  read: boolean;
  createdAt: string;
}
