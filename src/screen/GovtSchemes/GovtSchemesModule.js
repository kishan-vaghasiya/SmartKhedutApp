import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Linking,
  TextInput,
  StatusBar,
  SafeAreaView,
  Animated,
  Modal,
  Platform,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useLanguage } from '../../context/LanguageContext';

const GOV_API_KEY = '579b464db66ec23bdd000001e6bac86f031449a568a3ef68254ae849';
const MANDI_RESOURCE_ID = '9ef84268-d588-465a-a308-a864a43d0070';

async function fetchMandiPrices({ state = 'Gujarat', limit = 20 } = {}) {
  const url =
    `https://api.data.gov.in/resource/${MANDI_RESOURCE_ID}` +
    `?api-key=${GOV_API_KEY}` +
    `&format=json` +
    `&limit=${limit}` +
    `&filters[state]=${encodeURIComponent(state)}`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000); 

  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) throw new Error('API key invalid — data.gov.in par nai key banao');
      throw new Error(`Server error: ${res.status}`);
    }
    const json = await res.json();
    return json.records ?? [];
  } catch (e) {
    clearTimeout(timeout);
    if (e.name === 'AbortError') throw new Error('Request timeout — internet slow hai');
    if (e.message === 'Network request failed') throw new Error('Internet connection nahi hai');
    throw e;
  }
}


const CATEGORIES = ['બધી', 'PM યોજના', 'લોન', 'સબસિડી', 'વીમો', 'ગુજરાત', 'મંડી ભાવ'];

