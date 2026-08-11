import React, { useState, useRef, useEffect, useCallback } from 'react';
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
  Platform,
  ActivityIndicator,
  RefreshControl,
  Modal,
  BackHandler,
} from 'react-native';
import { WebView } from 'react-native-webview';
import LinearGradient from 'react-native-linear-gradient';
import { useLanguage } from '../../context/LanguageContext';

const GOV_API_KEY = '579b464db66ec23bdd000001e6bac86f031449a568a3ef68254ae849';
const MANDI_RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';

async function fetchMandiPrices({ state = 'Gujarat', limit = 100 } = {}) {
  const url =
    `https://api.data.gov.in/resource/${MANDI_RESOURCE_ID}` +
    `?api-key=${GOV_API_KEY}&format=json&limit=${limit}&offset=0`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`Server error: ${res.status}`);

    const json = await res.json();
    const records = json.records ?? [];
    const filtered = records.filter(
      r => (r.state ?? r.State ?? '').toLowerCase() === state.toLowerCase()
    );
    return filtered.length > 0 ? filtered : records;
  } catch (e: any) {
    clearTimeout(timeout);
    if (e?.name === 'AbortError') throw new Error('Timeout — internet slow hai');
    if (e?.message === 'Network request failed') throw new Error('Internet nahi hai');
    throw e;
  }
}

const MYSCHEME_BASE = 'https://www.myscheme.gov.in';

const SCHEME_PAGES = [
  {
    id: '1',
    nameGuj: 'પ્રધાનમંત્રી કિસાન સન્માન નિધિ',
    name: 'PM Kisan Samman Nidhi',
    icon: '🌾',
    category: 'PM યોજના',
    benefit: '₹6,000/વર્ષ',
    color: '#1b5e20',
    bgColor: '#e8f5e9',
    borderColor: '#66bb6a',
    url: 'https://www.myscheme.gov.in/schemes/pmksny',
  },
  {
    id: '2',
    nameGuj: 'કિસાન ક્રેડિટ કાર્ડ',
    name: 'Kisan Credit Card (KCC)',
    icon: '💳',
    category: 'લોન',
    benefit: '₹3 લાખ Loan',
    color: '#e65100',
    bgColor: '#fff3e0',
    borderColor: '#ffa726',
    url: 'https://www.myscheme.gov.in/schemes/kcc',
  },
  {
    id: '3',
    nameGuj: 'પ્રધાનમંત્રી ફસલ વીમા યોજના',
    name: 'PM Fasal Bima Yojana',
    icon: '🛡️',
    category: 'વીમો',
    benefit: '90% Subsidy',
    color: '#1565c0',
    bgColor: '#e3f2fd',
    borderColor: '#42a5f5',
    url: 'https://www.myscheme.gov.in/schemes/pmfby',
  },
  {
    id: '4',
    nameGuj: 'PM કૃષિ સિંચાઈ યોજના',
    name: 'PM Krishi Sinchayi Yojana',
    icon: '💧',
    category: 'સબસિડી',
    benefit: '55% Subsidy',
    color: '#00695c',
    bgColor: '#e0f2f1',
    borderColor: '#26a69a',
    url: 'https://www.myscheme.gov.in/schemes/pmksy-pdmc',
  },
  {
    id: '5',
    nameGuj: 'ગુજરાત ખેડૂત સહાય (I-Khedut)',
    name: 'iKhedut — Gujarat Farmer Portal',
    icon: '🏛️',
    category: 'ગુજરાત',
    benefit: 'ₙ+ Schemes',
    color: '#4a148c',
    bgColor: '#f3e5f5',
    borderColor: '#ab47bc',
    url: 'https://ikhedut.gujarat.gov.in/',
  },
  {
    id: '6',
    nameGuj: 'માટી સ્વાસ્થ્ય Card',
    name: 'Soil Health Card Scheme',
    icon: '🧪',
    category: 'PM યોજના',
    benefit: 'Free Soil Test',
    color: '#4e342e',
    bgColor: '#efebe9',
    borderColor: '#a1887f',
    url: 'https://www.myscheme.gov.in/schemes/shcs',
  },
  {
    id: '7',
    nameGuj: 'પ્રધાનમંત્રી કૃષિ વિકાસ યોજના',
    name: 'Rashtriya Krishi Vikas Yojana',
    icon: '🌱',
    category: 'PM યોજના',
    benefit: 'Infrastructure Aid',
    color: '#33691e',
    bgColor: '#f1f8e9',
    borderColor: '#8bc34a',
    url: 'https://www.myscheme.gov.in/schemes/rkvy',
  },
  {
    id: '8',
    nameGuj: 'Gujarat ના બધા ખેડૂત Schemes',
    name: 'All Gujarat Farmer Schemes',
    icon: '🗺️',
    category: 'ગુજરાત',
    benefit: '100+ Schemes',
    color: '#880e4f',
    bgColor: '#fce4ec',
    borderColor: '#e91e63',
    url: 'https://www.myscheme.gov.in/search/state/Gujarat',
  },
];

