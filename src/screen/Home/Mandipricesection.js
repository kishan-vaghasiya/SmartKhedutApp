// ─── MandiPriceSection.jsx ────────────────────────────────────────────────────
// Live mandi prices from data.gov.in Agmarknet API
// Filters by location (state/district from GPS) + crop filter chips
// ─────────────────────────────────────────────────────────────────────────────

import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// correct path for mandi services helper module
import { fetchCropPrices } from '../../api/MandiService';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';

// ─── Config ──────────────────────────────────────────────────────────────────

const CROP_FILTERS = [
  { label: 'All',       key: null,        icon: '🌾' },
  { label: 'Cotton',    key: 'Cotton',    icon: '🧶' },
  { label: 'Groundnut', key: 'Groundnut', icon: '🥜' },
  { label: 'Wheat',     key: 'Wheat',     icon: '🌾' },
  { label: 'Tomato',    key: 'Tomato',    icon: '🍅' },
  { label: 'Onion',     key: 'Onion',     icon: '🧅' },
  { label: 'Potato',    key: 'Potato',    icon: '🥔' },
  { label: 'Soybean',   key: 'Soybean',   icon: '🫘' },
  { label: 'Castor',    key: 'Castor',    icon: '🌱' },
];

const ALL_CROPS = CROP_FILTERS.filter(c => c.key !== null).map(c => c.key);

const CROP_ICONS = {
  cotton:    '🧶',
  groundnut: '🥜',
  wheat:     '🌾',
  tomato:    '🍅',
  onion:     '🧅',
  potato:    '🥔',
  rice:      '🍚',
  bajra:     '🌾',
  jowar:     '🌾',
  maize:     '🌽',
  castor:    '🌱',
  soya:      '🫘',
  garlic:    '🧄',
  ginger:    '🫚',
};

