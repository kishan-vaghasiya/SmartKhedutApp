import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  View, Text, SectionList, TouchableOpacity, TextInput,
  StyleSheet, StatusBar, ActivityIndicator, ScrollView,
  RefreshControl, Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// the `api` directory contains the mandi-related helpers, not `apis`
import {
  GUJARAT_APMC_YARDS,
  ALL_GUJARAT_MARKETS,
  enrichYardsWithPrices,
} from '../../api/MandiService';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';


const CROP_ICONS = {
  cotton:'🧶', groundnut:'🥜', wheat:'🌾', tomato:'🍅', onion:'🧅',
  potato:'🥔', rice:'🍚', soya:'🫘', castor:'🌱', bajra:'🌾',
  jowar:'🌾', maize:'🌽', garlic:'🧄', ginger:'🫚', cotton:'🧶',
};
function cropIcon(name = '') {
  const l = name.toLowerCase();
  for (const [k, v] of Object.entries(CROP_ICONS)) if (l.includes(k)) return v;
  return '🌿';
}
function fmt(val) {
  if (!val || val === 0) return null;
  return `₹${Number(val).toLocaleString('en-IN')}`;
}

const DISTRICT_COLORS = [
  '#16A34A','#2563EB','#D97706','#DC2626','#7C3AED',
  '#0891B2','#BE185D','#059669','#9333EA','#1D4ED8',
];

