import { Platform } from 'react-native';

export const fontFamilies = {
  display: Platform.select({
    ios: 'Outfit',
    android: 'Outfit',
    default: 'Outfit, system-ui, sans-serif',
  }) as string,
  body: Platform.select({
    ios: 'DMSans-Regular',
    android: 'DMSans-Regular',
    default: '"DM Sans", system-ui, sans-serif',
  }) as string,
  bodyMedium: Platform.select({
    ios: 'DMSans-Medium',
    android: 'DMSans-Medium',
    default: '"DM Sans", system-ui, sans-serif',
  }) as string,
  bodySemiBold: Platform.select({
    ios: 'DMSans-SemiBold',
    android: 'DMSans-SemiBold',
    default: '"DM Sans", system-ui, sans-serif',
  }) as string,
  mono: Platform.select({
    ios: 'JetBrainsMono-Regular',
    android: 'JetBrainsMono-Regular',
    default: '"JetBrains Mono", monospace',
  }) as string,
};

export const typography = {
  displayLarge: {
    fontFamily: fontFamilies.display,
    fontSize: 36,
    lineHeight: 44,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  displayMedium: {
    fontFamily: fontFamilies.display,
    fontSize: 28,
    lineHeight: 36,
    fontWeight: '600' as const,
    letterSpacing: -0.3,
  },
  displaySmall: {
    fontFamily: fontFamilies.display,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600' as const,
    letterSpacing: -0.2,
  },
  headingLarge: {
    fontFamily: fontFamilies.display,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '600' as const,
  },
  headingMedium: {
    fontFamily: fontFamilies.display,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600' as const,
  },
  headingSmall: {
    fontFamily: fontFamilies.display,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600' as const,
  },
  bodyLarge: {
    fontFamily: fontFamilies.body,
    fontSize: 17,
    lineHeight: 24,
    fontWeight: '400' as const,
  },
  bodyMedium: {
    fontFamily: fontFamilies.body,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400' as const,
  },
  bodySmall: {
    fontFamily: fontFamilies.body,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400' as const,
  },
  labelLarge: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '500' as const,
  },
  labelMedium: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500' as const,
  },
  labelSmall: {
    fontFamily: fontFamilies.bodyMedium,
    fontSize: 11,
    lineHeight: 16,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
  },
  caption: {
    fontFamily: fontFamilies.body,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400' as const,
  },
} as const;
