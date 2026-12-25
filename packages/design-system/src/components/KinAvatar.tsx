import React from 'react';
import { View, Image, StyleSheet, ImageSourcePropType } from 'react-native';
import { KinText } from './KinText';
import { colors } from '../tokens/colors';

interface KinAvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const sizeMap = { sm: 32, md: 40, lg: 56, xl: 80 };
const fontMap = {
  sm: 'labelSmall' as const,
  md: 'labelMedium' as const,
  lg: 'headingMedium' as const,
  xl: 'displaySmall' as const,
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function KinAvatar({ source, name, size = 'md' }: KinAvatarProps) {
  const dim = sizeMap[size];

  if (source) {
    return (
      <Image
        source={source}
        style={[styles.image, { width: dim, height: dim, borderRadius: dim / 2 }]}
      />
    );
  }

  return (
    <View
      style={[
        styles.placeholder,
        { width: dim, height: dim, borderRadius: dim / 2 },
      ]}
    >
      <KinText variant={fontMap[size]} color={colors.neutral[0]} align="center">
        {name ? getInitials(name) : '?'}
      </KinText>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: colors.neutral[200],
  },
  placeholder: {
    backgroundColor: colors.primary[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
});
