import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  StatusBar,
  Animated,
  Platform,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { useNavigation } from '@react-navigation/native';
import { useLanguage } from '../../context/LanguageContext';

const { width } = Dimensions.get('window');

const COLS   = 3;
const H_PAD  = 12;
const GAP    = 10;
const CELL_W = Math.floor((width - H_PAD * 2 - GAP * (COLS - 1)) / COLS);
const CELL_H = Math.round(CELL_W * 1.35);
const TOP_H  = Math.round(CELL_W * 0.74);

const T = {
  headerBg : '#16053A',
  headerMid: '#2E1060',
  saffron  : '#FF7700',
  gold     : '#FFB800',
  pageBg   : '#F2F0FB',
  white    : '#FFFFFF',
  ink      : '#16053A',
  inkMid   : '#4A3E72',
  inkMuted : '#8C86A8',
  chipBg   : '#ECEAF7',
  chipBord : '#D8D2EC',
};


export const CATEGORIES = [
  {
    id: 'cow',        label: 'ગાય',         emoji: '🐄',
    tag: 'pashu',
    topBg: '#FF6B2B', tc: '#6B1800',
    bb: 'rgba(255,107,43,0.13)', ba: '#FF6B2B',
  },
  {
    id: 'buffalo',    label: 'ભેંસ',         emoji: '🐃',
    tag: 'pashu',
    topBg: '#7B4DB8', tc: '#2D0B5A',
    bb: 'rgba(123,77,184,0.13)', ba: '#7B4DB8',
  },
  {
    id: 'bullock',    label: 'બળદ',          emoji: '🐂',
    tag: 'pashu',
    topBg: '#E03880', tc: '#5A0025',
    bb: 'rgba(224,56,128,0.13)', ba: '#E03880',
  },
  {
    id: 'horse',      label: 'ઘોડા',         emoji: '🐎',
    tag: 'pashu',
    topBg: '#2070CC', tc: '#062458',
    bb: 'rgba(32,112,204,0.13)', ba: '#2070CC',
  },
  {
    id: 'sheep',      label: 'ઘેટાં-બકરાં', emoji: '🐑',
    tag: 'pashu',
    topBg: '#0AA880', tc: '#024030',
    bb: 'rgba(10,168,128,0.13)', ba: '#0AA880',
  },
  {
    id: 'camel',      label: 'ઊંટ',          emoji: '🐪',
    tag: 'pashu',
    topBg: '#E08800', tc: '#5A2E00',
    bb: 'rgba(224,136,0,0.13)',  ba: '#E08800',
  },
  {
    id: 'dog',        label: 'કૂતરા',        emoji: '🐕',
    tag: 'prani',
    topBg: '#7048D0', tc: '#2A1060',
    bb: 'rgba(112,72,208,0.13)', ba: '#7048D0',
  },
  {
    id: 'poultry',    label: 'મરઘાં',        emoji: '🐓',
    tag: 'prani',
    topBg: '#C08000', tc: '#4A2E00',
    bb: 'rgba(192,128,0,0.13)',  ba: '#C08000',
  },
  {
    id: 'crop',       label: 'ખેત પેદાશ',   emoji: '🌽',
    tag: 'kheti',
    topBg: '#1E9845', tc: '#073A1A',
    bb: 'rgba(30,152,69,0.13)',  ba: '#1E9845',
  },
  {
    id: 'seeds',      label: 'બિયારણ',       emoji: '🌿',
    tag: 'kheti',
    topBg: '#28A832', tc: '#093A0C',
    bb: 'rgba(40,168,50,0.13)',  ba: '#28A832',
  },
  {
    id: 'organic',    label: 'ઓર્ગેનિક',    emoji: '🥦',
    tag: 'kheti',
    topBg: '#147844', tc: '#072E18',
    bb: 'rgba(20,120,68,0.13)',  ba: '#147844',
  },
  {
    id: 'nursery',    label: 'નર્સરી',       emoji: '🌺',
    tag: 'kheti',
    topBg: '#D01838', tc: '#500010',
    bb: 'rgba(208,24,56,0.13)',  ba: '#D01838',
  },
  {
    id: 'tractor',    label: 'ટ્રેક્ટર',    emoji: '🚜',
    tag: 'yantra',
    topBg: '#1B58C0', tc: '#061D4A',
    bb: 'rgba(27,88,192,0.13)',  ba: '#1B58C0',
  },
  {
    id: 'minitract',  label: 'મીની ટ્રેક.', emoji: '🚛',
    tag: 'yantra',
    topBg: '#AA6000', tc: '#3C1E00',
    bb: 'rgba(170,96,0,0.13)',   ba: '#AA6000',
  },
  {
    id: 'trolley',    label: 'ટ્રોલી',       emoji: '🚚',
    tag: 'yantra',
    topBg: '#007A90', tc: '#002830',
    bb: 'rgba(0,122,144,0.13)',  ba: '#007A90',
  },
  {
    id: 'rotavator',  label: 'રોટાવેટર',    emoji: '⚙️',
    tag: 'yantra',
    topBg: '#8A3018', tc: '#3A0C00',
    bb: 'rgba(138,48,24,0.13)',  ba: '#8A3018',
  },
  {
    id: 'thresher',   label: 'થ્રેસર',       emoji: '🌾',
    tag: 'yantra',
    topBg: '#6020A0', tc: '#240A3A',
    bb: 'rgba(96,32,160,0.13)',  ba: '#6020A0',
  },
  {
    id: 'sowing',     label: 'ઓરણી',         emoji: '🌱',
    tag: 'yantra',
    topBg: '#0A6898', tc: '#012435',
    bb: 'rgba(10,104,152,0.13)', ba: '#0A6898',
  },
  {
    id: 'drip',       label: 'ડ્રિપ',        emoji: '💧',
    tag: 'sinchai',
    topBg: '#0882C0', tc: '#012940',
    bb: 'rgba(8,130,192,0.13)',  ba: '#0882C0',
  },
  {
    id: 'tools',      label: 'ઓજાર',         emoji: '🔧',
    tag: 'ojar',
    topBg: '#424E5A', tc: '#101820',
    bb: 'rgba(66,78,90,0.13)',   ba: '#424E5A',
  },
  {
    id: 'chaffcut',   label: 'ચાફ કટર',      emoji: '⚡',
    tag: 'yantra',
    topBg: '#C01028', tc: '#450008',
    bb: 'rgba(192,16,40,0.13)',  ba: '#C01028',
  },
  {
    id: 'cart',       label: 'ગાડું',        emoji: '🛻',
    tag: 'vahan',
    topBg: '#A01052', tc: '#3A0018',
    bb: 'rgba(160,16,82,0.13)',  ba: '#A01052',
  },
  {
    id: 'twowheeler', label: 'ટુ વ્હીલર',   emoji: '🛵',
    tag: 'vahan',
    topBg: '#4020A8', tc: '#150A40',
    bb: 'rgba(64,32,168,0.13)',  ba: '#4020A8',
  },
  {
    id: 'fourwheel',  label: 'ફોર વ્હીલ',   emoji: '🚗',
    tag: 'vahan',
    topBg: '#1248B0', tc: '#061840',
    bb: 'rgba(18,72,176,0.13)',  ba: '#1248B0',
  },
  {
    id: 'rickshaw',   label: 'રીક્ષા',       emoji: '🛺',
    tag: 'vahan',
    topBg: '#CC4010', tc: '#4A1000',
    bb: 'rgba(204,64,16,0.13)',  ba: '#CC4010',
  },
  {
    id: 'otherwheel', label: 'અન્ય વાહन',   emoji: '🚌',
    tag: 'vahan',
    topBg: '#3A4450', tc: '#10151A',
    bb: 'rgba(58,68,80,0.13)',   ba: '#3A4450',
  },
  {
    id: 'saneda',     label: 'સનેડા',        emoji: '🚐',
    tag: 'vahan',
    topBg: '#6820A8', tc: '#230A40',
    bb: 'rgba(104,32,168,0.13)', ba: '#6820A8',
  },
];

