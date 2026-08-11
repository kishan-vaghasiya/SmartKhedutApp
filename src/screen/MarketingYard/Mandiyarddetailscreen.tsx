import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, StatusBar, ActivityIndicator, RefreshControl,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { fetchYardDetail } from '../../api/MandiService';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';

const CROP_ICONS = {
  cotton: '🧶', groundnut: '🥜', wheat: '🌾', tomato: '🍅', onion: '🧅',
  potato: '🥔', rice: '🍚', soya: '🫘', castor: '🌱', bajra: '🌾',
  jowar: '🌾', maize: '🌽', garlic: '🧄', ginger: '🫚',
};
function cropIcon(name = '') {
  const l = name.toLowerCase();
  for (const [k, v] of Object.entries(CROP_ICONS)) if (l.includes(k)) return v;
  return '🌿';
}
function fmt(val) {
  if (!val || val === 0) return '—';
  return `₹${Number(val).toLocaleString('en-IN')}`;
}
function priceTrend(min, max, modal) {
  if (!modal || !min || !max || max === min) return null;
  const pos = (modal - min) / (max - min);
  if (pos > 0.65) return { label: 'High', color: '#16A34A', bg: '#DCFCE7' };
  if (pos > 0.35) return { label: 'Mid', color: '#D97706', bg: '#FEF3C7' };
  return { label: 'Low', color: '#bb5e5eff', bg: '#FEE2E2' };
}
const MandiYardDetailScreen = ({ navigation, route }) => {
  const { market = '', district = '', state = 'Gujarat' } = route?.params || {};
  const [crops, setCrops] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefresh] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const load = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefresh(true) : setLoading(true);
    setError(null);
    const result: any = await fetchYardDetail(market, state);
    if (result.success) setCrops(result.data);
    else setError(result?.error || 'Failed to fetch market data');
    isRefresh ? setRefresh(false) : setLoading(false);
  }, [market, state]);

  useEffect(() => { load(); }, [load]);

  const latestDate = crops[0]?.date || '';
  const highestModal = crops.length > 0 ? Math.max(...crops.map(c => c.modalPrice)) : 0;

  const renderCrop = ({ item, index }) => {
    const trend = priceTrend(item.minPrice, item.maxPrice, item.modalPrice);
    const spread = item.maxPrice - item.minPrice;     
    const barPct = spread > 0 ? Math.max(4, Math.min(96, ((item.modalPrice - item.minPrice) / spread) * 100)) : 50;
    return (
      <View style={styles.cropCard}>
        <View style={styles.cropHeader}>
          <View style={styles.cropIconWrap}>   
            <Text style={styles.cropIconText}>{cropIcon(item.commodity)}</Text>
          </View>
          <View style={styles.cropMeta}>
            <Text style={styles.cropName}>{item.commodity}</Text>
            <Text style={styles.cropSub}>
              {[item.variety && `Variety: ${item.variety}`, item.grade && `Grade: ${item.grade}`].filter(Boolean).join(' · ') || 'General'}
            </Text>
          </View>
          {trend && (
            <View style={[styles.trendBadge, { backgroundColor: trend.bg }]}>
              <Text style={[styles.trendText, { color: trend.color }]}>● {trend.label}</Text>
            </View>
          )}
        </View>

        <View style={styles.priceRow}>
          <View style={styles.modalBox}>
            <Text style={styles.modalLabel}>Modal Price</Text>
            <Text style={styles.modalPrice}>{fmt(item.modalPrice)}</Text>
            <Text style={styles.modalUnit}>/ quintal</Text>
          </View>
          <View style={styles.minMaxBox}>
            <View style={styles.mmRow}>
              <Text style={styles.mmTag}>MIN</Text>
              <Text style={styles.mmVal}>{fmt(item.minPrice)}</Text>
            </View>
            <View style={styles.mmDivider} />
            <View style={styles.mmRow}>
              <Text style={[styles.mmTag, { color: '#16A34A' }]}>MAX</Text>
              <Text style={styles.mmVal}>{fmt(item.maxPrice)}</Text>
            </View>
          </View>
        </View>

        {spread > 0 && (
          <View style={styles.barSection}>
            <View style={styles.barLabels}>
              <Text style={styles.barLabel}>{fmt(item.minPrice)}</Text>
              <Text style={styles.barCenterLabel}>Modal at {barPct.toFixed(0)}%</Text>
              <Text style={styles.barLabel}>{fmt(item.maxPrice)}</Text>
            </View>
            <View style={styles.barTrack}>
              <LinearGradient
                colors={['#FCA5A5', '#FCD34D', '#86EFAC']}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                style={styles.barGradient}
              />
              <View style={[styles.barMarker, { left: `${barPct}%` }]}>
                <View style={styles.markerLine} />
                <View style={styles.markerDot} />
              </View>
            </View>
          </View>
        )}
        {item.date ? (
          <Text style={styles.dateText}>📅 {item.date}</Text>
        ) : null}
      </View>
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0C4A6E" />

      <LinearGradient
        colors={['#0C4A6E', '#075985', '#0369A1']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.hGlow1} />
        <View style={styles.hGlow2} />

        <View style={styles.navRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>
          <View style={styles.navCenter}>
            <Text style={styles.headerTitle} numberOfLines={1}>🏪 {market}</Text>
            <Text style={styles.headerSub}>📍 {district} · {state}</Text>
          </View>
          <TouchableOpacity onPress={() => load(true)} style={styles.refreshBtn}>
            <Text style={styles.refreshText}>⟳</Text>
          </TouchableOpacity>
        </View>

        {!loading && crops.length > 0 && (
          <View style={styles.summaryRow}>
            <View style={styles.summaryChip}>
              <Text style={styles.summaryVal}>{crops.length}</Text>
              <Text style={styles.summaryLabel}>Crops</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryChip}>
              <Text style={styles.summaryVal}>{fmt(highestModal)}</Text>
              <Text style={styles.summaryLabel}>Highest Modal</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryChip}>
              <Text style={styles.summaryVal}>{latestDate || '—'}</Text>
              <Text style={styles.summaryLabel}>Latest Update</Text>
            </View>
          </View>
        )}
      </LinearGradient>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#0369A1" />
          <Text style={styles.loadText}>Fetching prices for {market}...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.stateIcon}>⚠️</Text>
          <Text style={styles.stateText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={() => load()}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : crops.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.stateIcon}>🌾</Text>
          <Text style={styles.stateText}>No commodity data available for {market} today</Text>
          <Text style={styles.stateSubText}>Data updates daily. Try again tomorrow.</Text>
        </View>
      ) : (
        <FlatList
          data={crops}
          keyExtractor={(item, i) => `${item.commodity}-${i}`}
          renderItem={renderCrop}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => load(true)} colors={['#0369A1']} />}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.listHeaderText}>💰 All prices in ₹ per Quintal (100 kg)</Text>
            </View>
          }
          ListFooterComponent={
            <Text style={styles.footer}>📊 Source: data.gov.in Agmarknet</Text>
          }
        />  
      )}
    </View>
  );
};