const SCHEMES = [
  {
    id: '1',
    name: 'PM Kisan Samman Nidhi',
    nameGuj: 'પ્રધાનમંત્રી કિસાન સન્માન નિધિ',
    category: 'PM યોજના',
    icon: '🌾',
    benefit: '₹6,000/વર્ષ',
    benefitType: 'Direct Transfer',
    color: '#1b5e20',
    bgColor: '#e8f5e9',
    borderColor: '#66bb6a',
    description:
      'દરેક ખેડૂત પરિવારને વાર્ષિક ₹6,000 ત્રણ હપ્તામાં (₹2,000 × 3) સીધા bank account માં આપવામાં આવે છે. 2 hectare સુધી જમીન ધરાવતા ખેડૂતો apply કરી શકે.',
    eligibility: [
      '2 hectare સુધી ખેતીલાયક જમીન',
      'ભારતીય નાગરિક',
      'Income Tax ભરનાર ન હોવો જોઈએ',
      'આધાર card ફરજિયાત',
    ],
    documents: ['આધાર Card', 'ખેતીવાળી જમીન ના 7/12 ઉતારા', 'Bank Passbook', 'પાસપોર્ટ ફોટો'],
    applyUrl: 'https://pmkisan.gov.in',
    deadline: '30 April 2026',
    deadlineUrgent: true,
    helpline: '155261',
  },
  {
    id: '2',
    name: 'Kisan Credit Card (KCC)',
    nameGuj: 'કિસાન ક્રેડિટ કાર્ડ',
    category: 'લોન',
    icon: '💳',
    benefit: '₹3 લાખ Loan',
    benefitType: '4% વ્યાજ દર',
    color: '#e65100',
    bgColor: '#fff3e0',
    borderColor: '#ffa726',
    description:
      '4% વ્યાજ દરે ₹3 લાખ સુધી ખેતી loan. બિયારણ, ખાતર, ટ્રેક્ટર, સ્પ્રે — બધા ખેતી ખર્ચ માટે વાપરી શકો. ટૂંકા ગાળા ની ખેતી જરૂરિયાત માટે ખૂબ ઉપયોગી.',
    eligibility: [
      'ખેડૂત / ભૂમિ ધારક',
      'ખેત-મજૂર (tenant farmer)',
      'ઉંમર: 18-75 વર્ષ',
    ],
    documents: ['આધાર Card', 'જમીન ના Records', 'Bank Account', 'Passport Photo'],
    applyUrl: 'https://www.pmksy.gov.in',
    deadline: 'Always Open',
    deadlineUrgent: false,
    helpline: '1800-180-1111',
  },
  {
    id: '3',
    name: 'PM Fasal Bima Yojana',
    nameGuj: 'પ્રધાનમંત્રી ફસલ વીમા યોજના',
    category: 'વીમો',
    icon: '🛡️',
    benefit: '90% Premium Subsidy',
    benefitType: 'Crop Insurance',
    color: '#1565c0',
    bgColor: '#e3f2fd',
    borderColor: '#42a5f5',
    description:
      'ખેતી નો પાક નિષ્ફળ જાય, કુદરતી આફત આવે, અથવા ભારે વરસાદ/ઓળા પડે ત્યારે ખેડૂત ભાઈ ને વળતર મળે. ખૂબ ઓછા premium (ખરીફ 2%, રવી 1.5%) માં ₹50,000 સુધીનું protection.',
    eligibility: [
      'ખેતી ધરાવતા ખેડૂત',
      'KCC loan ધારક (ફરજિયાત)',
      'Non-loanee (Optional)',
    ],
    documents: ['7/12 ઉતારા', 'Bank Account', 'Sowing Certificate', 'આધાર Card'],
    applyUrl: 'https://pmfby.gov.in',
    deadline: '31 July 2026',
    deadlineUrgent: false,
    helpline: '1800-200-7710',
  },
  {
    id: '4',
    name: 'PM Krishi Sinchayi Yojana',
    nameGuj: 'PM કૃષિ સિંચાઈ યોજના',
    category: 'સબસિડી',
    icon: '💧',
    benefit: '55% Subsidy',
    benefitType: 'Drip & Sprinkler',
    color: '#00695c',
    bgColor: '#e0f2f1',
    borderColor: '#26a69a',
    description:
      'ટપક (Drip) અને ફુવારા (Sprinkler) irrigation system ખરીદવા માટે 55% સુધી સબ્સિડી. SC/ST ખેડૂત ભાઈ ઓ ને 10% વધારાની સહાય. પાણી ની બચત + ઉત્પાદન વધારો.',
    eligibility: [
      'ખેડૂત (1 acre minimum)',
      'ગ્રામ સભા ખેડૂત',
      'SC/ST — extra 10% subsidy',
    ],
    documents: ['7/12 ઉતારા', 'Quotation from vendor', 'Bank Passbook', 'Photo ID'],
    applyUrl: 'https://pmksy.gov.in',
    deadline: '15 May 2026',
    deadlineUrgent: true,
    helpline: '1800-180-1551',
  },
  {
    id: '5',
    name: 'Gujarat Khedut Sahay Yojana',
    nameGuj: 'ગુજરાત ખેડૂત સહાય યોજના',
    category: 'ગુજરાત',
    icon: '🏛️',
    benefit: '₹25,000 સહાય',
    benefitType: 'State Scheme',
    color: '#4a148c',
    bgColor: '#f3e5f5',
    borderColor: '#ab47bc',
    description:
      'ગુજરાત રાજ્ય ના ખેડૂત ભાઈ ઓ ને કુદરતી આફત (ઓળા, અતિ વૃષ્ટિ, દુષ્કાળ) ની સ્થિતિ માં ₹25,000 સુધી સીધી સહાય. ગ્રામ સ્તર ઉપર application.',
    eligibility: [
      'ગુજરાત ના ખેડૂત',
      'Revenue record ધારક',
      'આફત/નુકસાન certified',
    ],
    documents: ['7/12 ઉતારા', 'Panchnama', 'Bank Account', 'આધાર Card'],
    applyUrl: 'https://ikhedut.gujarat.gov.in',
    deadline: 'Always Open',
    deadlineUrgent: false,
    helpline: '1800-233-0222',
  },
  {
    id: '6',
    name: 'Soil Health Card Scheme',
    nameGuj: 'માટી સ્વાસ્થ્ય Card',
    category: 'PM યોજના',
    icon: '🧪',
    benefit: 'Free Soil Test',
    benefitType: 'ખાતર સલાહ',
    color: '#4e342e',
    bgColor: '#efebe9',
    borderColor: '#a1887f',
    description:
      'ખેતી ની જમીન ની free test. ક્ષમ નો ક્ષમ ખાતર ઉપયોગ — ઉત્પાદન ▲ + ખર્ચ ▼. Report 14 ભાષા માં. દર 2 વર્ષે free test.',
    eligibility: ['ભારત ના ખેડૂત', 'ખેતીલાયક જમીન ધારક'],
    documents: ['7/12 ઉતારા', 'આધાર Card'],
    applyUrl: 'https://soilhealth.dac.gov.in',
    deadline: 'Always Open',
    deadlineUrgent: false,
    helpline: '1800-180-1551',
  },
];


