import React from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { KinText, colors } from '@kin/design-system';

export interface StoryUser {
  id: string;
  name: string;
  avatar: string;
  isLive?: boolean;
  isVerified?: boolean;
  onPress?: () => void;
}

interface StoriesBarProps {
  stories: StoryUser[];
  onAddStory?: () => void;
}

const GRADIENT_COLORS = ['#00C2CB', '#3A7BD5', '#7B2CBF', '#D63384', '#FF7A59'];

export function StoriesBar({ stories, onAddStory }: StoriesBarProps) {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* You / Add Story */}
        <TouchableOpacity style={styles.storyItem} onPress={onAddStory}>
          <View style={styles.addStoryCircle}>
            <KinText variant="headingMedium" color={colors.kin.navy}>+</KinText>
            <View style={styles.addBadge}>
              <KinText variant="caption" color="#FFFFFF" style={styles.addBadgeText}>✓</KinText>
            </View>
          </View>
          <KinText variant="caption" color={colors.neutral[600]} style={styles.storyName}>
            You
          </KinText>
        </TouchableOpacity>

        {stories.map((story) => (
          <TouchableOpacity
            key={story.id}
            style={styles.storyItem}
            onPress={story.onPress}
          >
            <View style={styles.gradientRing}>
              <View style={styles.ringInner}>
                <Image
                  source={{ uri: story.avatar }}
                  style={styles.storyAvatar}
                />
              </View>
              {story.isLive && (
                <View style={styles.liveBadge}>
                  <View style={styles.liveDot} />
                  <KinText variant="caption" color="#FFFFFF" style={styles.liveText}>
                    LIVE
                  </KinText>
                </View>
              )}
              {story.isVerified && !story.isLive && (
                <View style={styles.verifiedDot}>
                  <KinText variant="caption" color="#FFFFFF" style={styles.verifiedText}>✓</KinText>
                </View>
              )}
            </View>
            <KinText
              variant="caption"
              color={story.isLive ? colors.kin.navy : colors.neutral[700]}
              style={[styles.storyName, story.isLive && styles.storyNameBold]}
              numberOfLines={1}
            >
              {story.name}
            </KinText>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[100],
    paddingTop: 12,
    paddingBottom: 12,
  },
  scrollContent: {
    paddingHorizontal: 12,
    gap: 14,
  },
  storyItem: {
    alignItems: 'center',
    width: 64,
  },
  addStoryCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.neutral[100],
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.neutral[300],
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: colors.kin.purple,
  },
  addBadgeText: { fontSize: 9, fontWeight: '700', lineHeight: 12 },
  gradientRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    padding: 2.5,
    backgroundColor: colors.kin.teal,
    borderWidth: 0,
    overflow: 'visible',
    // We use a solid teal ring since RN doesn't natively support gradient borders
    // The prototype uses a gradient ring; teal is the first stop and reads closest
    shadowColor: colors.kin.purple,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  ringInner: {
    flex: 1,
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  storyAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 26,
  },
  liveBadge: {
    position: 'absolute',
    bottom: -4,
    left: '50%',
    transform: [{ translateX: -18 }],
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 10,
    backgroundColor: '#DC2626',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  liveDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
  },
  liveText: { fontSize: 8, fontWeight: '800', letterSpacing: 0.5 },
  verifiedDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  verifiedText: { fontSize: 9, lineHeight: 12 },
  storyName: {
    fontSize: 10,
    marginTop: 4,
  },
  storyNameBold: {
    fontWeight: '600',
  },
});