const MandiYardListScreen = ({ navigation, route }) => {
  const stateName = route?.params?.state || 'Gujarat';

  const [liveData, setLiveData]       = useState({}); 
  const [enriching, setEnriching]     = useState(false);
  const [refreshing, setRefreshing]   = useState(false);
  const [search, setSearch]           = useState('');
  const [activeDistrict, setActiveDistrict] = useState('All');

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const loadLiveData = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setEnriching(true);
    const data = await enrichYardsWithPrices(stateName);
    setLiveData(data);
    isRefresh ? setRefreshing(false) : setEnriching(false);
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, [stateName]);

  useEffect(() => { loadLiveData(); }, [loadLiveData]);

  // District list for filter
  const districts = useMemo(() =>
    ['All', ...GUJARAT_APMC_YARDS.map(d => d.district)],
    []
  );

  // Filter logic
  const filteredSections = useMemo(() => {
    const q = search.toLowerCase().trim();
    return GUJARAT_APMC_YARDS
      .filter(d => activeDistrict === 'All' || d.district === activeDistrict)
      .map(d => ({
        district: d.district,
        districtGu: d.districtGu,
        data: d.markets.filter(m => {
          if (!q) return true;
          const live = liveData[m.toLowerCase()];
          const cropMatch = live?.cropNames?.some(c => c.toLowerCase().includes(q));
          return m.toLowerCase().includes(q) || d.district.toLowerCase().includes(q) || cropMatch;
        }),
      }))
      .filter(s => s.data.length > 0);
  }, [activeDistrict, search, liveData]);

  const totalShowing = filteredSections.reduce((sum, s) => sum + s.data.length, 0);

  const renderItem = ({ item: market, section, index }) => {
    const live = liveData[market.toLowerCase()];
    const distIdx = GUJARAT_APMC_YARDS.findIndex(d => d.district === section.district);
    const accentColor = DISTRICT_COLORS[distIdx % DISTRICT_COLORS.length];

    return (
      <TouchableOpacity
        activeOpacity={0.82}
        style={styles.card}
        onPress={() => navigation.navigate('MandiYardDetails', {
          market,
          district: section.district,
          state: stateName,
        })}
      >
        <View style={[styles.cardAccent, { backgroundColor: accentColor }]} />

        <View style={styles.cardBody}>
          {/* Top */}
          <View style={styles.cardTop}>
            <View style={[styles.iconWrap, { backgroundColor: accentColor + '18' }]}>
              <Text style={styles.iconText}>🏪</Text>
            </View>
            <View style={styles.titleWrap}>
              <Text style={styles.marketName}>{market}</Text>
              <Text style={styles.districtLabel}>📍 {section.district} · {section.districtGu}</Text>
            </View>
            <View style={styles.chevron}>
              <Text style={styles.chevronText}>›</Text>
            </View>
          </View>

          {/* Live data row */}
          <Animated.View style={{ opacity: fadeAnim }}>
            {live ? (
              <View style={styles.liveRow}>
                {/* Crop pills */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillScroll}>
                  {live.cropNames.map((c, i) => (
                    <View key={i} style={[styles.pill, { borderColor: accentColor + '60', backgroundColor: accentColor + '10' }]}>
                      <Text style={[styles.pillText, { color: accentColor }]}>{cropIcon(c)} {c.length > 9 ? c.slice(0,9)+'…' : c}</Text>
                    </View>
                  ))}
                  {live.totalCrops > live.cropNames.length && (
                    <View style={styles.pillMore}>
                      <Text style={styles.pillMoreText}>+{live.totalCrops - live.cropNames.length}</Text>
                    </View>
                  )}
                </ScrollView>

                {/* Stats */}
                <View style={styles.statsRow}>
                  <View style={styles.stat}>
                    <Text style={styles.statIcon}>🌾</Text>
                    <Text style={styles.statVal}>{live.totalCrops} crops</Text>
                  </View>
                  {live.maxModal > 0 && (
                    <>
                      <View style={styles.statDot} />
                      <View style={styles.stat}>
                        <Text style={styles.statIcon}>💰</Text>
                        <Text style={styles.statVal}>up to {fmt(live.maxModal)}</Text>
                      </View>
                    </>
                  )}
                  {live.latestDate ? (
                    <>
                      <View style={styles.statDot} />
                      <View style={styles.stat}>
                        <Text style={styles.statIcon}>📅</Text>
                        <Text style={styles.statVal}>{live.latestDate}</Text>
                      </View>
                    </>
                  ) : null}
                </View>
              </View>
            ) : (
              <View style={styles.noLiveRow}>
                {enriching
                  ? <Text style={styles.noLiveText}>⏳ Loading prices...</Text>
                  : <Text style={styles.noLiveText}>📊 Tap to view prices</Text>
                }
              </View>
            )}
          </Animated.View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderSectionHeader = ({ section }) => {
    const distIdx = GUJARAT_APMC_YARDS.findIndex(d => d.district === section.district);
    const color = DISTRICT_COLORS[distIdx % DISTRICT_COLORS.length];
    return (
      <View style={styles.sectionHeader}>
        <View style={[styles.sectionDot, { backgroundColor: color }]} />
        <Text style={styles.sectionTitle}>
          {section.district}
        </Text>
        <Text style={styles.sectionGu}>{section.districtGu}</Text>
        <View style={[styles.sectionCount, { backgroundColor: color + '18' }]}>
          <Text style={[styles.sectionCountText, { color }]}>{section.data.length} yards</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1A6B0A" />

      {/* ── Header */}
      <LinearGradient
        colors={['#1A6B0A', '#2E8B1A', '#4CAF30']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.hDec1} />
        <View style={styles.hDec2} />

        {/* Nav row */}
        <View style={styles.navRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>
          <View style={styles.navCenter}>
            <Text style={styles.headerTitle}>📊 APMC Yards</Text>
            <Text style={styles.headerSub}>
              {stateName} · {totalShowing} yards
              {enriching ? '  ⏳' : ''}
            </Text>
          </View>
          <TouchableOpacity onPress={() => loadLiveData(true)} style={styles.refreshBtn}>
            <Text style={styles.refreshText}>⟳</Text>
          </TouchableOpacity>
        </View>

        {/* Search */}
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search yard, district, crop..."
            placeholderTextColor="rgba(255,255,255,0.5)"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.clearText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </LinearGradient>

      {/* ── District filter chips */}
      <View style={styles.filterBar}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {districts.map((d, i) => {
            const active = activeDistrict === d;
            const idx = i - 1;
            const color = idx >= 0 ? DISTRICT_COLORS[idx % DISTRICT_COLORS.length] : '#10B981';
            return (
              <TouchableOpacity
                key={d}
                style={[styles.chip, active && { backgroundColor: color + '18', borderColor: color }]}
                onPress={() => setActiveDistrict(d)}
              >
                <Text style={[styles.chipText, active && { color, fontWeight: '800' }]}>{d}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* ── Section List */}
      <SectionList
        sections={filteredSections}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={true}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadLiveData(true)}
            colors={['#2E8B1A']}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyIcon}>🔍</Text>
            <Text style={styles.emptyText}>No yards found for "{search}"</Text>
          </View>
        }
        ListFooterComponent={
          totalShowing > 0 ? (
            <Text style={styles.footer}>
              🌾 {totalShowing} APMC yards · data.gov.in Agmarknet
            </Text>
          ) : null
        }
      />
    </View>
  );
};

export default MandiYardListScreen;

// ─── Styles ──────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F3F4F8' },

  header: {
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(16),
    overflow: 'hidden',
  },
  hDec1: {
    position: 'absolute', width: scale(200), height: scale(200), borderRadius: scale(100),
    backgroundColor: 'rgba(255,255,255,0.06)', top: -scale(60), right: -scale(50),
  },
  hDec2: {
    position: 'absolute', width: scale(100), height: scale(100), borderRadius: scale(50),
    backgroundColor: 'rgba(255,255,255,0.04)', bottom: scale(0), left: scale(20),
  },

  navRow: { flexDirection: 'row', alignItems: 'center', marginBottom: verticalScale(14) },
  backBtn: {
    width: scale(36), height: scale(36), borderRadius: scale(18),
    backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center',
  },
  backText: { fontSize: moderateScale(24), color: '#fff', lineHeight: moderateScale(28) },
  navCenter: { flex: 1, alignItems: 'center' },
  headerTitle: { fontSize: moderateScale(18), fontWeight: '900', color: '#fff' },
  headerSub: { fontSize: moderateScale(12), color: 'rgba(255,255,255,0.75)', marginTop: verticalScale(2) },
  refreshBtn: {
    width: scale(36), height: scale(36), borderRadius: scale(18),
    backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center',
  },
  refreshText: { fontSize: moderateScale(20), color: '#fff' },

  searchBox: {
    flexDirection: 'row', alignItems: 'center', gap: scale(8),
    backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: moderateScale(14),
    paddingHorizontal: scale(14), paddingVertical: verticalScale(10),
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
  },
  searchIcon: { fontSize: moderateScale(16) },
  searchInput: { flex: 1, fontSize: moderateScale(14), color: '#fff', fontWeight: '600' },
  clearText: { fontSize: moderateScale(14), color: 'rgba(255,255,255,0.7)' },

  filterBar: {
    backgroundColor: '#fff',
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
    paddingVertical: verticalScale(10),
  },
  filterRow: { paddingHorizontal: scale(16), gap: scale(8) },
  chip: {
    paddingHorizontal: scale(14), paddingVertical: verticalScale(6),
    backgroundColor: '#F9FAFB', borderRadius: moderateScale(20),
    borderWidth: 1, borderColor: '#E5E7EB',
  },
  chipText: { fontSize: moderateScale(12), fontWeight: '600', color: '#6B7280' },

  listContent: { paddingBottom: verticalScale(100) },

  // Section header
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', gap: scale(8),
    backgroundColor: '#F8FAFC',
    paddingHorizontal: scale(16), paddingVertical: verticalScale(10),
    borderBottomWidth: 1, borderBottomColor: '#E5E7EB',
    borderTopWidth: 1, borderTopColor: '#E5E7EB',
  },
  sectionDot: { width: scale(10), height: scale(10), borderRadius: scale(5) },
  sectionTitle: { fontSize: moderateScale(14), fontWeight: '900', color: '#111827' },
  sectionGu: { fontSize: moderateScale(13), color: '#6B7280', fontWeight: '600' },
  sectionCount: {
    marginLeft: 'auto', paddingHorizontal: scale(10), paddingVertical: verticalScale(3),
    borderRadius: moderateScale(10),
  },
  sectionCountText: { fontSize: moderateScale(11), fontWeight: '800' },

  // Card
  card: {
    flexDirection: 'row', backgroundColor: '#fff',
    marginHorizontal: scale(12), marginTop: scale(8),
    borderRadius: moderateScale(16), overflow: 'hidden',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  cardAccent: { width: scale(4) },
  cardBody: { flex: 1, padding: scale(13) },

  cardTop: { flexDirection: 'row', alignItems: 'center', gap: scale(10), marginBottom: verticalScale(8) },
  iconWrap: {
    width: scale(38), height: scale(38), borderRadius: scale(10),
    justifyContent: 'center', alignItems: 'center',
  },
  iconText: { fontSize: moderateScale(20) },
  titleWrap: { flex: 1 },
  marketName: { fontSize: moderateScale(14), fontWeight: '800', color: '#111827' },
  districtLabel: { fontSize: moderateScale(10), color: '#9CA3AF', fontWeight: '600', marginTop: verticalScale(1) },
  chevron: {
    width: scale(26), height: scale(26), borderRadius: scale(13),
    backgroundColor: '#F3F4F6', justifyContent: 'center', alignItems: 'center',
  },
  chevronText: { fontSize: moderateScale(18), color: '#9CA3AF', lineHeight: moderateScale(22) },

  // Live data
  liveRow: {},
  pillScroll: { marginBottom: verticalScale(8) },
  pill: {
    paddingHorizontal: scale(8), paddingVertical: verticalScale(3),
    borderRadius: moderateScale(8), borderWidth: 1, marginRight: scale(6),
  },
  pillText: { fontSize: moderateScale(11), fontWeight: '700' },
  pillMore: {
    paddingHorizontal: scale(8), paddingVertical: verticalScale(3),
    borderRadius: moderateScale(8), backgroundColor: '#F3F4F6',
    justifyContent: 'center',
  },
  pillMoreText: { fontSize: moderateScale(11), color: '#9CA3AF', fontWeight: '700' },

  statsRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: scale(4) },
  stat: { flexDirection: 'row', alignItems: 'center', gap: scale(3) },
  statIcon: { fontSize: moderateScale(11) },
  statVal: { fontSize: moderateScale(11), fontWeight: '700', color: '#374151' },
  statDot: { width: scale(3), height: scale(3), borderRadius: scale(2), backgroundColor: '#D1D5DB' },

  noLiveRow: { paddingVertical: verticalScale(4) },
  noLiveText: { fontSize: moderateScale(11), color: '#9CA3AF', fontWeight: '500' },

  emptyWrap: { padding: scale(40), alignItems: 'center', gap: verticalScale(10) },
  emptyIcon: { fontSize: moderateScale(40) },
  emptyText: { fontSize: moderateScale(14), color: '#9CA3AF', textAlign: 'center' },

  footer: {
    fontSize: moderateScale(11), color: '#9CA3AF', textAlign: 'center',
    padding: scale(20),
  },
});