function getCropIcon(name = '') {
  const lower = name.toLowerCase();
  for (const [key, icon] of Object.entries(CROP_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return '🌿';
}

function formatPrice(val) {
  if (!val || val === 0) return '—';
  return `₹${val.toLocaleString('en-IN')}`;
}

// ─── Component ───────────────────────────────────────────────────────────────

const MandiPriceSection = ({ locationData, onSeeAll }) => {
  const [prices, setPrices]         = useState([]);
  const [loading, setLoading]       = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]           = useState(null);
  const [activeFilter, setActiveFilter] = useState(null); // null = All

  // Derive state name from locationData
  const stateName  = locationData?.state    || '';
  const districtName = locationData?.district || locationData?.city || '';

  const loadPrices = useCallback(async (isRefresh = false) => {
    if (!stateName) return;

    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);

    const cropsToFetch = activeFilter ? [activeFilter] : ALL_CROPS;
    const result = await fetchCropPrices(stateName, districtName, cropsToFetch);

    if (result.success) {
      setPrices(result.data);
    } else {
      setError(result.error || 'Failed to fetch prices');
      setPrices([]);
    }

    isRefresh ? setRefreshing(false) : setLoading(false);
  }, [stateName, districtName, activeFilter]);

  // Load when location becomes available or filter changes
  useEffect(() => {
    loadPrices();
  }, [loadPrices]);

  // Filter displayed prices by active crop
  const displayedPrices = activeFilter
    ? prices.filter(p => p.commodity.toLowerCase().includes(activeFilter.toLowerCase()))
    : prices;

  return (
    <View style={styles.wrapper}>
      {/* ── Section Header */}
      <View style={styles.sectionHeader}>
        <View style={[styles.accent, { backgroundColor: '#10B981' }]} />
        <Text style={styles.sectionTitle}>Live Mandi Prices</Text>
        {stateName ? (
          <Text style={styles.locationBadge}>📍 {stateName}</Text>
        ) : null}
        <TouchableOpacity style={styles.seeAllBtn} onPress={onSeeAll}>
          <Text style={styles.seeAllText}>See All →</Text>
        </TouchableOpacity>
      </View>

      {/* ── Crop Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {CROP_FILTERS.map((f) => {
          const active = activeFilter === f.key;
          return (
            <TouchableOpacity
              key={f.label}
              style={[styles.filterChip, active && styles.filterChipActive]}
              onPress={() => setActiveFilter(f.key)}
              activeOpacity={0.8}
            >
              <Text style={styles.filterChipIcon}>{f.icon}</Text>
              <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* ── Content */}
      <View style={styles.card}>
        {/* Table header */}
        <View style={styles.tableHeader}>
          <Text style={[styles.thText, { flex: 2 }]}>Crop / Market</Text>
          <Text style={[styles.thText, { flex: 1, textAlign: 'center' }]}>Modal ₹/Q</Text>
          <Text style={[styles.thText, { flex: 1, textAlign: 'right' }]}>Min–Max</Text>
        </View>

        {/* Loading */}
        {loading && (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#10B981" />
            <Text style={styles.loadingText}>Fetching live prices...</Text>
          </View>
        )}

        {/* No location */}
        {!loading && !stateName && (
          <View style={styles.center}>
            <Text style={styles.emptyIcon}>📍</Text>
            <Text style={styles.emptyText}>Enable location to see nearby mandi prices</Text>
          </View>
        )}

        {/* Error */}
        {!loading && error && (
          <View style={styles.center}>
            <Text style={styles.emptyIcon}>⚠️</Text>
            <Text style={styles.emptyText}>{error}</Text>
            <TouchableOpacity style={styles.retryBtn} onPress={() => loadPrices()}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Empty results */}
        {!loading && !error && stateName && displayedPrices.length === 0 && (
          <View style={styles.center}>
            <Text style={styles.emptyIcon}>🌾</Text>
            <Text style={styles.emptyText}>No data for selected crop in {stateName}</Text>
          </View>
        )}

        {/* Price Rows */}
        {!loading && displayedPrices.map((item, i) => (
          <View
            key={`${item.commodity}-${item.market}-${i}`}
            style={[styles.row, i < displayedPrices.length - 1 && styles.rowBorder]}
          >
            {/* Crop + Market */}
            <View style={[styles.cropCell, { flex: 2 }]}>
              <View style={styles.iconWrap}>
                <Text style={styles.cropIcon}>{getCropIcon(item.commodity)}</Text>
              </View>
              <View style={{ flexShrink: 1 }}>
                <Text style={styles.cropName} numberOfLines={1}>{item.commodity}</Text>
                <Text style={styles.marketName} numberOfLines={1}>
                  📍 {item.market || item.district}
                </Text>
                {item.date ? (
                  <Text style={styles.dateText}>{item.date}</Text>
                ) : null}
              </View>
            </View>

            {/* Modal Price (big, center) */}
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Text style={styles.modalPrice}>{formatPrice(item.modalPrice)}</Text>
              <Text style={styles.priceLabel}>modal</Text>
            </View>

            {/* Min-Max */}
            <View style={{ flex: 1, alignItems: 'flex-end' }}>
              <Text style={styles.minMax}>
                {formatPrice(item.minPrice)}
              </Text>
              <Text style={styles.minMaxSep}>↕</Text>
              <Text style={styles.minMax}>
                {formatPrice(item.maxPrice)}
              </Text>
            </View>
          </View>
        ))}

        {/* Footer */}
        {!loading && displayedPrices.length > 0 && (
          <TouchableOpacity style={styles.footer} onPress={onSeeAll}>
            <LinearGradient colors={['#F0FDF4', '#DCFCE7']} style={styles.footerGrad}>
              <Text style={styles.footerText}>📊 Full Market Report →</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>

      {/* Last updated note */}
      {!loading && displayedPrices.length > 0 && (
        <Text style={styles.updateNote}>
          🔄 Data from data.gov.in Agmarknet • Updates daily
        </Text>
      )}
    </View>
  );
};

export default MandiPriceSection;

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: scale(16),
    marginTop: verticalScale(22),
  },

  // Header
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginBottom: verticalScale(12),
    flexWrap: 'wrap',
  },
  accent: {
    width: scale(4),
    height: scale(20),
    borderRadius: scale(2),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: '900',
    color: '#111827',
    flex: 1,
  },
  locationBadge: {
    fontSize: moderateScale(11),
    color: '#6B7280',
    fontWeight: '600',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(8),
  },
  seeAllBtn: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  seeAllText: {
    fontSize: moderateScale(12),
    color: '#16A34A',
    fontWeight: '700',
  },

  // Filter chips
  filterRow: {
    paddingBottom: verticalScale(12),
    gap: scale(8),
    paddingHorizontal: scale(2),
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    backgroundColor: '#F9FAFB',
    borderRadius: moderateScale(20),
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  filterChipActive: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  filterChipIcon: {
    fontSize: moderateScale(14),
  },
  filterChipText: {
    fontSize: moderateScale(12),
    fontWeight: '600',
    color: '#6B7280',
  },
  filterChipTextActive: {
    color: '#059669',
    fontWeight: '800',
  },

  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(22),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 4,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(10),
    backgroundColor: '#F9FAFB',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  thText: {
    fontSize: moderateScale(10),
    color: '#9CA3AF',
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  // Row
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(12),
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  cropCell: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
  },
  iconWrap: {
    width: scale(38),
    height: scale(38),
    borderRadius: scale(10),
    backgroundColor: '#F9FAFB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cropIcon: {
    fontSize: moderateScale(20),
  },
  cropName: {
    fontSize: moderateScale(13),
    fontWeight: '800',
    color: '#111827',
  },
  marketName: {
    fontSize: moderateScale(10),
    color: '#6B7280',
    fontWeight: '600',
    marginTop: verticalScale(1),
  },
  dateText: {
    fontSize: moderateScale(9),
    color: '#9CA3AF',
    marginTop: verticalScale(1),
  },
  modalPrice: {
    fontSize: moderateScale(15),
    fontWeight: '900',
    color: '#111827',
  },
  priceLabel: {
    fontSize: moderateScale(9),
    color: '#9CA3AF',
    fontWeight: '600',
    marginTop: verticalScale(1),
  },
  minMax: {
    fontSize: moderateScale(11),
    fontWeight: '700',
    color: '#374151',
  },
  minMaxSep: {
    fontSize: moderateScale(10),
    color: '#D1D5DB',
  },

  // States
  center: {
    paddingVertical: verticalScale(28),
    alignItems: 'center',
    gap: verticalScale(8),
  },
  loadingText: {
    fontSize: moderateScale(13),
    color: '#6B7280',
    fontWeight: '600',
  },
  emptyIcon: {
    fontSize: moderateScale(32),
  },
  emptyText: {
    fontSize: moderateScale(13),
    color: '#9CA3AF',
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: scale(20),
  },
  retryBtn: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#BBF7D0',
    marginTop: verticalScale(4),
  },
  retryText: {
    fontSize: moderateScale(13),
    color: '#059669',
    fontWeight: '700',
  },

  // Footer
  footer: {
    overflow: 'hidden',
  },
  footerGrad: {
    paddingVertical: verticalScale(14),
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  footerText: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: '#16A34A',
  },

  // Update note
  updateNote: {
    fontSize: moderateScale(10),
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: verticalScale(8),
    fontWeight: '500',
  },
});
