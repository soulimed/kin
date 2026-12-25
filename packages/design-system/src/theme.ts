import { colors, colorsLight, colorsDark } from './tokens/colors';
import { typography } from './tokens/typography';
import { spacing } from './tokens/spacing';
import { radius } from './tokens/radius';
import { elevation } from './tokens/elevation';

export interface KinTheme {
  dark: boolean;
  colors: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    accent: string;
    accentLight: string;
    background: string;
    surface: string;
    surfaceElevated: string;
    textPrimary: string;
    textSecondary: string;
    textTertiary: string;
    textOnPrimary: string;
    border: string;
    borderSubtle: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  elevation: typeof elevation;
}

export const lightTheme: KinTheme = {
  dark: false,
  colors: {
    primary: colors.primary[500],
    primaryLight: colors.primary[100],
    primaryDark: colors.primary[700],
    accent: colors.accent[500],
    accentLight: colors.accent[100],
    background: colorsLight.background,
    surface: colorsLight.surface,
    surfaceElevated: colorsLight.surfaceElevated,
    textPrimary: colorsLight.textPrimary,
    textSecondary: colorsLight.textSecondary,
    textTertiary: colorsLight.textTertiary,
    textOnPrimary: colors.neutral[0],
    border: colorsLight.border,
    borderSubtle: colorsLight.borderSubtle,
    success: colors.semantic.success,
    warning: colors.semantic.warning,
    error: colors.semantic.error,
    info: colors.semantic.info,
  },
  typography,
  spacing,
  radius,
  elevation,
};

export const darkTheme: KinTheme = {
  dark: true,
  colors: {
    primary: colors.primary[400],
    primaryLight: colors.primary[800],
    primaryDark: colors.primary[200],
    accent: colors.accent[400],
    accentLight: colors.accent[800],
    background: colorsDark.background,
    surface: colorsDark.surface,
    surfaceElevated: colorsDark.surfaceElevated,
    textPrimary: colorsDark.textPrimary,
    textSecondary: colorsDark.textSecondary,
    textTertiary: colorsDark.textTertiary,
    textOnPrimary: colors.neutral[0],
    border: colorsDark.border,
    borderSubtle: colorsDark.borderSubtle,
    success: colors.semantic.success,
    warning: colors.semantic.warning,
    error: colors.semantic.error,
    info: colors.semantic.info,
  },
  typography,
  spacing,
  radius,
  elevation,
};