function MandiBhavSection() {
  const [prices, setPrices]     = useState([]);
  const [status, setStatus]     = useState('idle');   
  const [error, setError]       = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setStatus('loading');
    setError(null);

    try {
      const records = await fetchMandiPrices({ state: 'Gujarat', limit: 20 });
      setPrices(records);
      setStatus('success');
    } catch (e) {
      setError(e.message);
      setStatus('error');
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (status === 'loading') {
    return (
      <View style={ms.loadWrap}>
        <ActivityIndicator size="large" color="#1b5e20" />
        <Text style={ms.loadText}>data.gov.in થી ભાવ આવી રહ્યા છે…</Text>
      </View>
    );
  }

  if (status === 'error') {
    return (
      <View style={ms.errorWrap}>
        <Text style={ms.errorIcon}>⚠️</Text>
        <Text style={ms.errorTitle}>ડેટા લોડ ન થયો</Text>
        <Text style={ms.errorMsg}>{error}</Text>
        <TouchableOpacity style={ms.retryBtn} onPress={() => load()}>
          <Text style={ms.retryTxt}>↺ ફરી કોશિષ કરો</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={ms.sourceBadge}>
        <Text style={ms.sourceDot}>●</Text>
        <Text style={ms.sourceText}>Live · data.gov.in (Ministry of Agriculture)</Text>
      </View>

      <FlatList
        data={prices}
        keyExtractor={(_, i) => String(i)}
        contentContainerStyle={{ padding: 12, paddingTop: 4, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => load(true)}
            colors={['#1b5e20']}
            tintColor="#1b5e20"
          />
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

function MandiCard({ item }) {
  const crop    = item.commodity  ?? item.Commodity  ?? '—';
  const market  = item.market     ?? item.Market     ?? '—';
  const district= item.district   ?? item.District   ?? '';
  const minP    = item.min_price  ?? item.Min_x0020_Price ?? '?';
  const maxP    = item.max_price  ?? item.Max_x0020_Price ?? '?';
  const modal   = item.modal_price ?? item.Modal_x0020_Price ?? '?';
  const date    = item.arrival_date ?? item.Arrival_Date ?? '';

  return (
    <View style={ms.card}>
      <View style={ms.cardTop}>
        <View style={ms.cropIconWrap}>
          <Text style={ms.cropIcon}>🌿</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 10 }}>
          <Text style={ms.cropName}>{crop}</Text>
          <Text style={ms.marketName}>🏪 {market}{district ? `, ${district}` : ''}</Text>
        </View>
        <View style={ms.modalChip}>
          <Text style={ms.modalLabel}>Modal</Text>
          <Text style={ms.modalPrice}>₹{modal}</Text>
        </View>
      </View>

      <View style={ms.priceRow}>
        <View style={ms.priceBox}>
          <Text style={ms.priceLabel}>ઓછામાં ઓછો</Text>
          <Text style={[ms.priceVal, { color: '#c62828' }]}>₹{minP}</Text>
        </View>
        <View style={ms.priceDivider} />
        <View style={ms.priceBox}>
          <Text style={ms.priceLabel}>Modal ભાવ</Text>
          <Text style={[ms.priceVal, { color: '#1b5e20', fontWeight: '800' }]}>₹{modal}</Text>
        </View>
        <View style={ms.priceDivider} />
        <View style={ms.priceBox}>
          <Text style={ms.priceLabel}>વધુમાં વધુ</Text>
          <Text style={[ms.priceVal, { color: '#e65100' }]}>₹{maxP}</Text>
        </View>
      </View>

      {date ? (
        <Text style={ms.dateText}>📅 {date} · પ્રતિ ક્વિન્ટલ</Text>
      ) : (
        <Text style={ms.dateText}>પ્રતિ ક્વિન્ટલ</Text>
      )}
    </View>
  );
}

export default function GovtSchemesModule({ navigation }) {
  const { strings } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('બધી');
  const [searchText, setSearchText]             = useState('');
  const [selectedScheme, setSelectedScheme]     = useState(null);
  const [modalVisible, setModalVisible]         = useState(false);

  const isMandi = selectedCategory === 'મંડી ભાવ';

  const filteredSchemes = SCHEMES.filter((s) => {
    const matchCat    = selectedCategory === 'બધી' || s.category === selectedCategory;
    const matchSearch =
      searchText === '' ||
      s.name.toLowerCase().includes(searchText.toLowerCase()) ||
      s.nameGuj.includes(searchText);
    return matchCat && matchSearch;
  });

  const openScheme = (scheme) => {
    setSelectedScheme(scheme);
    setModalVisible(true);
  };

  const handleApply = (url) => Linking.openURL(url).catch(() => {});
  const handleCall  = (number) => Linking.openURL(`tel:${number}`).catch(() => {});

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <LinearGradient
        colors={['#6a0036', '#880e4f', '#ad1457', '#c2185b']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerGradient}
      >
        <View style={styles.decorCircle1} />
        <View style={styles.decorCircle2} />
        <View style={styles.decorCircle3} />

        <View style={{ paddingTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 28) : 0 }}>
          <View style={styles.headerTopRow}>
            <TouchableOpacity
              onPress={() => navigation?.goBack()}
              style={styles.backBtnOuter}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <View style={styles.backBtnInner}>
                <Text style={styles.backIcon}>‹</Text>
              </View>
            </TouchableOpacity>

            <View style={styles.headerTitleBlock}>
              <Text style={styles.headerEmoji}>📋</Text>
              <View>
                <Text style={styles.headerTitle}>{strings.governmentSchemes}</Text>
                <Text style={styles.headerSubtitle}>{strings.governmentSchemesSubtitle}</Text>
              </View>
            </View>

            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeNum}>{SCHEMES.length}</Text>
              <Text style={styles.headerBadgeLbl}>Schemes</Text>
            </View>
          </View>

          <View style={styles.headerStatsRow}>
            {[
              { label: 'PM',      count: SCHEMES.filter(s => s.category === 'PM યોજના').length, emoji: '🏛️' },
              { label: 'લોન',     count: SCHEMES.filter(s => s.category === 'લોન').length,      emoji: '💳' },
              { label: 'સબસિડી',  count: SCHEMES.filter(s => s.category === 'સબસિડી').length,   emoji: '💧' },
              { label: 'વીમો',    count: SCHEMES.filter(s => s.category === 'વીમો').length,     emoji: '🛡️' },
              { label: 'ગુજરાત',  count: SCHEMES.filter(s => s.category === 'ગુજરાત').length,   emoji: '🗺️' },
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

      {!isMandi && (
        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder={strings.searchScheme}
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

      <View style={{ paddingBottom: 8, paddingTop: 8 }}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.catScroll}
          contentContainerStyle={styles.catRow}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.catChip,
                selectedCategory === cat && styles.catChipActive,
                cat === 'મંડી ભાવ' && styles.catChipMandi,
                cat === 'મંડી ભાવ' && selectedCategory === cat && styles.catChipMandiActive,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              {cat === 'મંડી ભાવ' && <Text style={{ fontSize: 10, marginRight: 3 }}>🌾</Text>}
              <Text style={[
                styles.catText,
                selectedCategory === cat && styles.catTextActive,
              ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {isMandi ? (
        <MandiBhavSection />
      ) : (
        <FlatList
          data={filteredSchemes}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyIcon}>🔎</Text>
              <Text style={styles.emptyText}>{strings.noSchemeFound}</Text>
            </View>
          }
          renderItem={({ item }) => (
            <SchemeCard scheme={item} onPress={() => openScheme(item)} />
          )}
        />
      )}

      {selectedScheme && (
        <SchemeDetailModal
          visible={modalVisible}
          scheme={selectedScheme}
          onClose={() => setModalVisible(false)}
          onApply={handleApply}
          onCall={handleCall}
        />
      )}
    </SafeAreaView>
  );
}


function SchemeCard({ scheme, onPress }) {
  const { strings } = useLanguage();
  const scale = useRef(new Animated.Value(1)).current;
  const onPressIn  = () => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start();
  const onPressOut = () => Animated.spring(scale, { toValue: 1,    useNativeDriver: true }).start();

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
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

        <Text style={styles.cardDesc} numberOfLines={2}>{scheme.description}</Text>

        <View style={styles.cardBottom}>
          <View style={[styles.benefitChip, { backgroundColor: scheme.color }]}>
            <Text style={styles.benefitChipText}>{scheme.benefit}</Text>
          </View>
          <View style={[styles.benefitChip, { backgroundColor: scheme.color + 'cc' }]}>
            <Text style={styles.benefitChipText}>{scheme.benefitType}</Text>
          </View>
          <View style={{ flex: 1 }} />
          {scheme.deadlineUrgent ? (
            <View style={styles.urgentDeadline}>
              <Text style={styles.urgentDeadlineText}>⏰ {scheme.deadline}</Text>
            </View>
          ) : (
            <Text style={styles.normalDeadline}>{scheme.deadline}</Text>
          )}
        </View>

        <View style={styles.cardArrow}>
          <Text style={[styles.cardArrowText, { color: scheme.color }]}>{strings.viewDetails} →</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function SchemeDetailModal({ visible, scheme, onClose, onApply, onCall }) {
  if (!scheme) return null;
  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={[scheme.color, scheme.color + 'bb']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.modalHeader}
          >
            <TouchableOpacity onPress={onClose} style={styles.modalCloseBtn}>
              <Text style={styles.modalCloseText}>✕</Text>
            </TouchableOpacity>
            <Text style={styles.modalIcon}>{scheme.icon}</Text>
            <Text style={styles.modalTitle}>{scheme.nameGuj}</Text>
            <Text style={styles.modalSubtitle}>{scheme.name}</Text>
          </LinearGradient>

          <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
            <View style={styles.modalChipsRow}>
              <View style={[styles.modalChip, { backgroundColor: scheme.color }]}>
                <Text style={styles.modalChipText}>{scheme.benefit}</Text>
              </View>
              <View style={[styles.modalChip, { backgroundColor: scheme.color + 'cc' }]}>
                <Text style={styles.modalChipText}>{scheme.benefitType}</Text>
              </View>
            </View>

            <SectionBox title="📄 યોજના વિષે">
              <Text style={styles.modalDesc}>{scheme.description}</Text>
            </SectionBox>

            <SectionBox title="✅ કોણ apply કરી શકે?">
              {scheme.eligibility.map((e, i) => (
                <View key={i} style={styles.bulletRow}>
                  <View style={[styles.bullet, { backgroundColor: scheme.color }]} />
                  <Text style={styles.bulletText}>{e}</Text>
                </View>
              ))}
            </SectionBox>

            <SectionBox title="📁 જરૂરી Documents">
              <View style={styles.docsGrid}>
                {scheme.documents.map((doc, i) => (
                  <View key={i} style={[styles.docChip, { borderColor: scheme.borderColor }]}>
                    <Text style={[styles.docChipText, { color: scheme.color }]}>📄 {doc}</Text>
                  </View>
                ))}
              </View>
            </SectionBox>

            <View style={[styles.deadlineBox, { backgroundColor: scheme.deadlineUrgent ? '#fff3e0' : '#e8f5e9' }]}>
              <Text style={styles.deadlineLabel}>⏰ Deadline:</Text>  
              <Text style={[styles.deadlineValue, { color: scheme.deadlineUrgent ? '#e65100' : '#2e7d32' }]}>
                {scheme.deadline}
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.applyBtn, { backgroundColor: scheme.color }]}
              onPress={() => onApply(scheme.applyUrl)}
            >
              <Text style={styles.applyBtnText}>🌐 Online Apply કરો</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.helplineBtn, { borderColor: scheme.color }]}
              onPress={() => onCall(scheme.helpline)}
            >
              <Text style={[styles.helplineBtnText, { color: scheme.color }]}>
                📞 Helpline: {scheme.helpline}
              </Text>
            </TouchableOpacity>

            <View style={{ height: 24 }} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function SectionBox({ title, children }) {
  return (
    <View style={styles.sectionBox}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fdf8ff' },

  headerGradient: { paddingHorizontal: 16, paddingBottom: 20, overflow: 'hidden' },
  decorCircle1: { position: 'absolute', width: 200, height: 200, borderRadius: 100, backgroundColor: 'rgba(255,255,255,0.07)', top: -50, right: -50 },
  decorCircle2: { position: 'absolute', width: 120, height: 120, borderRadius: 60,  backgroundColor: 'rgba(255,255,255,0.05)', bottom: -30, left: 10 },
  decorCircle3: { position: 'absolute', width: 70,  height: 70,  borderRadius: 35,  backgroundColor: 'rgba(255,255,255,0.08)', top: 20, right: 110 },

  headerTopRow:   { flexDirection: 'row', alignItems: 'center', paddingTop: 14, paddingBottom: 12, gap: 10 },
  backBtnOuter:   {},
  backBtnInner:   { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.18)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)', alignItems: 'center', justifyContent: 'center' },
  backIcon:       { color: '#fff', fontSize: 26, fontWeight: '300', lineHeight: 30, marginTop: -1 },
  headerTitleBlock: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerEmoji:    { fontSize: 26 },
  headerTitle:    { color: '#fff', fontSize: 18, fontWeight: '800', letterSpacing: 0.3 },
  headerSubtitle: { color: 'rgba(255,255,255,0.65)', fontSize: 13, marginTop: 1 },
  headerBadge:    { backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', minWidth: 56 },
  headerBadgeNum: { color: '#fff', fontSize: 20, fontWeight: '800', lineHeight: 22 },
  headerBadgeLbl: { color: 'rgba(255,255,255,0.72)', fontSize: 9, fontWeight: '600', letterSpacing: 0.4 },

  headerStatsRow:  { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.18)', borderRadius: 14, paddingVertical: 10, paddingHorizontal: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  headerStatItem:  { flex: 1, alignItems: 'center', gap: 1 },
  headerStatEmoji: { fontSize: 13 },
  headerStatNum:   { color: '#fff', fontSize: 15, fontWeight: '800' },
  headerStatLabel: { color: 'rgba(255,255,255,0.68)', fontSize: 9, fontWeight: '500', textAlign: 'center' },
  statDivider:     { width: 1, height: 28, backgroundColor: 'rgba(255,255,255,0.18)' },

  searchWrap:  { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', margin: 12, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#e0e0e0', elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } },
  searchIcon:  { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#333' },

  catScroll:       { maxHeight: 44 },
  catRow:          { paddingHorizontal: 12, gap: 8, alignItems: 'center' },
  catChip:         { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
  catChipActive:   { backgroundColor: '#880e4f', borderColor: '#880e4f' },
  catChipMandi:    { backgroundColor: '#e8f5e9', borderColor: '#66bb6a' },
  catChipMandiActive: { backgroundColor: '#1b5e20', borderColor: '#1b5e20' },
  catText:         { fontSize: 12, color: '#555', fontWeight: '500' },
  catTextActive:   { color: '#fff', fontWeight: '700' },

  listContent: { padding: 12, paddingTop: 8, paddingBottom: 100 },

  card:           { borderRadius: 16, padding: 14, marginBottom: 12, borderLeftWidth: 5, elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 3 } },
  cardTop:        { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  iconCircle:     { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  iconText:       { fontSize: 22 },
  cardName:       { fontSize: 13, fontWeight: '700', marginBottom: 1 },
  cardEnName:     { fontSize: 10, color: '#777' },
  categoryPill:   { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  categoryText:   { fontSize: 10, fontWeight: '700' },
  cardDesc:       { fontSize: 12, color: '#555', lineHeight: 18, marginBottom: 10 },
  cardBottom:     { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  benefitChip:    { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  benefitChipText:{ color: '#fff', fontSize: 10, fontWeight: '700' },
  urgentDeadline: { backgroundColor: '#fff3e0', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, borderWidth: 1, borderColor: '#ffb74d' },
  urgentDeadlineText: { fontSize: 10, color: '#e65100', fontWeight: '700' },
  normalDeadline: { fontSize: 10, color: '#888' },
  cardArrow:      { marginTop: 8, alignItems: 'flex-end' },
  cardArrowText:  { fontSize: 12, fontWeight: '700' },

  emptyWrap: { alignItems: 'center', paddingTop: 60 },
  emptyIcon: { fontSize: 40, marginBottom: 8 },
  emptyText: { color: '#888', fontSize: 14 },

  modalOverlay:    { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContainer:  { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, maxHeight: '92%' },
  modalHeader:     { padding: 20, borderTopLeftRadius: 24, borderTopRightRadius: 24, alignItems: 'center' },
  modalCloseBtn:   { position: 'absolute', right: 16, top: 16, width: 30, height: 30, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  modalCloseText:  { color: '#fff', fontSize: 14, fontWeight: '700' },
  modalIcon:       { fontSize: 36, marginBottom: 6 },
  modalTitle:      { color: '#fff', fontSize: 17, fontWeight: '800', textAlign: 'center' },
  modalSubtitle:   { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 2 },
  modalBody:       { padding: 16 },
  modalChipsRow:   { flexDirection: 'row', gap: 8, marginBottom: 14 },
  modalChip:       { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  modalChipText:   { color: '#fff', fontSize: 12, fontWeight: '700' },
  modalDesc:       { fontSize: 13, color: '#444', lineHeight: 20 },
  sectionBox:      { backgroundColor: '#f9f9f9', borderRadius: 12, padding: 12, marginBottom: 12 },
  sectionTitle:    { fontSize: 13, fontWeight: '700', color: '#333', marginBottom: 8 },
  bulletRow:       { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  bullet:          { width: 7, height: 7, borderRadius: 4, marginRight: 10, flexShrink: 0 },
  bulletText:      { fontSize: 12, color: '#555', flex: 1 },
  docsGrid:        { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  docChip:         { borderWidth: 1, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5 },
  docChipText:     { fontSize: 11, fontWeight: '600' },
  deadlineBox:     { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 10, marginBottom: 12 },
  deadlineLabel:   { fontSize: 13, fontWeight: '600', color: '#555' },
  deadlineValue:   { fontSize: 14, fontWeight: '800' },
  applyBtn:        { borderRadius: 14, paddingVertical: 14, alignItems: 'center', marginBottom: 10 },
  applyBtnText:    { color: '#fff', fontSize: 15, fontWeight: '800' },
  helplineBtn:     { borderRadius: 14, paddingVertical: 12, alignItems: 'center', borderWidth: 2 },
  helplineBtnText: { fontSize: 14, fontWeight: '700' },
});

// ─── MANDI BHAV STYLES ─────────────────────────────────────────────────────────

const ms = StyleSheet.create({
  loadWrap:   { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  loadText:   { color: '#555', marginTop: 14, fontSize: 14, textAlign: 'center' },

  errorWrap:  { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  errorIcon:  { fontSize: 40, marginBottom: 10 },
  errorTitle: { fontSize: 16, fontWeight: '700', color: '#c62828', marginBottom: 6 },
  errorMsg:   { fontSize: 13, color: '#7f1d1d', textAlign: 'center', marginBottom: 18 },
  retryBtn:   { backgroundColor: '#1b5e20', paddingHorizontal: 28, paddingVertical: 12, borderRadius: 12 },
  retryTxt:   { color: '#fff', fontWeight: '700', fontSize: 14 },

  sourceBadge: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12, marginTop: 6, marginBottom: 2 },
  sourceDot:   { color: '#2e7d32', fontSize: 8, marginRight: 5 },
  sourceText:  { fontSize: 10, color: '#666' },

  card:         { backgroundColor: '#fff', borderRadius: 14, padding: 14, marginBottom: 12, borderLeftWidth: 5, borderLeftColor: '#66bb6a', elevation: 3, shadowColor: '#000', shadowOpacity: 0.07, shadowRadius: 6, shadowOffset: { width: 0, height: 2 } },
  cardTop:      { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cropIconWrap: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#e8f5e9', alignItems: 'center', justifyContent: 'center' },
  cropIcon:     { fontSize: 20 },
  cropName:     { fontSize: 14, fontWeight: '700', color: '#1b5e20', marginBottom: 2 },
  marketName:   { fontSize: 11, color: '#777' },
  modalChip:    { backgroundColor: '#e8f5e9', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, alignItems: 'center' },
  modalLabel:   { fontSize: 9, color: '#555', fontWeight: '600' },
  modalPrice:   { fontSize: 14, color: '#1b5e20', fontWeight: '800' },

  priceRow:     { flexDirection: 'row', backgroundColor: '#f9f9f9', borderRadius: 10, overflow: 'hidden', marginBottom: 8 },
  priceBox:     { flex: 1, alignItems: 'center', paddingVertical: 8 },
  priceDivider: { width: 1, backgroundColor: '#e0e0e0', marginVertical: 6 },
  priceLabel:   { fontSize: 9, color: '#888', marginBottom: 3 },
  priceVal:     { fontSize: 13, fontWeight: '700' },

  dateText:     { fontSize: 10, color: '#aaa', textAlign: 'right' },
});