export default MandiYardDetailScreen;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F3F4F8'
  },
  header: {
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(18),
    overflow: 'hidden',
  },
  hGlow1: {
    position: 'absolute',
    width: scale(200),
    height: scale(200),
    borderRadius: scale(100),
    backgroundColor: 'rgba(56,189,248,0.1)',
    top: -scale(60),
    right: -scale(40),
  },
  hGlow2: {
    position: 'absolute',
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    backgroundColor: 'rgba(250,204,21,0.07)',
    bottom: scale(10),
    left: scale(20),
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(14)
  },
  backBtn: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    fontSize: moderateScale(24),
    color: '#fff',
    lineHeight: moderateScale(28)
  },
  navCenter: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: scale(6)
  },
  headerTitle: {
    fontSize: moderateScale(17),
    fontWeight: '900',
    color: '#fff'
  },
  headerSub: {
    fontSize: moderateScale(11),
    color: 'rgba(186,230,253,0.8)',
    marginTop: verticalScale(2)
  },
  refreshBtn: {
    width: scale(36),
    height: scale(36),
    borderRadius: scale(18),
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshText: {
    fontSize: moderateScale(20),
    color: '#fff'
  },
  summaryRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.13)',
    borderRadius: moderateScale(14),
    padding: scale(12),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  summaryChip: {
    flex: 1,
    alignItems: 'center'
  },
  summaryVal: {
    fontSize: moderateScale(13),
    fontWeight: '900',
    color: '#fff'
  },
  summaryLabel: {
    fontSize: moderateScale(10),
    color: 'rgba(186,230,253,0.75)',
    marginTop: verticalScale(2)
  },
  summaryDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginHorizontal: scale(4)
  },
  list: {
    padding: scale(14),
    paddingBottom: verticalScale(100)
  },
  listHeader: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    padding: scale(10),
    marginBottom: scale(12),
    alignItems: 'center',
  },
  listHeaderText: {
    fontSize: moderateScale(12),
    color: '#6B7280',
    fontWeight: '600'
  },
  cropCard: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(18),
    padding: scale(16),
    marginBottom: scale(10),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cropHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: scale(10),
    marginBottom: verticalScale(12)
  },
  cropIconWrap: {
    width: scale(44),
    height: scale(44),
    borderRadius: scale(12),
    backgroundColor: '#F0FDF4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cropIconText: {
    fontSize: moderateScale(24)
  },
  cropMeta: {
    flex: 1
  },
  cropName: {
    fontSize: moderateScale(16),
    fontWeight: '900',
    color: '#111827'
  },
  cropSub: {
    fontSize: moderateScale(11),
    color: '#9CA3AF',
    fontWeight: '500',
    marginTop: verticalScale(2)
  },
  trendBadge: {
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(10)
  },
  trendText: {
    fontSize: moderateScale(11),
    fontWeight: '800'
  },
  priceRow: {
    flexDirection: 'row',
    gap: scale(10),
    marginBottom: verticalScale(14)
  },
  modalBox: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: moderateScale(14),
    padding: scale(12)
  },
  modalLabel: {
    fontSize: moderateScale(10),
    color: '#9CA3AF',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5
  },
  modalPrice: {
    fontSize: moderateScale(28),
    fontWeight: '900',
    color: '#111827',
    lineHeight: moderateScale(34)
  },
  modalUnit: {
    fontSize: moderateScale(11),
    color: '#9CA3AF'
  },
  minMaxBox: {
    width: scale(90),
    backgroundColor: '#F8FAFC',
    borderRadius: moderateScale(14),
    padding: scale(12),
    justifyContent: 'space-around',
  },
  mmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(6)
  },
  mmTag: {
    fontSize: moderateScale(9),
    fontWeight: '900',
    color: '#DC2626',
    width: scale(26),
    letterSpacing: 0.5
  },
  mmVal: {
    fontSize: moderateScale(12),
    fontWeight: '800',
    color: '#374151'
  },
  mmDivider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: verticalScale(4)
  },

  // Price bar
  barSection: {
    marginBottom: verticalScale(10)
  },
  barLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(4)
  },
  barLabel: {
    fontSize: moderateScale(10),
    color: '#9CA3AF',
    fontWeight: '600'
  },
  barCenterLabel: {
    fontSize: moderateScale(10),
    color: '#6B7280',
    fontWeight: '700'
  },
  barTrack: {
    height: verticalScale(8),
    backgroundColor: '#F3F4F6',
    borderRadius: scale(4),
    overflow: 'visible',
    position: 'relative',
  },
  barGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    borderRadius: scale(4)
  },
  barMarker: {
    position: 'absolute',
    top: -verticalScale(4),
    alignItems: 'center'
  },
  markerLine: {
    width: 2,
    height: verticalScale(16),
    backgroundColor: '#111827',
    borderRadius: 1
  },
  markerDot: {
    width: scale(10),
    height: scale(10),
    borderRadius: scale(5),
    backgroundColor: '#111827',
    borderWidth: 2,
    borderColor: '#fff',
    marginTop: -verticalScale(3),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3, elevation: 2,
  },

  dateText: {
    fontSize: moderateScale(11),
    color: '#9CA3AF',
    marginTop: verticalScale(4)
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: scale(40),
    gap: verticalScale(12)
  },
  stateIcon: {
    fontSize: moderateScale(48)
  },
  stateText: {
    fontSize: moderateScale(15),
    color: '#374151',
    fontWeight: '700',
    textAlign: 'center'
  },
  stateSubText: {
    fontSize: moderateScale(13),
    color: '#9CA3AF',
    textAlign: 'center'
  },
  loadText: {
    fontSize: moderateScale(14),
    color: '#6B7280',
    fontWeight: '600',
    textAlign: 'center'
  },
  retryBtn: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  retryText: {
    fontSize: moderateScale(13),
    color: '#2563EB',
    fontWeight: '700'
  },
  footer: {
    fontSize: moderateScale(11),
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: verticalScale(16),
    paddingBottom: verticalScale(20),
  },
});
