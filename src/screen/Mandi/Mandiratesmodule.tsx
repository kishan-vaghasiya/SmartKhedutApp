// MandiRatesModule.js
// SmartKhedut App — મંડી ભાવ Module
// ✅ Fixed: Beautiful gradient header — same fix as GovtSchemesModule

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  TextInput,
  StatusBar,
  SafeAreaView,
  Animated,
  RefreshControl,
  Platform,
} from 'react-native';

// ─────────────────────────────────────────────────────────────────────────────
// ✅ GRADIENT INSTALL (same as GovtSchemesModule):
//    npm install react-native-linear-gradient
//    cd ios && pod install      ← iOS only
// ─────────────────────────────────────────────────────────────────────────────
import LinearGradient from 'react-native-linear-gradient';

// ─── DATA ────────────────────────────────────────────────────────────────────

const CROP_CATEGORIES = ['બધા', 'અનાજ', 'કઠોળ', 'તેલિબીયા', 'શાકભાજી', 'ફળ', 'મસાલા'];

const MARKETS = ['બધા', 'Rajkot', 'Ahmedabad', 'Gondal', 'Unjha', 'Mehsana', 'Surat'];

const MANDI_DATA = [
  // અનાજ
  {
    id: '1', cropGuj: 'ઘઉં', crop: 'Wheat', category: 'અનાજ', icon: '🌾',
    market: 'Ahmedabad', marketGuj: 'અમદાવાદ APMC',
    price: 2275, prevPrice: 2315, unit: 'ક્વિન્ટલ',
    minPrice: 2200, maxPrice: 2350, quality: 'FAQ', arrivals: '2,450 Qtl',
  },
  {
    id: '2', cropGuj: 'ડાંગર', crop: 'Paddy', category: 'અનાજ', icon: '🌾',
    market: 'Surat', marketGuj: 'સુરત APMC',
    price: 2180, prevPrice: 2100, unit: 'ક્વિન્ટલ',
    minPrice: 2050, maxPrice: 2250, quality: 'Medium', arrivals: '1,800 Qtl',
  },
  {
    id: '3', cropGuj: 'મકાઈ', crop: 'Maize', category: 'અનાજ', icon: '🌽',
    market: 'Mehsana', marketGuj: 'મહેસાણા APMC',
    price: 1920, prevPrice: 1950, unit: 'ક્વિન્ટલ',
    minPrice: 1870, maxPrice: 2000, quality: 'Good', arrivals: '950 Qtl',
  },
  // કઠોળ
  {
    id: '4', cropGuj: 'તુવેર', crop: 'Toor Dal', category: 'કઠોળ', icon: '🫘',
    market: 'Gondal', marketGuj: 'ગોંડલ APMC',
    price: 9100, prevPrice: 8900, unit: 'ક્વિન્ટલ',
    minPrice: 8800, maxPrice: 9400, quality: 'Bold', arrivals: '320 Qtl',
  },
  {
    id: '5', cropGuj: 'ચણા', crop: 'Chana', category: 'કઠોળ', icon: '🟡',
    market: 'Rajkot', marketGuj: 'રાજકોટ APMC',
    price: 5600, prevPrice: 5550, unit: 'ક્વિન્ટલ',
    minPrice: 5400, maxPrice: 5750, quality: 'FAQ', arrivals: '510 Qtl',
  },
  {
    id: '6', cropGuj: 'મઠ', crop: 'Moth Dal', category: 'કઠોળ', icon: '🟤',
    market: 'Ahmedabad', marketGuj: 'અમદાવાદ APMC',
    price: 7200, prevPrice: 7400, unit: 'ક્વિન્ટલ',
    minPrice: 7000, maxPrice: 7500, quality: 'Medium', arrivals: '180 Qtl',
  },
  // તેલિબીયા
  {
    id: '7', cropGuj: 'મગફળી', crop: 'Groundnut', category: 'તેલિબીયા', icon: '🥜',
    market: 'Rajkot', marketGuj: 'રાજકોટ APMC',
    price: 6200, prevPrice: 6080, unit: 'ક્વિન્ટલ',
    minPrice: 6000, maxPrice: 6400, quality: 'Bold', arrivals: '1,250 Qtl',
  },
  {
    id: '8', cropGuj: 'સોયાબીન', crop: 'Soybean', category: 'તેલિબીયા', icon: '🌿',
    market: 'Ahmedabad', marketGuj: 'અમદાવાદ APMC',
    price: 4400, prevPrice: 4500, unit: 'ક્વિન્ટલ',
    minPrice: 4300, maxPrice: 4600, quality: 'Yellow', arrivals: '740 Qtl',
  },
  {
    id: '9', cropGuj: 'એરંડા', crop: 'Castor', category: 'તેલિબીયા', icon: '🌱',
    market: 'Unjha', marketGuj: 'ઉંઝા APMC',
    price: 6850, prevPrice: 6750, unit: 'ક્વિન્ટલ',
    minPrice: 6700, maxPrice: 7000, quality: 'FAQ', arrivals: '2,100 Qtl',
  },
  // શાકભાજી
  {
    id: '10', cropGuj: 'ડુંગળી', crop: 'Onion', category: 'શાકભાજી', icon: '🧅',
    market: 'Mahuva', marketGuj: 'માહુવા APMC',
    price: 1800, prevPrice: 1860, unit: 'ક્વિન્ટલ',
    minPrice: 1650, maxPrice: 2000, quality: 'Local', arrivals: '4,500 Qtl',
  },
  {
    id: '11', cropGuj: 'ટામેટા', crop: 'Tomato', category: 'શાકભાજી', icon: '🍅',
    market: 'Surat', marketGuj: 'સુરત APMC',
    price: 2400, prevPrice: 1900, unit: 'ક્વિન્ટલ',
    minPrice: 2200, maxPrice: 2800, quality: 'Desi', arrivals: '880 Qtl',
  },
  {
    id: '12', cropGuj: 'બટાટા', crop: 'Potato', category: 'શાકભાજી', icon: '🥔',
    market: 'Mehsana', marketGuj: 'મહેસાણા APMC',
    price: 1200, prevPrice: 1300, unit: 'ક્વિન્ટલ',
    minPrice: 1100, maxPrice: 1400, quality: 'Medium', arrivals: '3,200 Qtl',
  },
  // ફળ
  {
    id: '13', cropGuj: 'કેળા', crop: 'Banana', category: 'ફળ', icon: '🍌',
    market: 'Surat', marketGuj: 'સુરત APMC',
    price: 1500, prevPrice: 1480, unit: 'ક્વિન્ટલ',
    minPrice: 1400, maxPrice: 1650, quality: 'G9', arrivals: '650 Qtl',
  },
  {
    id: '14', cropGuj: 'કેરી', crop: 'Mango', category: 'ફળ', icon: '🥭',
    market: 'Ahmedabad', marketGuj: 'અમદાવાદ APMC',
    price: 4800, prevPrice: 4200, unit: 'ક્વિન્ટલ',
    minPrice: 4200, maxPrice: 5500, quality: 'Kesar', arrivals: '290 Qtl',
  },
  // મસાલા
  {
    id: '15', cropGuj: 'જીરું', crop: 'Cumin', category: 'મસાલા', icon: '🌿',
    market: 'Unjha', marketGuj: 'ઉંઝા APMC',
    price: 26500, prevPrice: 27000, unit: 'ક્વિન્ટલ',
    minPrice: 25500, maxPrice: 27500, quality: 'Bold', arrivals: '1,800 Qtl',
  },
  {
    id: '16', cropGuj: 'ધાણા', crop: 'Coriander', category: 'મસાલા', icon: '🌱',
    market: 'Unjha', marketGuj: 'ઉંઝા APMC',
    price: 8200, prevPrice: 8000, unit: 'ક્વિન્ટલ',
    minPrice: 7900, maxPrice: 8600, quality: 'Eagle', arrivals: '560 Qtl',
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const getPriceChange = (price, prev) => {
  const diff = price - prev;
  const pct = ((diff / prev) * 100).toFixed(1);
  return { diff, pct, up: diff >= 0 };
};

const formatPrice = (price) =>
  price >= 1000 ? '₹' + price.toLocaleString('en-IN') : '₹' + price;

// ─── MAIN SCREEN ──────────────────────────────────────────────────────────────

export default function MandiRatesModule({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('બધા');
  const [selectedMarket, setSelectedMarket] = useState('બધા');
  const [searchText, setSearchText] = useState<string>('');
  const [sortBy, setSortBy] = useState('default');
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState('10:30 AM');
  const [expandedId, setExpandedId] = useState<any>(null);

  // Pulsing "Live" dot animation
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 0.3, duration: 700, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1,   duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
    }, 1500);
  };

  const filteredData = MANDI_DATA.filter((item) => {
    const matchCat    = selectedCategory === 'બધા' || item.category === selectedCategory;
    const matchMarket = selectedMarket   === 'બધા' || item.market   === selectedMarket;
    const matchSearch =
      searchText === '' ||
      item.cropGuj.includes(searchText) ||
      item.crop.toLowerCase().includes(searchText.toLowerCase());
    return matchCat && matchMarket && matchSearch;
  }).sort((a, b) => {
    if (sortBy === 'price_asc')  return a.price - b.price;
    if (sortBy === 'price_desc') return b.price - a.price;
    if (sortBy === 'change') {
      return Math.abs(b.price - b.prevPrice) - Math.abs(a.price - a.prevPrice);
    }
    return 0;
  });

  const upCount   = MANDI_DATA.filter((d) => d.price >= d.prevPrice).length;
  const downCount = MANDI_DATA.length - upCount;

  const sortLabel =
    sortBy === 'default'    ? '⇅ Sort'     :
    sortBy === 'price_desc' ? '↓ ₹ High'  :
    sortBy === 'price_asc'  ? '↑ ₹ Low'   : '🔥 Change';

  return (
    <SafeAreaView style={styles.safe}>

      {/* ✅ KEY FIX 1 — translucent so gradient bleeds into status bar on Android */}
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      {/* ══════════════════════════════════════════════════════════════════
          ✅ BEAUTIFUL GRADIENT HEADER  (orange-amber diagonal gradient)
          Same pattern as GovtSchemesModule header fix
      ══════════════════════════════════════════════════════════════════ */}
      <LinearGradient
        colors={['#bf360c', '#e64a19', '#e65100', '#ff6d00']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        {/* Decorative circles for depth */}
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />
        <View style={styles.decorCircle3} />

        {/* ✅ KEY FIX 2 — push content below translucent status bar on Android */}
        <View style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 28) : 0 }}>

          {/* ── Row 1: Back · Title + Live badge · Refresh time ── */}
          <View style={styles.headerTopRow}>

            {/* Back button — circular frosted */}
            <TouchableOpacity
              onPress={() => navigation?.goBack()}
              style={styles.backBtnOuter}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <View style={styles.backBtnInner}>
                <Text style={styles.backIcon}>‹</Text>
              </View>
            </TouchableOpacity>

            {/* Title block */}
            <View style={styles.headerTitleBlock}>
              <Text style={styles.headerEmoji}>📊</Text>
              <View>
                <View style={styles.headerNameRow}>
                  <Text style={styles.headerTitle}>મંડી ભાવ</Text>
                  {/* Pulsing Live badge */}
                  <View style={styles.liveBadge}>
                    <Animated.View style={[styles.liveDot, { opacity: pulseAnim }]} />
                    <Text style={styles.liveText}>LIVE</Text>
                  </View>
                </View>
                <Text style={styles.headerSubtitle}>
                  છેલ્લો update: {lastUpdated} · {MANDI_DATA.length} Crops
                </Text>
              </View>
            </View>

          </View>

          {/* ── Row 2: Stats strip (Total · Up · Down · Markets) ── */}
          <View style={styles.headerStatsRow}>
            {[
              { emoji: '🌾', num: MANDI_DATA.length, label: 'Total Crops' },
              { emoji: '📈', num: `▲ ${upCount}`,    label: 'ભાવ વધ્યો',  numColor: '#b9f6ca' },
              { emoji: '📉', num: `▼ ${downCount}`,  label: 'ભાવ ઘટ્યો',  numColor: '#ffcdd2' },
              { emoji: '🏪', num: MARKETS.length - 1, label: 'Markets' },
            ].map((stat, i, arr) => (
              <React.Fragment key={stat.label}>
                <View style={styles.headerStatItem}>
                  <Text style={styles.headerStatEmoji}>{stat.emoji}</Text>
                  <Text style={[styles.headerStatNum, stat.numColor ? { color: stat.numColor } : {}]}>
                    {stat.num}
                  </Text>
                  <Text style={styles.headerStatLabel}>{stat.label}</Text>
                </View>
                {i < arr.length - 1 && <View style={styles.statDivider} />}
              </React.Fragment>
            ))}
          </View>

        </View>
      </LinearGradient>
      {/* ══════════════════════════════════════════════════════════════════ */}

      {/* ── Search Bar ── */}
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="પાક શોધો... (ઘઉં, ટામેટા, જીરું)"
          placeholderTextColor="#aaa"
          value={searchText}
          onChangeText={setSearchText}
        />
        {searchText !== '' && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Text style={{ color: '#888', fontSize: 16 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

  <View style={{ paddingBottom: 8,paddingTop: 8 }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterRow}
      >
        {CROP_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.filterChip, selectedCategory === cat && styles.filterChipActive]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.filterText, selectedCategory === cat && styles.filterTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
  </View>

      {/* ── Market filter + Sort button ── */}
      <View style={styles.sortRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 6, paddingRight: 8 }}
        >
          {MARKETS.map((mkt) => (
            <TouchableOpacity
              key={mkt}
              style={[styles.marketChip, selectedMarket === mkt && styles.marketChipActive]}
              onPress={() => setSelectedMarket(mkt)}
            >
              <Text style={[styles.marketText, selectedMarket === mkt && styles.marketTextActive]}>
                {mkt === 'બધા' ? '📍 ' + mkt : '🏪 ' + mkt}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={styles.sortBtn}
          onPress={() => {
            const order = ['default', 'price_desc', 'price_asc', 'change'];
            setSortBy(order[(order.indexOf(sortBy) + 1) % order.length]);
          }}
        >
          <Text style={styles.sortBtnText}>{sortLabel}</Text>
        </TouchableOpacity>
      </View>

      {/* ── Mandi List ── */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#e65100']}
            tintColor="#e65100"
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyIcon}>🔎</Text>
            <Text style={styles.emptyText}>કોઈ ભાવ મળ્યો નહીં</Text>
            <Text style={styles.emptySubText}>Filter અથવા Search બદલો</Text>
          </View>
        }
        renderItem={({ item }) => (
          <MandiRow
            item={item}
            expanded={expandedId === item.id}
            onPress={() => setExpandedId(expandedId === item.id ? null : item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}

// ─── MANDI ROW (expandable) ───────────────────────────────────────────────────

function MandiRow({ item, expanded, onPress }) {
  const { diff, pct, up } = getPriceChange(item.price, item.prevPrice);
  const expandAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(expandAnim, {
      toValue: expanded ? 1 : 0,
      duration: 220,
      useNativeDriver: false,
    }).start();
  }, [expanded]);

  const expandedHeight = expandAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 90],
  });

  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.row}>
      {/* Left: icon + crop info */}
      <View style={styles.rowLeft}>
        <View style={styles.cropIconWrap}>
          <Text style={styles.cropIcon}>{item.icon}</Text>
        </View>
        <View>
          <Text style={styles.cropName}>{item.cropGuj}</Text>
          <Text style={styles.cropSubName}>{item.crop} · {item.quality}</Text>
          <Text style={styles.marketName}>📍 {item.marketGuj}</Text>
        </View>
      </View>

      {/* Right: price + change */}
      <View style={styles.rowRight}>
        <Text style={styles.priceText}>{formatPrice(item.price)}</Text>
        <Text style={styles.priceUnit}>/{item.unit}</Text>
        <View style={[styles.changeChip, { backgroundColor: up ? '#e8f5e9' : '#ffebee' }]}>
          <Text style={[styles.changeText, { color: up ? '#2e7d32' : '#c62828' }]}>
            {up ? '▲' : '▼'} ₹{Math.abs(diff)} ({pct}%)
          </Text>
        </View>
        <Text style={styles.expandArrow}>{expanded ? '▲' : '▼'}</Text>
      </View>

      {/* Expanded detail row */}
      <Animated.View style={[styles.expandedBox, { maxHeight: expandedHeight, opacity: expandAnim }]}>
        <View style={styles.expandedGrid}>
          {[
            { label: 'Min Price',    value: formatPrice(item.minPrice) },
            { label: 'Max Price',    value: formatPrice(item.maxPrice) },
            { label: 'કાલ નો ભાવ',  value: formatPrice(item.prevPrice) },
            { label: 'Arrivals',     value: item.arrivals },
          ].map((cell) => (
            <View key={cell.label} style={styles.expandedItem}>
              <Text style={styles.expandedLabel}>{cell.label}</Text>
              <Text style={styles.expandedValue}>{cell.value}</Text>
            </View>
          ))}
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff8f5' },

  // ✅ GRADIENT HEADER — overflow:hidden clips decorative circles
  headerGradient: {
    paddingHorizontal: 16,
    paddingBottom: 20,
    overflow: 'hidden',
  },

  // Decorative circles
  decorCircle1: {
    position: 'absolute',
    width: 200, height: 200, borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: -50, right: -50,
  },
  decorCircle2: {
    position: 'absolute',
    width: 130, height: 130, borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: -35, left: 5,
  },
  decorCircle3: {
    position: 'absolute',
    width: 70, height: 70, borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: 18, right: 115,
  },

  // Row 1
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 12,
    gap: 10,
  },

  // Circular back button (frosted glass look)
  backBtnOuter: {},
  backBtnInner: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '300',
    lineHeight: 30,
    marginTop: -1,
  },

  headerTitleBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerEmoji: { fontSize: 28 },

  headerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 11,
    marginTop: 2,
  },

  // Pulsing Live badge
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  liveDot: {
    width: 7, height: 7, borderRadius: 4,
    backgroundColor: '#76ff03',
  },
  liveText: {
    color: '#fff',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },

  // Row 2 — stats strip
  headerStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.18)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  headerStatItem: {
    flex: 1,
    alignItems: 'center',
    gap: 1,
  },
  headerStatEmoji: { fontSize: 13 },
  headerStatNum: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
  },
  headerStatLabel: {
    color: 'rgba(255,255,255,0.68)',
    fontSize: 9,
    fontWeight: '500',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    height: 28,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },

  // Search
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 12,
    marginBottom: 4,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ffe0cc',
    elevation: 2,
    shadowColor: '#e65100',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  searchIcon: { fontSize: 15, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },

  // Category filter chips
  filterScroll: { maxHeight: 42 },
  filterRow: { paddingHorizontal: 12, gap: 7, alignItems: 'center' ,},
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  filterChipActive: { backgroundColor: '#e65100', borderColor: '#e65100' },
  filterText: { fontSize: 12, color: '#555', fontWeight: '500' },
  filterTextActive: { color: '#fff', fontWeight: '700' },

  // Market + Sort row
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  marketChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  marketChipActive: { backgroundColor: '#fff3e0', borderColor: '#e65100' },
  marketText: { fontSize: 11, color: '#666' },
  marketTextActive: { color: '#e65100', fontWeight: '700' },
  sortBtn: {
    backgroundColor: '#e65100',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
    marginLeft: 4,
  },
  sortBtnText: { color: '#fff', fontSize: 11, fontWeight: '700' },

  // List
  listContent: { padding: 12, paddingTop: 4 },

  // Mandi row card
  row: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#ffe0cc',
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    elevation: 2,
    shadowColor: '#e65100',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 10 },
  cropIconWrap: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: '#fff3e0',
    alignItems: 'center', justifyContent: 'center',
  },
  cropIcon: { fontSize: 22 },
  cropName: { fontSize: 14, fontWeight: '700', color: '#2a1200' },
  cropSubName: { fontSize: 11, color: '#888', marginTop: 1 },
  marketName: { fontSize: 10, color: '#e65100', marginTop: 2, fontWeight: '500' },

  rowRight: { alignItems: 'flex-end', gap: 3 },
  priceText: { fontSize: 17, fontWeight: '800', color: '#bf360c' },
  priceUnit: { fontSize: 10, color: '#aaa', marginTop: -4 },
  changeChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  changeText: { fontSize: 11, fontWeight: '700' },
  expandArrow: { fontSize: 9, color: '#bbb', marginTop: 2 },

  // Expandable detail
  expandedBox: { width: '100%', overflow: 'hidden', marginTop: 4 },
  expandedGrid: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#fff3e0',
    paddingTop: 10,
    flexWrap: 'wrap',
  },
  expandedItem: { flex: 1, alignItems: 'center', minWidth: '25%', paddingVertical: 4 },
  expandedLabel: { fontSize: 10, color: '#aaa', marginBottom: 2 },
  expandedValue: { fontSize: 13, fontWeight: '700', color: '#333' },

  // Empty state
  emptyWrap: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 40, marginBottom: 8 },
  emptyText: { color: '#555', fontSize: 15, fontWeight: '600' },
  emptySubText: { color: '#aaa', fontSize: 12, marginTop: 4 },
});