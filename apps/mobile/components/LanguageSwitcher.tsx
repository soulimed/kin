import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Pressable, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { KinText, colors, spacing, radius } from '@kin/design-system';
import type { Locale } from '@kin/shared';
import { LANGUAGE_OPTIONS } from '../lib/i18n';
import { getLanguageControlAlign } from '../lib/locale-layout';
import { useLocale } from '../lib/locale-context';

const LANGUAGE_CODES: Record<Locale, string> = {
  ar: 'AR',
  fr: 'FR',
  en: 'EN',
};

const MENU_RADIUS = radius['2xl'];
const MENU_PADDING = spacing.xs;
const OPTION_RADIUS = MENU_RADIUS - MENU_PADDING;

function GlassSurface({
  children,
  radiusValue,
  style,
}: {
  children: React.ReactNode;
  radiusValue: number;
  style?: object;
}) {
  return (
    <View style={[styles.glass, { borderRadius: radiusValue }, style]}>
      <BlurView
        intensity={52}
        tint="systemUltraThinMaterialLight"
        blurMethod={Platform.OS === 'android' ? 'dimezisBlurViewSdk31Plus' : undefined}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="none" style={styles.glassWash} />
      {children}
    </View>
  );
}

export function LanguageSwitcher() {
  const { t, locale, isRTL, setAppLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const currentLanguage = LANGUAGE_OPTIONS.find((option) => option.locale === locale) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open || Platform.OS !== 'web') return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  function chooseLocale(nextLocale: Locale) {
    setAppLocale(nextLocale);
    setOpen(false);
  }

  return (
    <>
      {open ? (
        <Pressable style={styles.dismiss} onPress={() => setOpen(false)} accessible={false} />
      ) : null}

      <View pointerEvents="box-none" style={[styles.anchor, { alignItems: getLanguageControlAlign(locale) }]}>
        <Pressable
          onPress={() => setOpen((value) => !value)}
          onFocus={() => setFocused('trigger')}
          onBlur={() => setFocused(null)}
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          accessibilityLabel={`${t('language')}: ${currentLanguage.label}`}
        >
          {({ pressed }) => (
            <GlassSurface
              radiusValue={radius.full}
              style={[
                styles.trigger,
                isRTL && styles.rowRtl,
                pressed && styles.pressed,
                focused === 'trigger' && styles.triggerFocus,
              ]}
            >
              <KinText variant="labelLarge" color={colors.kin.navy} align="center">
                {LANGUAGE_CODES[locale]}
              </KinText>
              <Ionicons
                name={open ? 'chevron-up' : 'chevron-down'}
                size={14}
                color={colors.kin.navy}
              />
            </GlassSurface>
          )}
        </Pressable>

        {open ? (
          <GlassSurface radiusValue={MENU_RADIUS} style={styles.menu}>
            {LANGUAGE_OPTIONS.map((option) => {
              const selected = option.locale === locale;
              return (
                <Pressable
                  key={option.locale}
                  onPress={() => chooseLocale(option.locale)}
                  onFocus={() => setFocused(option.locale)}
                  onBlur={() => setFocused(null)}
                  style={({ pressed }) => [
                    styles.option,
                    isRTL && styles.rowRtl,
                    selected && styles.optionSelected,
                    pressed && styles.pressed,
                    focused === option.locale && styles.optionFocus,
                  ]}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={option.label}
                >
                  <KinText
                    variant="labelLarge"
                    color={selected ? colors.kin.navy : colors.neutral[600]}
                    align="center"
                  >
                    {LANGUAGE_CODES[option.locale]}
                  </KinText>
                  <KinText
                    variant="bodySmall"
                    color={selected ? colors.kin.navy : colors.neutral[500]}
                    align={isRTL ? 'right' : 'left'}
                    style={styles.optionName}
                  >
                    {option.label}
                  </KinText>
                </Pressable>
              );
            })}
          </GlassSurface>
        ) : null}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  dismiss: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(26, 26, 46, 0.08)',
    zIndex: 1,
  },
  anchor: {
    position: 'absolute',
    top: spacing['2xl'],
    left: 0,
    right: 0,
    paddingHorizontal: spacing['2xl'],
    zIndex: 2,
  },
  glass: {
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.78)',
    backgroundColor: 'rgba(255, 255, 255, 0.28)',
  },
  glassWash: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(255, 255, 255, 0.22)',
  },
  trigger: {
    minHeight: 44,
    minWidth: 64,
    paddingHorizontal: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  triggerFocus: {
    borderColor: colors.kin.navy,
  },
  rowRtl: {
    flexDirection: 'row-reverse',
  },
  menu: {
    marginTop: spacing.sm,
    width: 136,
    padding: MENU_PADDING,
  },
  option: {
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: OPTION_RADIUS,
  },
  optionName: {
    flex: 1,
  },
  optionSelected: {
    backgroundColor: 'rgba(0, 194, 203, 0.16)',
  },
  optionFocus: {
    backgroundColor: 'rgba(26, 26, 46, 0.06)',
  },
  pressed: {
    opacity: 0.72,
  },
});