const CATEGORIES = ['બધી', 'PM યોજના', 'લોન', 'સબસિડી', 'વીમો', 'ગુજરાત', 'મંડી ભાવ'];

function InAppBrowser({ visible, url, title, onClose }) {
  const webRef = useRef<any>(null);
  const [canGoBack, setCanGoBack] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [pageTitle, setPageTitle] = useState(title ?? '');

  useEffect(() => {
    if (!visible) return;
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack) { webRef.current?.goBack(); return true; }
      onClose(); return true;
    });
    return () => handler.remove();
  }, [visible, canGoBack, onClose]);

  if (!visible || !url) return null;

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={br.safe}>
        <StatusBar barStyle="light-content" backgroundColor="#880e4f" />

        <View style={br.toolbar}>
          <TouchableOpacity onPress={onClose} style={br.closeBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={br.closeIcon}>✕</Text>
          </TouchableOpacity>

          <View style={br.titleWrap}>
            <Text style={br.toolbarTitle} numberOfLines={1}>{pageTitle || title}</Text>
            <Text style={br.toolbarUrl} numberOfLines={1}>{url.replace('https://', '')}</Text>
          </View>

          <TouchableOpacity
            onPress={() => canGoBack && webRef.current?.goBack()}
            style={[br.navBtn, !canGoBack && { opacity: 0.3 }]}
            disabled={!canGoBack}
          >
            <Text style={br.navIcon}>‹</Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <View style={br.loadBar}>
            <View style={br.loadBarFill} />
          </View>
        )}

        <WebView
          ref={webRef}
          source={{ uri: url }}
          style={{ flex: 1 }}
          onNavigationStateChange={nav => {
            setCanGoBack(nav.canGoBack);
            if (nav.title) setPageTitle(nav.title);
          }}
          onLoadStart={() => setLoading(true)}
          onLoadEnd={() => setLoading(false)}
          javaScriptEnabled
          domStorageEnabled
          startInLoadingState
          renderLoading={() => (
            <View style={br.webLoader}>
              <ActivityIndicator size="large" color="#880e4f" />
              <Text style={br.webLoaderText}>myScheme.gov.in ખોલી રહ્યા છે…</Text>
            </View>
          )}
        />
        <View style={br.bottomBar}>
          <Text style={br.govBadge}>🏛️ Government of India — Official Page</Text>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

