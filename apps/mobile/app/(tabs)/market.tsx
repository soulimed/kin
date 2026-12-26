import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KinText, colors, spacing } from '@kin/design-system';

interface MarketItem {
  id: string;
  cat: string;
  title: string;
  price: number;
  seller: string;
  rating: string;
  img: string;
}

const ITEMS: MarketItem[] = [
  { id: 'm1', cat: 'electronics', title: 'Sony WH-1000XM5 Headphones', price: 240, seller: 'Amine S.', rating: '4.9', img: 'https://placehold.co/300x240/1A1A2E/FFFFFF?text=Headphones' },
  { id: 'm2', cat: 'fashion', title: 'Vintage Denim Jacket (M)', price: 58, seller: 'Salma B.', rating: '5.0', img: 'https://placehold.co/300x240/D63384/FFFFFF?text=Denim+Jacket' },
  { id: 'm3', cat: 'home', title: 'Handcrafted Ceramic Lamp', price: 75, seller: 'Youssef M.', rating: '4.8', img: 'https://placehold.co/300x240/00C2CB/FFFFFF?text=Ceramic+Lamp' },
  { id: 'm4', cat: 'local', title: 'Acoustic Guitar + Bag', price: 165, seller: 'Nour H.', rating: '4.9', img: 'https://placehold.co/300x240/FF7A59/FFFFFF?text=Guitar' },
];

const CATEGORIES = ['all', 'electronics', 'fashion', 'home', 'local'];

type EscrowStep = 1 | 2 | 3;