export const LISTINGS_DATA = {
  tractor: [
    {
      id: '1', title: 'Mahindra 575 DI Tractor',
      price: '₹4,50,000', negotiable: true, condition: 'used',
      year: '2019', location: 'Ahmedabad', timeAgo: '2 days',
      seller: 'Rameshbhai', phone: '9876543210', views: 234,
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600',
    },
    {
      id: '2', title: 'John Deere 5050D 50HP',
      price: '₹6,80,000', negotiable: true, condition: 'used',
      year: '2020', location: 'Vadodara', timeAgo: '3 days',
      seller: 'Nileshbhai', phone: '9000011111', views: 678,
      image: 'https://images.unsplash.com/photo-1586339949216-35c2747cc36d?w=600',
    },
  ],
  cow: [
    {
      id: '6', title: 'Gir Cow — 15 Ltr',
      price: '₹85,000', negotiable: true, condition: 'used',
      year: '2021', location: 'Bhavnagar', timeAgo: '1 day',
      seller: 'Dhirubhai', phone: '9876500000', views: 312,
      image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=600',
    },
  ],
  crop: [
    {
      id: '9', title: 'Wheat 50 Qtl GW 322',
      price: '₹2,400/Qtl', negotiable: true, condition: 'new',
      year: '2024', location: 'Mehsana', timeAgo: '1 day',
      seller: 'Kantibhai', phone: '9876512345', views: 234,
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600',
    },
    {
      id: '10', title: 'Peanut 100 Qtl',
      price: '₹5,500/Qtl', negotiable: true, condition: 'new',
      year: '2024', location: 'Junagadh', timeAgo: '4 days',
      seller: 'Ranchhod bhai', phone: '9123400000', views: 567,
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600',
    },
  ],
};

