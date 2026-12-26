import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  ActivityIndicator,
  Image,
  Modal,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  KinText,
  KinAvatar,
  KinButton,
  colors,
  spacing,
} from '@kin/design-system';
import { t } from '../../lib/i18n';
import { useAuth } from '../../lib/auth-context';
import { useProfile } from '../../lib/profile-context';
import { useRelationships } from '../../lib/relationships-context';

const PROFILE_TABS = ['Posts', 'Media', 'Escrow'];

const MOCK_GRID = [
  'https://placehold.co/300x300/FF7A59/FFFFFF?text=Coast',
  'https://placehold.co/300x300/7B2CBF/FFFFFF?text=Makers',
  'https://placehold.co/300x300/00C2CB/FFFFFF?text=Coffee',
  'https://placehold.co/300x300/3A7BD5/FFFFFF?text=Tech',
  'https://placehold.co/300x300/D63384/FFFFFF?text=Music',
  'https://placehold.co/300x300/1A1A2E/FFFFFF?text=Night',
];

export default function ProfileScreen() {
  const { width } = useWindowDimensions();
  const isWide = width > 600;
  const { user, tokens, logout } = useAuth();
  const { profile, loading, error, fetchProfile, updateProfile, clearError } = useProfile();
  const { getPrivacySettings, getUserProfile } = useRelationships();

  const [activeTab, setActiveTab] = useState('Posts');
  const [isPrivate, setIsPrivate] = useState(true);
  const [followerCount, setFollowerCount] = useState(248);
  const [followingCount, setFollowingCount] = useState(132);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');

  useEffect(() => {
    if (tokens?.access_token) fetchProfile();
  }, [tokens?.access_token, fetchProfile]);

  const loadSocialData = useCallback(async () => {
    if (!user?.id || !tokens?.access_token) return;
    try {
      const [privacy, pub] = await Promise.all([
        getPrivacySettings(),
        getUserProfile(user.id),
      ]);
      setIsPrivate(privacy.is_private);
      setFollowerCount(pub.follower_count);
      setFollowingCount(pub.following_count);
    } catch {}
  }, [user?.id, tokens?.access_token, getPrivacySettings, getUserProfile]);

  useEffect(() => { loadSocialData(); }, [loadSocialData]);

  useEffect(() => {
    if (profile) {
      setEditName(profile.display_name);
      setEditBio(profile.bio ?? '');
    }
  }, [profile]);

  function openEdit() {
    if (profile) {
      setEditName(profile.display_name);
      setEditBio(profile.bio ?? '');
    }
    setShowEditModal(true);
  }

  async function saveEdit() {
    try {
      await updateProfile({
        display_name: editName.trim(),
        bio: editBio.trim() || undefined,
      });
      setShowEditModal(false);
    } catch {}
  }

  const displayName = profile?.display_name ?? 'Amine Sahli';
  const username = profile?.username ?? 'amine_sahli';
  const bio = profile?.bio ?? 'Building closer communities & trading vintage gear safely on Kin Escrow. 100% real, zero bots.';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={[styles.container, isWide && styles.containerWide]}>
        {/* Profile Header */}
        <View style={styles.headerCard}>
          {/* Cover gradient */}
          <View style={styles.coverGradient} />

          <View style={styles.profileTop}>
            <KinAvatar name={displayName} size="xl" />
            <View style={styles.nameSection}>
              <View style={styles.nameRow}>
                <KinText variant="headingMedium" color={colors.kin.navy}>
                  {displayName}
                </KinText>
                <View style={styles.verifiedBadge}>
                  <KinText variant="caption" color="#FFFFFF" style={styles.vText}>✓</KinText>
                </View>
              </View>
              <KinText variant="caption" color={colors.neutral[500]}>
                @{username}
              </KinText>
            </View>
          </View>

          <KinText variant="bodySmall" color={colors.neutral[600]} style={styles.bio}>
            {bio}
          </KinText>

          {/* Stats */}
          <View style={styles.statsRow}>
            <TouchableOpacity style={styles.stat} onPress={() => user && router.push({ pathname: '/followers', params: { userId: user.id } })}>
              <KinText variant="headingSmall" color={colors.kin.navy}>{String(followerCount)}</KinText>
              <KinText variant="caption" color={colors.neutral[500]}>Followers</KinText>
            </TouchableOpacity>
            <View style={styles.statDivider} />
            <TouchableOpacity style={styles.stat} onPress={() => user && router.push({ pathname: '/following-list', params: { userId: user.id } })}>
              <KinText variant="headingSmall" color={colors.kin.navy}>{String(followingCount)}</KinText>
              <KinText variant="caption" color={colors.neutral[500]}>Following</KinText>
            </TouchableOpacity>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <KinText variant="headingSmall" color={colors.kin.navy}>12</KinText>
              <KinText variant="caption" color={colors.neutral[500]}>Escrow</KinText>
            </View>
          </View>

          {/* Action buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.editBtn} onPress={openEdit}>
              <KinText variant="labelMedium" color={colors.kin.navy}>Edit Profile</KinText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingsBtn} onPress={() => setShowSettings(true)}>
              <KinText variant="bodyMedium">⚙️</KinText>
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile Tabs */}
        <View style={styles.tabs}>
          {PROFILE_TABS.map(tab => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              <KinText
                variant="caption"
                color={activeTab === tab ? colors.kin.navy : colors.neutral[400]}
                style={[styles.tabText, activeTab === tab && styles.tabTextActive]}
              >
                {tab}
              </KinText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Grid */}
        {activeTab === 'Posts' && (
          <View style={styles.grid}>
            {MOCK_GRID.map((img, i) => (
              <View key={i} style={styles.gridItem}>
                <Image source={{ uri: img }} style={styles.gridImg} />
              </View>
            ))}
          </View>
        )}

        {activeTab === 'Media' && (
          <View style={styles.emptyTab}>
            <KinText variant="bodyMedium" color={colors.neutral[400]}>No media yet</KinText>
          </View>
        )}

        {activeTab === 'Escrow' && (
          <View style={styles.emptyTab}>
            <View style={styles.escrowSummary}>
              <KinText variant="labelLarge" color={colors.kin.navy}>🛡️ Escrow History</KinText>
              <KinText variant="caption" color={colors.neutral[500]} style={{ marginTop: 4 }}>
                12 trades completed • $2,840 protected • 100% safe
              </KinText>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal visible={showEditModal} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <KinText variant="headingSmall" color={colors.kin.navy}>Edit Profile</KinText>
              <TouchableOpacity onPress={() => setShowEditModal(false)}>
                <View style={styles.closeBtn}>
                  <KinText variant="caption" color={colors.neutral[600]} style={{ fontWeight: '700' }}>✕</KinText>
                </View>
              </TouchableOpacity>
            </View>
            <View style={styles.editFields}>
              <View>
                <KinText variant="caption" color={colors.neutral[500]} style={styles.fieldLabel}>
                  Display Name (Locked to Gov ID)
                </KinText>
                <TextInput
                  style={styles.fieldInput}
                  value={editName}
                  onChangeText={setEditName}
                />
              </View>
              <View>
                <KinText variant="caption" color={colors.neutral[500]} style={styles.fieldLabel}>Bio</KinText>
                <TextInput
                  style={[styles.fieldInput, styles.bioInput]}
                  value={editBio}
                  onChangeText={setEditBio}
                  multiline
                  numberOfLines={3}
                />
              </View>
              <TouchableOpacity style={styles.saveBtn} onPress={saveEdit}>
                <KinText variant="labelLarge" color="#FFFFFF">Save Changes</KinText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Settings Modal */}
      <Modal visible={showSettings} animationType="slide" transparent>
        <View style={styles.settingsOverlay}>
          <View style={styles.settingsCard}>
            <View style={styles.modalHeader}>
              <KinText variant="headingSmall" color={colors.kin.navy}>Account & Security</KinText>
              <TouchableOpacity onPress={() => setShowSettings(false)}>
                <View style={styles.closeBtn}>
                  <KinText variant="caption" color={colors.neutral[600]} style={{ fontWeight: '700' }}>✕</KinText>
                </View>
              </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.settingsRow}>
              <KinText variant="labelMedium" color={colors.kin.navy}>🪪 KYC & ID Verification Status</KinText>
              <KinText variant="caption" color="#059669" style={{ fontWeight: '600' }}>Verified ✓</KinText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingsRow} onPress={() => { setShowSettings(false); router.push('/privacy-settings'); }}>
              <KinText variant="labelMedium" color={colors.kin.navy}>🔒 Privacy Settings</KinText>
              <KinText variant="caption" color={colors.neutral[400]}>→</KinText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingsRow}>
              <KinText variant="labelMedium" color={colors.kin.navy}>🛡️ Escrow Payout Settings</KinText>
              <KinText variant="caption" color={colors.neutral[400]}>→</KinText>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.signOutRow}
              onPress={() => { setShowSettings(false); logout?.(); router.replace('/'); }}
            >
              <KinText variant="labelMedium" color="#DC2626" style={{ fontWeight: '800' }}>Sign Out</KinText>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.kin.surface },
  container: { paddingBottom: 100 },
  containerWide: { maxWidth: 480, alignSelf: 'center', width: '100%' },
  headerCard: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[200],
    paddingBottom: 16,
  },
  coverGradient: {
    height: 80,
    backgroundColor: colors.kin.purple,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 14,
    paddingHorizontal: 14,
    marginTop: -32,
  },
  nameSection: { paddingTop: 36, flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  verifiedBadge: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#0EA5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  vText: { fontSize: 10, fontWeight: '700', lineHeight: 12 },
  bio: {
    paddingHorizontal: 14,
    marginTop: 8,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 14,
    marginTop: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[100],
  },
  stat: { flex: 1, alignItems: 'center' },
  statDivider: { width: 1, height: 32, backgroundColor: colors.neutral[200] },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    paddingHorizontal: 14,
    marginTop: 12,
  },
  editBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
  },
  settingsBtn: {
    width: 42,
    height: 42,
    borderRadius: 16,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[200],
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: colors.kin.purple,
  },
  tabText: { fontSize: 12, fontWeight: '600' },
  tabTextActive: { fontWeight: '700' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  gridItem: {
    width: '33.33%',
    aspectRatio: 1,
    padding: 1,
  },
  gridImg: {
    width: '100%',
    height: '100%',
  },
  emptyTab: {
    padding: 32,
    alignItems: 'center',
  },
  escrowSummary: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    width: '100%',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  closeBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.neutral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  editFields: { gap: 12 },
  fieldLabel: { fontSize: 10, fontWeight: '700', marginBottom: 4 },
  fieldInput: {
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12,
    color: colors.kin.navy,
  },
  bioInput: { minHeight: 70, textAlignVertical: 'top' },
  saveBtn: {
    paddingVertical: 12,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
    alignItems: 'center',
  },
  settingsOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    padding: 8,
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 16,
    gap: 8,
  },
  settingsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.neutral[50],
  },
  signOutRow: {
    padding: 14,
    borderRadius: 16,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
  },
});
