export const APP_CONFIG = {
  appName: 'KIN',
  version: '0.0.1',
  isProduction: false,
  apiVersion: 'v1',
  defaultPageSize: 20,
  maxUploadSizeMB: 10,
} as const;

export const SUPPORTED_LOCALES = ['ar', 'fr', 'en'] as const;
export const DEFAULT_LOCALE = 'ar' as const;