function SchemeCard({ scheme, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.card, { backgroundColor: scheme.bgColor, borderLeftColor: scheme.borderColor }]}
    >
      <View style={styles.cardTop}>
        <View style={[styles.iconCircle, { backgroundColor: scheme.color + '22' }]}>
          <Text style={styles.iconText}>{scheme.icon}</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={[styles.cardName, { color: scheme.color }]}>{scheme.nameGuj}</Text>
          <Text style={styles.cardEnName}>{scheme.name}</Text>
        </View>
        <View style={[styles.categoryPill, { backgroundColor: scheme.color + '18' }]}>
          <Text style={[styles.categoryText, { color: scheme.color }]}>{scheme.category}</Text>
        </View>
      </View>

      <View style={styles.cardBottom}>
        <View style={[styles.benefitChip, { backgroundColor: scheme.color }]}>
          <Text style={styles.benefitChipText}>{scheme.benefit}</Text>
        </View>
        <View style={{ flex: 1 }} />
        <View style={styles.liveChip}>
          <Text style={styles.liveDot}>●</Text>
          <Text style={styles.liveText}>myScheme.gov.in</Text>
        </View>
      </View>

      <View style={styles.cardArrow}>
        <Text style={[styles.cardArrowText, { color: scheme.color }]}>
          સંપૂર્ણ વિગત જુઓ →
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function MandiCard({ item }) {
  const crop = item.commodity ?? item.Commodity ?? '—';
  const market = item.market ?? item.Market ?? '—';
  const district = item.district ?? item.District ?? '';
  const variety = item.variety ?? item.Variety ?? '';
  const grade = item.grade ?? item.Grade ?? '';
  const minP = item.min_price ?? '?';
  const maxP = item.max_price ?? '?';
  const modal = item.modal_price ?? '?';
  const date = item.arrival_date ?? '';

  return (
    <View style={ms.card}>
      <View style={ms.cardTop}>
        <View style={ms.cropIconWrap}>
          <Text style={ms.cropIcon}>🌿</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={ms.cropName}>{crop}</Text>
          {(variety || grade) ? (
            <Text style={ms.varietyText}>{variety}{variety && grade ? ' · ' : ''}{grade}</Text>
          ) : null}
          <Text style={ms.marketName}>🏪 {market}{district ? `, ${district}` : ''}</Text>
        </View>
        <View style={ms.modalChip}>
          <Text style={ms.modalLabel}>Modal</Text>
          <Text style={ms.modalPrice}>₹{modal}</Text>
        </View>
      </View>

      <View style={ms.priceRow}>
        <View style={ms.priceBox}>
          <Text style={ms.priceLabel}>ઓછો</Text>
          <Text style={[ms.priceVal, { color: '#c62828' }]}>₹{minP}</Text>
        </View>
        <View style={ms.priceDivider} />
        <View style={ms.priceBox}>
          <Text style={ms.priceLabel}>Modal</Text>
          <Text style={[ms.priceVal, { color: '#1b5e20', fontWeight: '800' }]}>₹{modal}</Text>
        </View>
        <View style={ms.priceDivider} />
        <View style={ms.priceBox}>
          <Text style={ms.priceLabel}>વધુ</Text>
          <Text style={[ms.priceVal, { color: '#e65100' }]}>₹{maxP}</Text>
        </View>
      </View>

      {date ? <Text style={ms.dateText}>📅 {date} · પ્રતિ ક્વિન્ટલ</Text>
        : <Text style={ms.dateText}>પ્રતિ ક્વિન્ટલ</Text>}
    </View>
  );
}

function MandiBhavSection() {
  const [prices, setPrices] = useState<any[]>([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState<any>(null);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<any>(null);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true); else setStatus('loading');
    setError(null);
    try {
      const records = await fetchMandiPrices({ state: 'Gujarat', limit: 100 });
      setPrices(records);
      setLastUpdated(new Date().toLocaleTimeString('gu-IN'));
      setStatus('success');
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : 'Data could not be loaded';
      setError(message); setStatus('error');
    } finally { setRefreshing(false); }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (status === 'loading') return (
    <View style={ms.loadWrap}>
      <ActivityIndicator size="large" color="#1b5e20" />
      <Text style={ms.loadText}>ભાવ આવી રહ્યા છે…</Text>
      <Text style={ms.loadSub}>data.gov.in · Ministry of Agriculture</Text>
    </View>
  );

  if (status === 'error') return (
    <View style={ms.errorWrap}>
      <Text style={ms.errorIcon}>⚠️</Text>
      <Text style={ms.errorTitle}>ડેટા લોડ ન થયો</Text>
      <Text style={ms.errorMsg}>{error}</Text>
      <TouchableOpacity style={ms.retryBtn} onPress={() => load()}>
        <Text style={ms.retryTxt}>↺ ફરી કોશિષ</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={ms.sourceBadge}>
        <Text style={ms.sourceDot}>●</Text>
        <Text style={ms.sourceText}>
          Live · data.gov.in · {prices.length} records{lastUpdated ? ` · ${lastUpdated}` : ''}
        </Text>
      </View>
      <FlatList
        data={prices}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={{ padding: 12, paddingTop: 4, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => load(true)}
            colors={['#1b5e20']} tintColor="#1b5e20" />
        }
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyIcon}>🔎</Text>
            <Text style={styles.emptyText}>Gujarat ના ભાવ ઉપલબ્ધ નથી</Text>
          </View>
        }
        renderItem={({ item }) => <MandiCard item={item} />}
      />
    </View>
  );
}