export default function MarketScreen() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState<MarketItem | null>(null);
  const [escrowStep, setEscrowStep] = useState<EscrowStep>(1);

  const filtered = ITEMS.filter(i => {
    const matchCat = category === 'all' || i.cat === category;
    const matchSearch = !search || i.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  function openEscrow(item: MarketItem) {
    setSelectedItem(item);
    setEscrowStep(1);
  }

  function closeEscrow() {
    setSelectedItem(null);
    setEscrowStep(1);
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <KinText variant="headingMedium" color={colors.kin.navy}>Kin Marketplace</KinText>
            <KinText variant="caption" color={colors.neutral[500]}>Every trade protected by Kin Escrow</KinText>
          </View>
          <View style={styles.buyerSafeBadge}>
            <KinText variant="caption" color="#059669" style={styles.badgeText}>
              🛡️ Buyer Safe
            </KinText>
          </View>
        </View>

        {/* Search */}
        <View style={styles.searchBar}>
          <KinText variant="caption" color={colors.neutral[400]}>🔍</KinText>
          <TextInput
            style={styles.searchInput}
            placeholder="Search verified local items..."
            placeholderTextColor={colors.neutral[400]}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* Category chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, category === cat ? styles.chipActive : styles.chipInactive]}
              onPress={() => setCategory(cat)}
            >
              <KinText
                variant="caption"
                color={category === cat ? '#FFFFFF' : colors.neutral[600]}
                style={styles.chipText}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </KinText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Escrow trust banner */}
      <View style={styles.trustBanner}>
        <KinText variant="bodyMedium" color={colors.kin.navy}>🛡️</KinText>
        <View style={styles.trustText}>
          <KinText variant="labelLarge" color={colors.kin.navy}>Kin holds the money. </KinText>
          <KinText variant="caption" color={colors.neutral[600]}>
            Sellers only get paid after you confirm delivery. Zero scams.
          </KinText>
        </View>
      </View>

      {/* Product Grid */}
      <ScrollView style={styles.grid} contentContainerStyle={styles.gridContent}>
        <View style={styles.gridRow}>
          {filtered.map(item => (
            <TouchableOpacity
              key={item.id}
              style={styles.productCard}
              onPress={() => openEscrow(item)}
            >
              <Image source={{ uri: item.img }} style={styles.productImg} />
              <View style={styles.productInfo}>
                <KinText variant="labelMedium" color={colors.kin.navy} numberOfLines={1}>
                  {item.title}
                </KinText>
                <KinText variant="labelLarge" color={colors.kin.navy} style={styles.price}>
                  ${item.price}
                </KinText>
                <View style={styles.sellerRow}>
                  <KinText variant="caption" color={colors.neutral[500]}>
                    {item.seller}
                  </KinText>
                  <KinText variant="caption" color="#D97706" style={{ fontWeight: '600' }}>
                    ★ {item.rating}
                  </KinText>
                </View>
                <View style={styles.escrowBadge}>
                  <KinText variant="caption" color="#059669" style={styles.escrowBadgeText}>
                    🛡️ Escrow Protected
                  </KinText>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Honest provider note */}
        <View style={styles.providerNote}>
          <KinText variant="caption" color={colors.neutral[500]}>
            ⚠️ Marketplace requires a licensed payment provider for escrow transactions.
            No funds are held or processed without proper integration.
          </KinText>
        </View>
      </ScrollView>

      {/* Escrow Checkout Modal */}
      <Modal visible={!!selectedItem} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <KinText variant="headingSmall" color={colors.kin.navy}>
                {escrowStep === 1 ? '🛡️ Kin Escrow Checkout' :
                 escrowStep === 2 ? '💳 Confirm Payment' :
                 '✅ Order Protected'}
              </KinText>
              <TouchableOpacity onPress={closeEscrow}>
                <KinText variant="bodyMedium" color={colors.neutral[400]}>✕</KinText>
              </TouchableOpacity>
            </View>

            {/* Step indicators */}
            <View style={styles.steps}>
              {[1, 2, 3].map(s => (
                <View key={s} style={styles.stepRow}>
                  <View style={[
                    styles.stepCircle,
                    s <= escrowStep ? styles.stepActive : styles.stepInactive,
                  ]}>
                    <KinText variant="caption" color={s <= escrowStep ? '#FFF' : colors.neutral[400]} style={{ fontWeight: '700', fontSize: 10 }}>
                      {s <= escrowStep && s < escrowStep ? '✓' : String(s)}
                    </KinText>
                  </View>
                  <KinText variant="caption" color={s <= escrowStep ? colors.kin.navy : colors.neutral[400]} style={{ fontWeight: '600', fontSize: 10 }}>
                    {s === 1 ? 'Review' : s === 2 ? 'Pay' : 'Protected'}
                  </KinText>
                </View>
              ))}
            </View>

            {selectedItem && (
              <View style={styles.itemPreview}>
                <Image source={{ uri: selectedItem.img }} style={styles.previewImg} />
                <View style={styles.previewInfo}>
                  <KinText variant="labelLarge" color={colors.kin.navy}>{selectedItem.title}</KinText>
                  <KinText variant="caption" color={colors.neutral[500]}>Seller: {selectedItem.seller}</KinText>
                  <KinText variant="headingSmall" color={colors.kin.navy}>${selectedItem.price}</KinText>
                </View>
              </View>
            )}

            {escrowStep === 1 && (
              <View style={styles.stepContent}>
                <View style={styles.infoRow}>
                  <KinText variant="caption" color={colors.neutral[600]}>
                    🛡️ Your money goes to Kin Escrow — NOT the seller. Funds release only after you confirm delivery.
                  </KinText>
                </View>
                <TouchableOpacity style={styles.nextBtn} onPress={() => setEscrowStep(2)}>
                  <KinText variant="labelLarge" color="#FFFFFF">Continue to Payment</KinText>
                </TouchableOpacity>
              </View>
            )}

            {escrowStep === 2 && (
              <View style={styles.stepContent}>
                <View style={styles.infoRow}>
                  <KinText variant="caption" color={colors.neutral[600]}>
                    ⚠️ Payment provider integration required. No real transactions processed in this prototype.
                  </KinText>
                </View>
                <View style={styles.paymentFields}>
                  <View style={styles.payField}>
                    <KinText variant="caption" color={colors.neutral[500]} style={{ fontWeight: '600', fontSize: 10 }}>Payment Method</KinText>
                    <View style={styles.payFieldInput}>
                      <KinText variant="caption" color={colors.neutral[400]}>Select payment method...</KinText>
                    </View>
                  </View>
                </View>
                <TouchableOpacity style={styles.nextBtn} onPress={() => setEscrowStep(3)}>
                  <KinText variant="labelLarge" color="#FFFFFF">Place Escrow Order</KinText>
                </TouchableOpacity>
              </View>
            )}

            {escrowStep === 3 && (
              <View style={styles.stepContent}>
                <View style={styles.successCard}>
                  <KinText variant="headingMedium" color="#059669" style={{ textAlign: 'center' }}>
                    ✅
                  </KinText>
                  <KinText variant="labelLarge" color={colors.kin.navy} style={{ textAlign: 'center', marginTop: 8 }}>
                    Order Protected by Kin Escrow
                  </KinText>
                  <KinText variant="caption" color={colors.neutral[500]} style={{ textAlign: 'center', marginTop: 4, lineHeight: 16 }}>
                    Your funds are held safely. The seller will ship within 48h.
                    Confirm delivery to release payment.
                  </KinText>
                </View>
                <TouchableOpacity style={styles.nextBtn} onPress={closeEscrow}>
                  <KinText variant="labelLarge" color="#FFFFFF">Done</KinText>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.neutral[100],
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  buyerSafeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
  badgeText: { fontSize: 10, fontWeight: '700' },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.neutral[100],
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
  },
  searchInput: { flex: 1, fontSize: 12, color: colors.kin.navy },
  chipsRow: { gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  chipActive: { backgroundColor: colors.kin.navy },
  chipInactive: { backgroundColor: colors.neutral[100] },
  chipText: { fontSize: 11, fontWeight: '600' },
  trustBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: 14,
    marginTop: 10,
    padding: 12,
    borderRadius: 16,
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  trustText: { flex: 1, flexDirection: 'row', flexWrap: 'wrap' },
  grid: { flex: 1 },
  gridContent: { padding: 14, paddingBottom: 100 },
  gridRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  productCard: {
    width: '47.5%',
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colors.neutral[100],
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  productImg: { width: '100%', height: 140 },
  productInfo: { padding: 10, gap: 2 },
  price: { fontSize: 16, marginVertical: 2 },
  sellerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  escrowBadge: {
    marginTop: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: '#ECFDF5',
    alignSelf: 'flex-start',
  },
  escrowBadgeText: { fontSize: 9, fontWeight: '700' },
  providerNote: {
    marginTop: 20,
    padding: 12,
    borderRadius: 12,
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '85%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  steps: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginBottom: 16,
  },
  stepRow: { alignItems: 'center', gap: 4 },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepActive: { backgroundColor: colors.kin.purple },
  stepInactive: { backgroundColor: colors.neutral[100] },
  itemPreview: {
    flexDirection: 'row',
    gap: 12,
    padding: 12,
    borderRadius: 16,
    backgroundColor: colors.neutral[50],
    marginBottom: 16,
  },
  previewImg: { width: 80, height: 80, borderRadius: 12 },
  previewInfo: { flex: 1, gap: 2 },
  stepContent: { gap: 12 },
  infoRow: {
    padding: 10,
    borderRadius: 12,
    backgroundColor: '#FEF3C7',
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  nextBtn: {
    paddingVertical: 14,
    borderRadius: 20,
    backgroundColor: colors.kin.purple,
    alignItems: 'center',
  },
  paymentFields: { gap: 10 },
  payField: { gap: 4 },
  payFieldInput: {
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.neutral[50],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  successCard: {
    padding: 24,
    borderRadius: 20,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
  },
});
