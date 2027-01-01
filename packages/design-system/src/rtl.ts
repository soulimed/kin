import { I18nManager, Platform } from 'react-native';

export function isRtlLayout(): boolean {
  if (I18nManager.isRTL) return true;
  const webDocument = (globalThis as { document?: { documentElement?: { dir?: string } } }).document;
  return Platform.OS === 'web' && webDocument?.documentElement?.dir === 'rtl';
}
