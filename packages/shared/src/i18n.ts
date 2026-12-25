export type Locale = 'ar' | 'fr' | 'en';
export type Direction = 'rtl' | 'ltr';

const RTL_LOCALES = new Set<string>(['ar', 'he', 'fa', 'ur']);

export function getDirection(locale: Locale): Direction {
  return RTL_LOCALES.has(locale) ? 'rtl' : 'ltr';
}

export function isRTL(locale: Locale): boolean {
  return getDirection(locale) === 'rtl';
}
