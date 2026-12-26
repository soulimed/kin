import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { KinText, KinAvatar, KinCard, KinBadge, colors, spacing } from '@kin/design-system';
import type { Post } from '@kin/shared';

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <KinCard variant="flat" padding="lg" style={styles.card}>
      <View style={styles.header}>
        <KinAvatar name={post.author.displayName} size="md" />
        <View style={styles.authorInfo}>
          <View style={styles.nameRow}>
            <KinText variant="labelLarge" color={colors.neutral[900]}>
              {post.author.displayName}
            </KinText>
            {post.author.isVerified && <KinBadge label="\u2713" variant="primary" />}
          </View>
          <KinText variant="caption" color={colors.neutral[400]}>
            @{post.author.username}
          </KinText>
        </View>
      </View>

      <KinText variant="bodyMedium" color={colors.neutral[800]} style={styles.content}>
        {post.content}
      </KinText>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.action}>
          <KinText variant="caption" color={post.isLiked ? colors.semantic.error : colors.neutral[400]}>
            {post.isLiked ? '\u2764\ufe0f' : '\u2661'} {post.likeCount}
          </KinText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action}>
          <KinText variant="caption" color={colors.neutral[400]}>
            \ud83d\udcac {post.commentCount}
          </KinText>
        </TouchableOpacity>
        <TouchableOpacity style={styles.action}>
          <KinText variant="caption" color={colors.neutral[400]}>
            \u21aa {post.shareCount}
          </KinText>
        </TouchableOpacity>
      </View>
    </KinCard>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 1,
    borderRadius: 0,
    backgroundColor: '#FFFFFF',
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  authorInfo: { marginLeft: spacing.md, flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  content: { marginBottom: spacing.md },
  actions: { flexDirection: 'row', gap: spacing['2xl'] },
  action: { flexDirection: 'row', alignItems: 'center' },
});
