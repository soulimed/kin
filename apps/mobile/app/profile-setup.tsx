import React, { useState, useRef } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { router } from 'expo-router';
import {
  KinText,
  KinButton,
  KinInput,
  colors,
  spacing,
} from '@kin/design-system';
import { t } from '../lib/i18n';
import { useProfile } from '../lib/profile-context';
import { usePhoneColumn } from '../lib/screen-layout';

export default function ProfileSetupScreen() {
  const { width } = useWindowDimensions();
  const isWide = usePhoneColumn(width);
  const { loading, error, completeProfile, checkUsername, clearError } =
    useProfile();

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});
  const [usernameStatus, setUsernameStatus] = useState<
    'idle' | 'checking' | 'available' | 'taken'
  >('idle');
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleUsernameChange(value: string) {
    const normalized = value.trim().toLowerCase().replace(/\s/g, '_');
    setUsername(normalized);
    setUsernameStatus('idle');

    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (normalized.length < 3) return;
    if (!/^[a-z0-9_]+$/.test(normalized)) return;

    setUsernameStatus('checking');
    debounceRef.current = setTimeout(async () => {
      try {
        const result = await checkUsername(normalized);
        setUsernameStatus(result.available ? 'available' : 'taken');
      } catch {
        setUsernameStatus('idle');
      }
    }, 400);
  }

  function validate(): boolean {
    const errs: Record<string, string> = {};
    const trimmedName = displayName.trim();
    if (!trimmedName) errs.displayName = t('field_required');
    else if (trimmedName.length > 100)
      errs.displayName = t('display_name') + ' max 100';

    const trimmedUser = username.trim();
    if (!trimmedUser) errs.username = t('field_required');
    else if (trimmedUser.length < 3) errs.username = t('username_too_short');
    else if (!/^[a-z0-9_]+$/.test(trimmedUser))
      errs.username = t('username_invalid_chars');

    if (bio.length > 300) errs.bio = t('bio_hint');

    setLocalErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleComplete() {
    clearError();
    if (!validate()) return;
    try {
      await completeProfile({
        display_name: displayName.trim(),
        username: username.trim(),
        bio: bio.trim() || undefined,
      });
      router.replace('/(tabs)/profile');
    } catch {
      // error is set in context
    }
  }

  function usernameHint(): string | undefined {
    if (usernameStatus === 'checking') return '...';
    if (usernameStatus === 'available') return t('username_available');
    if (usernameStatus === 'taken') return t('username_taken');
    return undefined;
  }

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={[styles.container, isWide && styles.containerWide]}
    >
      <View style={styles.header}>
        <KinText variant="displayMedium" color={colors.neutral[900]}>
          {t('profile_setup')}
        </KinText>
        <KinText
          variant="bodyMedium"
          color={colors.neutral[500]}
          style={styles.subtitle}
        >
          {t('profile_setup_desc')}
        </KinText>
      </View>

      {error && (
        <View style={styles.errorBanner}>
          <KinText variant="bodySmall" color={colors.semantic.error}>
            {error}
          </KinText>
        </View>
      )}

      <View style={styles.form}>
        <KinInput
          label={t('display_name')}
          placeholder="Amine Ben Salah"
          value={displayName}
          onChangeText={setDisplayName}
          error={localErrors.displayName}
          autoCapitalize="words"
        />
        <KinInput
          label={t('username')}
          placeholder="amine_bs"
          value={username}
          onChangeText={handleUsernameChange}
          error={
            localErrors.username ??
            (usernameStatus === 'taken' ? t('username_taken') : undefined)
          }
          hint={usernameHint()}
          autoCapitalize="none"
        />
        <KinInput
          label={t('bio')}
          placeholder=""
          value={bio}
          onChangeText={setBio}
          error={localErrors.bio}
          hint={`${bio.length}/300`}
          multiline
          numberOfLines={3}
        />
        <KinButton
          title={t('complete_profile')}
          variant="primary"
          size="lg"
          style={styles.button}
          onPress={handleComplete}
          loading={loading}
          disabled={loading || usernameStatus === 'taken'}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { padding: spacing['3xl'], paddingBottom: spacing['5xl'] },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' as const },
  header: { marginBottom: spacing['3xl'] },
  subtitle: { marginTop: spacing.xs },
  errorBanner: {
    backgroundColor: '#FEF2F2',
    borderRadius: 8,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  form: {},
  button: { width: '100%', marginTop: spacing.md },
});
