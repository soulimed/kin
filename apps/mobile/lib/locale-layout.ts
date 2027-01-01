import { I18nManager, Platform } from 'react-native';
import { reloadAppAsync } from 'expo';
import type { Locale } from '@kin/shared';

export function isRtlLocale(locale: Locale): boolean {
  return locale === 'ar';
}

export function getLayoutDirection(locale: Locale): 'rtl' | 'ltr' {
  return isRtlLocale(locale) ? 'rtl' : 'ltr';
}

function isMirroredLayout(locale: Locale): boolean {
  if (Platform.OS === 'web') return isRtlLocale(locale);
  return I18nManager.isRTL;
}

/** Keep the language control on the physical right for every language. */
export function getLanguageControlAlign(
  locale: Locale,
): 'flex-start' | 'flex-end' {
  return isMirroredLayout(locale) ? 'flex-start' : 'flex-end';
}

export function getBackChevron(locale: Locale): string {
  return isRtlLocale(locale) ? '\u2192' : '\u2190';
}

export function getForwardChevron(locale: Locale): string {
  return isRtlLocale(locale) ? '\u2190' : '\u2192';
}

export function applyAppLayout(locale: Locale, reloadIfNeeded = false) {
  const rtl = isRtlLocale(locale);
  const needsFlip = I18nManager.isRTL !== rtl;

  if (needsFlip) {
    I18nManager.allowRTL(rtl);
    I18nManager.forceRTL(rtl);
  }

  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    document.documentElement.dir = getLayoutDirection(locale);
    document.documentElement.lang = locale;
  }

  if (reloadIfNeeded && needsFlip && Platform.OS !== 'web') {
    void reloadAppAsync();
  }
}
