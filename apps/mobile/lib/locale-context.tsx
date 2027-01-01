import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Locale } from '@kin/shared';
import { getLocale, loadPersistedLocale, setLocale, t as translate } from './i18n';
import { isRtlLocale } from './locale-layout';

interface LocaleContextValue {
  locale: Locale;
  isRTL: boolean;
  ready: boolean;
  t: (key: string) => string;
  setAppLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getLocale());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadPersistedLocale()
      .then((saved) => {
        if (cancelled) return;
        if (saved && saved !== getLocale()) {
          setLocale(saved);
          setLocaleState(saved);
        }
      })
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const setAppLocale = useCallback((next: Locale) => {
    if (next === getLocale()) return;
    setLocale(next);
    setLocaleState(next);
  }, []);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      isRTL: isRtlLocale(locale),
      ready,
      t: (key: string) => translate(key),
      setAppLocale,
    }),
    [locale, ready, setAppLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (ctx) return ctx;
  const locale = getLocale();
  return {
    locale,
    isRTL: isRtlLocale(locale),
    ready: true,
    t: translate,
    setAppLocale: setLocale,
  };
}