export const getFallback = (label) => [
  {
    id: 'f1', title: `${label} — Ad 1`,
    price: '₹50,000', negotiable: true, condition: 'used',
    year: '2022', location: 'Gujarat', timeAgo: '1 day',
    seller: 'Farmer bhai', phone: '9876543210', views: 45,
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600',
  },
];

const getFilterTabs = (strings) => [
  { id: 'all',     label: strings?.allCategories ?? 'All',    match: null      },
  { id: 'pashu',   label: strings?.livestock ?? 'Livestock',   match: 'pashu'   },
  { id: 'prani',   label: strings?.animals ?? 'Animals',   match: 'prani'   },
  { id: 'kheti',   label: strings?.crops ?? 'Crops',   match: 'kheti'   },
  { id: 'yantra',  label: strings?.machinery ?? 'Machinery',  match: 'yantra'  },
  { id: 'vahan',   label: strings?.vehicles ?? 'Vehicles',   match: 'vahan'   },
  { id: 'ojar',    label: strings?.tools ?? 'Tools',    match: 'ojar'    },
  { id: 'sinchai', label: strings?.irrigation ?? 'Irrigation', match: 'sinchai' },
];

const WaveNotch = () => (
  <Svg
    width={CELL_W}
    height={18}
    viewBox={`0 0 ${CELL_W} 18`}
    style={S.notchSvg}
    preserveAspectRatio="none"
  >
    <Path
      d={`M0 12 Q${CELL_W * 0.25} 2 ${CELL_W * 0.5} 12 Q${CELL_W * 0.75} 22 ${CELL_W} 12 L${CELL_W} 18 L0 18Z`}
      fill={T.white}
    />
  </Svg>
);

