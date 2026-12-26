import { Platform } from 'react-native';

const createElevation = (level: number) => {
  if (Platform.OS === 'android') {
    return { elevation: level };
  }
  if (level === 0) {
    return {};
  }
  const offset = Math.min(level, 8);
  const opacity = 0.04 + level * 0.03;
  return {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: offset / 2 },
    shadowOpacity: Math.min(opacity, 0.3),
    shadowRadius: offset,
  };
};

export const elevation = {
  none: createElevation(0),
  sm: createElevation(2),
  md: createElevation(4),
  lg: createElevation(8),
  xl: createElevation(12),
} as const;