export default function GovtSchemesModule({ navigation }: any) {
  const { strings } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('બધી');
  const [searchText, setSearchText] = useState<string>('');
  const [browserUrl, setBrowserUrl] = useState<any>(null);
  const [browserTitle, setBrowserTitle] = useState<string>('');
  const [browserVisible, setBrowserVisible] = useState<boolean>(false);

  const openScheme = (scheme) => {
    setBrowserUrl(scheme.url);
    setBrowserTitle(scheme.nameGuj);
    setBrowserVisible(true);
  };

  const isMandi = selectedCategory === 'મંડી ભાવ';

  const filteredSchemes = SCHEME_PAGES.filter(s => {
    const matchCat = selectedCategory === 'બધી' || s.category === selectedCategory;
    const matchSearch = searchText === '' ||
      s.name.toLowerCase().includes(searchText.toLowerCase()) ||
      s.nameGuj.includes(searchText);
    return matchCat && matchSearch;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* HEADER */}
      <LinearGradient
        colors={['#6a0036', '#880e4f', '#ad1457', '#c2185b']}
        start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />
        <View style={styles.decorCircle3} />

        <View style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 28) : 0 }}>
          <View style={styles.headerTopRow}>
            <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtnOuter}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <View style={styles.backBtnInner}>
                <Text style={styles.backIcon}>‹</Text>
              </View>
            </TouchableOpacity>

            <View style={styles.headerTitleBlock}>
              <Text style={styles.headerEmoji}>📋</Text>
              <View>
                <Text style={styles.headerTitle}>{strings.governmentSchemes ?? 'સરકારી યોજનાઓ'}</Text>
                <Text style={styles.headerSubtitle}>myScheme.gov.in · Live Data</Text>
              </View>
            </View>

            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeNum}>{SCHEME_PAGES.length}+</Text>
              <Text style={styles.headerBadgeLbl}>Schemes</Text>
            </View>
          </View>

          <View style={styles.headerStatsRow}>
            {[
              { label: 'PM', count: SCHEME_PAGES.filter(s => s.category === 'PM યોજના').length, emoji: '🏛️' },
              { label: 'લોન', count: SCHEME_PAGES.filter(s => s.category === 'લોન').length, emoji: '💳' },
              { label: 'સબસિડી', count: SCHEME_PAGES.filter(s => s.category === 'સબસિડી').length, emoji: '💧' },
              { label: 'વીમો', count: SCHEME_PAGES.filter(s => s.category === 'વીમો').length, emoji: '🛡️' },
              { label: 'ગુજરાત', count: SCHEME_PAGES.filter(s => s.category === 'ગુજરાત').length, emoji: '🗺️' },
            ].map((stat, i, arr) => (
              <React.Fragment key={stat.label}>
                <View style={styles.headerStatItem}>
                  <Text style={styles.headerStatEmoji}>{stat.emoji}</Text>
                  <Text style={styles.headerStatNum}>{stat.count}</Text>
                  <Text style={styles.headerStatLabel}>{stat.label}</Text>
                </View>
                {i < arr.length - 1 && <View style={styles.statDivider} />}
              </React.Fragment>
            ))}
          </View>
        </View>
      </LinearGradient>

      {/* SEARCH */}
      {!isMandi && (
        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Scheme શોધો…"
            placeholderTextColor="#aaa"
            value={searchText}
            onChangeText={setSearchText}
          />
          {searchText !== '' && (
            <TouchableOpacity onPress={() => setSearchText('')}>
              <Text style={{ color: '#888', fontSize: 16, paddingRight: 4 }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* CATEGORY CHIPS */}
      <View style={{ paddingBottom: 8, paddingTop: 8 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}
          style={styles.catScroll} contentContainerStyle={styles.catRow}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity key={cat}
              style={[
                styles.catChip,
                selectedCategory === cat && styles.catChipActive,
                cat === 'મંડી ભાવ' && styles.catChipMandi,
                cat === 'મંડી ભાવ' && selectedCategory === cat && styles.catChipMandiActive,
              ]}
              onPress={() => setSelectedCategory(cat)}>
              {cat === 'મંડી ભાવ' && <Text style={{ fontSize: 10, marginRight: 3 }}>🌾</Text>}
              <Text style={[styles.catText, selectedCategory === cat && styles.catTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {!isMandi && (
        <View style={styles.liveBanner}>
          <Text style={styles.liveBannerDot}>●</Text>
          <Text style={styles.liveBannerText}>
            Live · myScheme.gov.in (Government of India) — Tap scheme to see real data
          </Text>
        </View>
      )}

      {isMandi ? (
        <MandiBhavSection />
      ) : (
        <FlatList
          data={filteredSchemes}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyIcon}>🔎</Text>
              <Text style={styles.emptyText}>કોઈ scheme મળ્યી નહીં</Text>
            </View>
          }
          renderItem={({ item }) => (
            <SchemeCard scheme={item} onPress={() => openScheme(item)} />
          )}
        />
      )}

      <InAppBrowser
        visible={browserVisible}
        url={browserUrl}
        title={browserTitle}
        onClose={() => setBrowserVisible(false)}
      />
    </SafeAreaView>
  );
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fdf8ff' },

  headerGradient: { paddingHorizontal: 16, paddingBottom: 20, overflow: 'hidden' },
  decorCircle1: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.07)', top: -50, right: -50 },
  decorCircle2: { position: 'absolute', width: 120, height: 120, borderRadius: 60, backgroundColor: 'rgba(255,255,255,0.05)', bottom: -30, left: 10 },
  decorCircle3: { position: 'absolute', width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255,255,255,0.08)', top: 20, right: 110 },

  headerTopRow: { flexDirection: 'row', alignItems: 'center', paddingTop: 14, paddingBottom: 12, gap: 10 },
  backBtnOuter: {},
  backBtnInner: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.18)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  backIcon: { color: '#fff', fontSize: 26, fontWeight: '300', lineHeight: 30, marginTop: -1 },
  headerTitleBlock: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerEmoji: { fontSize: 26 },
  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: 0.3 },
  headerSubtitle: { color: 'rgba(255,255,255,0.65)', fontSize: 11, marginTop: 1 },
  headerBadge: { backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', minWidth: 56 },
  headerBadgeNum: { color: '#fff', fontSize: 20, fontWeight: '800', lineHeight: 22 },
  headerBadgeLbl: { color: 'rgba(255,255,255,0.72)', fontSize: 9, fontWeight: '600', letterSpacing: 0.4 },
  headerStatsRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.18)', borderRadius: 14, paddingVertical: 10, paddingHorizontal: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  headerStatItem: { flex: 1, alignItems: 'center', gap: 1 },
  headerStatEmoji: { fontSize: 13 },
  headerStatNum: { color: '#fff', fontSize: 15, fontWeight: '800' },
  headerStatLabel: { color: 'rgba(255,255,255,0.68)', fontSize: 9, fontWeight: '500', textAlign: 'center' },
  statDivider: { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.18)' },

  searchWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', margin: 12, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#e0e0e0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },

  catScroll: { maxHeight: 44 },
  catRow: { paddingHorizontal: 12, gap: 8, alignItems: 'center' },
  catChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
  catChipActive: { backgroundColor: '#880e4f', borderColor: '#880e4f' },
  catChipMandi: { backgroundColor: '#e8f5e9', borderColor: '#66bb6a' },
  catChipMandiActive: { backgroundColor: '#1b5e20', borderColor: '#1b5e20' },
  catText: { fontSize: 12, color: '#555', fontWeight: '500' },
  catTextActive: { color: '#fff', fontWeight: '700' },

  liveBanner: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12, marginBottom: 4 },
  liveBannerDot: { color: '#2e7d32', fontSize: 8, marginRight: 5 },
  liveBannerText: { fontSize: 10, color: '#555', flex: 1 },

  listContent: { padding: 12, paddingTop: 4, paddingBottom: 100 },

  card: { borderRadius: 16, padding: 14, marginBottom: 12, borderLeftWidth: 5, elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  iconCircle: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  iconText: { fontSize: 22 },
  cardName: { fontSize: 13, fontWeight: '700', marginBottom: 1 },
  cardEnName: { fontSize: 10, color: '#777' },
  categoryPill: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  categoryText: { fontSize: 10, fontWeight: '700' },
  cardBottom: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
  benefitChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  benefitChipText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  liveChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#e8f5e9', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  liveDot: { color: '#2e7d32', fontSize: 7, marginRight: 4 },
  liveText: { fontSize: 9, color: '#2e7d32', fontWeight: '600' },
  cardArrow: { alignItems: 'flex-end' },
  cardArrowText: { fontSize: 12, fontWeight: '700' },

  emptyWrap: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 40, marginBottom: 8 },
  emptyText: { color: '#888', fontSize: 14 },
});