const CategoryCard = ({ item, onPress, index }) => {
  const pressScale = useRef(new Animated.Value(1)).current;
  const fadeIn     = useRef(new Animated.Value(0)).current;
  const slideUp    = useRef(new Animated.Value(28)).current;

  const count = (LISTINGS_DATA[item.id] || getFallback(item.label)).length;

  useEffect(() => {
    const col   = index % COLS;
    const row   = Math.floor(index / COLS);
    const delay = col * 48 + row * 60;

    Animated.parallel([
      Animated.timing(fadeIn,  { toValue: 1, duration: 320, delay, useNativeDriver: true }),
      Animated.spring(slideUp, { toValue: 0, speed: 18, bounciness: 7, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  const onPressIn = () =>
    Animated.spring(pressScale, { toValue: 0.89, speed: 120, useNativeDriver: true }).start();

  const onPressOut = () =>
    Animated.spring(pressScale, { toValue: 1, speed: 18, bounciness: 10, useNativeDriver: true }).start();

  return (
    <Animated.View
      style={[
        S.cardOuter,
        {
          opacity: fadeIn,
          transform: [{ scale: pressScale }, { translateY: slideUp }],
        },
      ]}
    >
      <TouchableOpacity
        onPress={() => onPress(item)}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        activeOpacity={1}
      >
        <View style={S.card}>

          <View style={[S.cardTop, { backgroundColor: item.topBg }]}>
            <Text style={S.cardEmoji}>{item.emoji}</Text>
            <WaveNotch />
          </View>

          <View style={S.cardBody}>
            <Text
              style={[S.cardLabel, { color: item.tc }]}
              numberOfLines={2}
            >
              {item.label}
            </Text>

            <View style={[S.countBadge, { backgroundColor: item.bb }]}>
              <View style={[S.countDot, { backgroundColor: item.ba }]} />
              <Text style={[S.countNum, { color: item.ba }]}>{count}</Text>
            </View>
          </View>

        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const MarketplaceCategories = () => {
  const navigation  = useNavigation();
  const { strings } = useLanguage();

  const [activeTab, setActiveTab] = useState('all');
  const scrollY = useRef(new Animated.Value(0)).current;

  const FILTER_TABS = getFilterTabs(strings);

  const filtered = activeTab === 'all'
    ? CATEGORIES
    : CATEGORIES.filter(c => {
        const tab = FILTER_TABS.find(t => t.id === activeTab);
        return tab?.match ? c.tag === tab.match : true;
      });

  const openCategory = (cat) => {
    const listings = LISTINGS_DATA[cat.id] || getFallback(cat.label);
    navigation.navigate('MarketplaceListings', { category: cat, listings });
  };

  const totalAds = Object.values(LISTINGS_DATA).flat().length;

  const headerScale = scrollY.interpolate({
    inputRange: [-60, 0],
    outputRange: [1.04, 1],
    extrapolate: 'clamp',
  });

  return (
    <View style={S.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <Animated.View style={{ transform: [{ scale: headerScale }] }}>
        <View style={S.header}>
          <View style={S.blobLarge} />
          <View style={S.blobMidLeft} />
          <View style={S.blobSmallRight} />

          <View style={S.headerRow}>
            <View style={S.headerLeft}>
              <View style={S.headerBadge}>
                <Text style={S.headerBadgeTxt}>🌾  {strings?.marketplaceTitle ?? 'Khedut Bazar'}</Text>
              </View>
              <Text style={S.heroTitle}>
                <Text style={S.heroWhite}>{strings?.market ?? 'Khedut'}{'\n'}</Text>
                <Text style={S.heroOrange}>{strings?.market_price ?? 'Bazar'}</Text>
              </Text>
              <Text style={S.heroSub}>{strings?.marketplaceSubtitle ?? 'Kheti • Pashu • Yantra • Vahan'}</Text>
            </View>
            <View style={S.statsBox}>
              <Text style={S.statsEmoji}>📢</Text>
              <Text style={S.statsNum}>{totalAds}+</Text>
              <Text style={S.statsLabel}>{strings?.advertisement ?? 'Advertisement'}</Text>
            </View>
          </View>

          <View style={S.pillRow}>
            <View style={S.pillDark}>
              <Text style={S.pillDarkTxt}>📍  {strings?.location ?? 'Junagadh, Gujarat'}</Text>
            </View>
            <View style={S.pillWarm}>
              <Text style={S.pillWarmTxt}>🔥  {strings?.todayRates ?? 'Today\'s Rates'}</Text>
            </View>
          </View>
        </View>
      </Animated.View>

     
      <TouchableOpacity
        style={S.sellWrap}
        activeOpacity={0.88}
        onPress={() => navigation.navigate('AddAgriMarketplace')}
      >
        <LinearGradient
          colors={['#FF7700', '#FFB000']}
          style={S.sellGrad}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={S.sellIconBox}>
            <Text style={{ fontSize: 20 }}>📢</Text>
          </View>
          <View style={S.sellTextBox}>
            <Text style={S.sellTitle}>{strings?.sellNow }</Text>
            <Text style={S.sellSub}>{strings?.postFreeAd}</Text>
          </View>
          <View style={S.sellCta}>
            <Text style={S.sellCtaTxt}>Post  ›</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      
      <View style={S.filterWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={S.filterScroll}
          bounces={false}
        >
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <TouchableOpacity
                key={tab.id}
                style={[S.chip, active && S.chipActive]}
                onPress={() => setActiveTab(tab.id)}
                activeOpacity={0.75}
              >
                <Text style={[S.chipTxt, active && S.chipTxtActive]}>
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
      <View style={S.secRow}>
        <Text style={S.secLabel}>
          {strings?.selectCategory}
        </Text>
        <View style={S.secCountPill}>
          <Text style={S.secCountTxt}>{filtered.length}</Text>
        </View>
      </View>

      <Animated.FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={COLS}
        columnWrapperStyle={S.gridRow}
        contentContainerStyle={S.gridPad}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false },
        )}
        scrollEventThrottle={16}
        renderItem={({ item, index }) => (
          <CategoryCard item={item} onPress={openCategory} index={index} />
        )}
        ListEmptyComponent={
          <View style={S.emptyBox}>
            <Text style={S.emptyIco}>🌾</Text>
            <Text style={S.emptyTitle}>{strings?.noCategoriesFound}</Text>
            <Text style={S.emptyHint}>{strings?.tryDifferentSearch}</Text>
          </View>
        }
        ListFooterComponent={<View style={{ height: 120 }} />}
      />
    </View>
  );
};

const S = StyleSheet.create({

  // Root
  root: {
    flex: 1,
    backgroundColor: T.pageBg,
  },

  // ── Header ─────────────────────────────────────────────────────────────────
  header: {
    backgroundColor:   T.headerBg,
    paddingTop:        Platform.OS === 'ios' ? 58 : 44,
    paddingHorizontal: 18,
    paddingBottom:     18,
    overflow:          'hidden',
    shadowColor:       '#0A0520',
    shadowOffset:      { width: 0, height: 10 },
    shadowOpacity:     0.45,
    shadowRadius:      18,
    elevation:         16,
  },
  blobLarge: {
    position:     'absolute',
    width:         220,
    height:        220,
    borderRadius:  110,
    backgroundColor: T.headerMid,
    top:   -80,
    right: -60,
    opacity: 0.7,
  },
  blobMidLeft: {
    position:     'absolute',
    width:         140,
    height:        140,
    borderRadius:  70,
    backgroundColor: T.saffron,
    bottom: -60,
    left:   -30,
    opacity: 0.12,
  },
  blobSmallRight: {
    position:     'absolute',
    width:         90,
    height:        90,
    borderRadius:  45,
    backgroundColor: T.gold,
    bottom: -20,
    right:  30,
    opacity: 0.09,
  },

  headerRow: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'flex-start',
    marginBottom:   14,
    zIndex:         2,
  },
  headerLeft: {
    flex:        1,
    marginRight: 14,
  },
  headerBadge: {
    alignSelf:         'flex-start',
    backgroundColor:   'rgba(255,184,0,0.14)',
    borderRadius:      20,
    borderWidth:       1,
    borderColor:       'rgba(255,184,0,0.28)',
    paddingHorizontal: 10,
    paddingVertical:   3,
    marginBottom:      8,
  },
  headerBadgeTxt: {
    fontSize:    10,
    fontWeight:  '700',
    color:       T.gold,
    letterSpacing: 0.6,
  },
  heroTitle: {
    fontSize:  30,
    lineHeight: 34,
  },
  heroWhite: {
    fontWeight:    '900',
    color:         T.white,
    letterSpacing: -1,
  },
  heroOrange: {
    fontWeight:    '900',
    color:         T.saffron,
    letterSpacing: -1,
  },
  heroSub: {
    fontSize:    10.5,
    fontWeight:  '700',
    color:       'rgba(255,255,255,0.38)',
    marginTop:   5,
    letterSpacing: 0.4,
  },

  // Stats box
  statsBox: {
    backgroundColor:   'rgba(255,255,255,0.08)',
    borderRadius:      18,
    borderWidth:       1,
    borderColor:       'rgba(255,255,255,0.13)',
    paddingHorizontal: 14,
    paddingVertical:   12,
    alignItems:        'center',
    minWidth:          76,
  },
  statsEmoji: { fontSize: 18, marginBottom: 3 },
  statsNum: {
    fontSize:   22,
    fontWeight: '900',
    color:      T.saffron,
    lineHeight: 24,
  },
  statsLabel: {
    fontSize:   9,
    fontWeight: '700',
    color:      'rgba(255,255,255,0.45)',
    marginTop:  3,
    letterSpacing: 0.4,
  },

  // Info pills
  pillRow: {
    flexDirection: 'row',
    gap:           8,
    zIndex:        2,
  },
  pillDark: {
    flex:             1,
    alignItems:       'center',
    justifyContent:   'center',
    backgroundColor:  'rgba(255,255,255,0.08)',
    borderRadius:     20,
    borderWidth:      1,
    borderColor:      'rgba(255,255,255,0.14)',
    paddingVertical:  7,
  },
  pillWarm: {
    flex:             1,
    alignItems:       'center',
    justifyContent:   'center',
    backgroundColor:  'rgba(255,119,0,0.18)',
    borderRadius:     20,
    borderWidth:      1,
    borderColor:      'rgba(255,119,0,0.35)',
    paddingVertical:  7,
  },
  pillDarkTxt: {
    fontSize:   10.5,
    fontWeight: '700',
    color:      'rgba(255,255,255,0.72)',
  },
  pillWarmTxt: {
    fontSize:   10.5,
    fontWeight: '700',
    color:      '#FFAA66',
  },

  // ── Sell Banner ─────────────────────────────────────────────────────────────
  sellWrap: {
    marginHorizontal: 12,
    marginTop:        12,
    borderRadius:     18,
    overflow:         'hidden',
    shadowColor:      T.saffron,
    shadowOffset:     { width: 0, height: 6 },
    shadowOpacity:    0.28,
    shadowRadius:     14,
    elevation:        8,
  },
  sellGrad: {
    flexDirection:    'row',
    alignItems:       'center',
    paddingVertical:  12,
    paddingHorizontal: 14,
    gap:              12,
  },
  sellIconBox: {
    width:           40,
    height:          40,
    borderRadius:    12,
    backgroundColor: 'rgba(40,10,0,0.13)',
    justifyContent:  'center',
    alignItems:      'center',
  },
  sellTextBox: { flex: 1 },
  sellTitle: {
    fontSize:      14,
    fontWeight:    '900',
    color:         '#1C0500',
    letterSpacing: -0.2,
  },
  sellSub: {
    fontSize:   10.5,
    fontWeight: '700',
    color:      'rgba(28,5,0,0.55)',
    marginTop:  1,
  },
  sellCta: {
    backgroundColor:   'rgba(28,5,0,0.13)',
    borderRadius:      11,
    paddingHorizontal: 12,
    paddingVertical:   7,
  },
  sellCtaTxt: {
    fontSize:   11.5,
    fontWeight: '900',
    color:      '#1C0500',
  },

  filterWrap: { marginTop: 14 },
  filterScroll: {
    paddingHorizontal: 12,
    paddingRight:      18,
    gap:               7,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical:    7,
    borderRadius:      20,
    backgroundColor:   T.chipBg,
    borderWidth:       1.5,
    borderColor:       T.chipBord,
  },
  chipActive: {
    backgroundColor: T.headerBg,
    borderColor:     T.headerBg,
    shadowColor:     T.headerBg,
    shadowOffset:    { width: 0, height: 3 },
    shadowOpacity:   0.3,
    shadowRadius:    8,
    elevation:       5,
  },
  chipTxt: {
    fontSize:   11.5,
    fontWeight: '800',
    color:      T.inkMid,
  },
  chipTxtActive: {
    color: T.white,
  },

  // ── Section Row ──────────────────────────────────────────────────────────────
  secRow: {
    flexDirection:    'row',
    alignItems:       'center',
    justifyContent:   'space-between',
    paddingHorizontal: 14,
    marginTop:        14,
    marginBottom:     10,
  },
  secLabel: {
    fontSize:   13.5,
    fontWeight: '800',
    color:      T.ink,
  },
  secCountPill: {
    backgroundColor:   T.saffron,
    borderRadius:      9,
    paddingHorizontal: 8,
    paddingVertical:   2,
  },
  secCountTxt: {
    fontSize:   10.5,
    fontWeight: '900',
    color:      T.white,
  },

  // ── Grid ──────────────────────────────────────────────────────────────────────
  gridPad: {
    paddingHorizontal: H_PAD,
  },
  gridRow: {
    flexDirection:  'row',
    gap:            GAP,
    marginBottom:   GAP,
    justifyContent: 'flex-start',
  },

  // ── Card ──────────────────────────────────────────────────────────────────────
  cardOuter: {
    width: CELL_W,
  },
  card: {
    width:         CELL_W,
    height:        CELL_H,
    borderRadius:  20,
    overflow:      'hidden',
    backgroundColor: T.white,
    shadowColor:   '#000',
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius:  10,
    elevation:     5,
  },
  cardTop: {
    height:         TOP_H,
    alignItems:     'center',
    justifyContent: 'center',
    overflow:       'hidden',
  },
  cardEmoji: {
    fontSize:  Math.round(CELL_W * 0.34),
    textAlign: 'center',
    zIndex:    2,
  },
  notchSvg: {
    position: 'absolute',
    bottom:   0,
    left:     0,
    right:    0,
  },
  cardBody: {
    flex:           1,
    alignItems:     'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
    gap:            5,
    paddingBottom:  4,
  },
  cardLabel: {
    fontSize:   CELL_W < 100 ? 10 : 11.5,
    fontWeight: '800',
    textAlign:  'center',
    lineHeight: 15,
  },
  countBadge: {
    flexDirection:    'row',
    alignItems:       'center',
    gap:              3,
    borderRadius:     8,
    paddingHorizontal: 7,
    paddingVertical:   2,
  },
  countDot: {
    width:        4,
    height:       4,
    borderRadius: 2,
  },
  countNum: {
    fontSize:   9,
    fontWeight: '900',
  },

  // ── Empty state ───────────────────────────────────────────────────────────────
  emptyBox: {
    alignItems:    'center',
    paddingTop:    60,
    paddingBottom: 40,
  },
  emptyIco: {
    fontSize:     54,
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize:     17,
    fontWeight:   '700',
    color:        T.inkMid,
    marginBottom: 6,
  },
  emptyHint: {
    fontSize:   13,
    fontWeight: '500',
    color:      T.inkMuted,
  },
});

export default MarketplaceCategories;
