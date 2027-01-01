import { Platform } from 'react-native';

/** Native tablets keep the centered phone column. Web always uses the full window. */
export function usePhoneColumn(width: number): boolean {
  return Platform.OS !== 'web' && width > 600;
}