// ─── IN-APP BROWSER STYLES ───────────────────────────────────────────────────
const br = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  toolbar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#880e4f', paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  closeBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  closeIcon: { color: '#fff', fontSize: 14, fontWeight: '700' },
  titleWrap: { flex: 1 },
  toolbarTitle: { color: '#fff', fontSize: 13, fontWeight: '700' },
  toolbarUrl: { color: 'rgba(255,255,255,0.65)', fontSize: 10, marginTop: 1 },
  navBtn: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  navIcon: { color: '#fff', fontSize: 22, fontWeight: '300', lineHeight: 28, marginTop: -2 },
  loadBar: { height: 2, backgroundColor: '#e0e0e0' },
  loadBarFill: { width: '60%', height: 2, backgroundColor: '#880e4f' },
  webLoader: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  webLoaderText: { color: '#555', marginTop: 14, fontSize: 13 },
  bottomBar: { backgroundColor: '#f9f9f9', borderTopWidth: 1, borderTopColor: '#eee', paddingVertical: 8, alignItems: 'center' },
  govBadge: { fontSize: 10, color: '#2e7d32', fontWeight: '600' },
});

// ─── MANDI STYLES ─────────────────────────────────────────────────────────────
const ms = StyleSheet.create({
  loadWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  loadText: { color: '#555', marginTop: 14, fontSize: 14, textAlign: 'center' },
  loadSub: { color: '#aaa', marginTop: 4, fontSize: 11 },
  errorWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  errorIcon: { fontSize: 40, marginBottom: 10 },
  errorTitle: { fontSize: 16, fontWeight: '700', color: '#c62828', marginBottom: 6 },
  errorMsg: { fontSize: 13, color: '#7f1d1d', textAlign: 'center', marginBottom: 18 },
  retryBtn: { backgroundColor: '#1b5e20', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 12 },
  retryTxt: { color: '#fff', fontWeight: '700', fontSize: 14 },
  sourceBadge: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12, marginTop: 6, marginBottom: 2 },
  sourceDot: { color: '#2e7d32', fontSize: 8, marginRight: 5 },
  sourceText: { fontSize: 10, color: '#666' },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, borderLeftWidth: 5, borderLeftColor: '#66bb6a', elevation: 3, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cropIconWrap: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#e8f5e9', alignItems: 'center', justifyContent: 'center' },
  cropIcon: { fontSize: 20 },
  cropName: { fontSize: 14, fontWeight: '700', color: '#1b5e20', marginBottom: 2 },
  varietyText: { fontSize: 10, color: '#999', marginBottom: 1 },
  marketName: { fontSize: 11, color: '#777' },
  modalChip: { backgroundColor: '#e8f5e9', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignItems: 'center' },
  modalLabel: { fontSize: 9, color: '#555', fontWeight: '600' },
  modalPrice: { fontSize: 14, color: '#1b5e20', fontWeight: '800' },
  priceRow: { flexDirection: 'row', backgroundColor: '#f9f9f9', borderRadius: 10, overflow: 'hidden', marginBottom: 8 },
  priceBox: { flex: 1, alignItems: 'center', paddingVertical: 8 },
  priceDivider: { width: 1, backgroundColor: '#e0e0e0', marginVertical: 6 },
  priceLabel: { fontSize: 9, color: '#888', marginBottom: 3 },
  priceVal: { fontSize: 13, fontWeight: '700' },
  dateText: { fontSize: 10, color: '#aaa', textAlign: 'right' },
});
