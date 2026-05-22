import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  TextInput,
  StatusBar,
  Animated,
  Image,
  Linking,
  Modal,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const T = {
  headerBg : '#16053A',
  headerMid: '#2E1060',
  saffron  : '#FF7700',
  gold     : '#FFB800',
  pageBg   : '#F2F0FB',
  white    : '#FFFFFF',
  ink      : '#16053A',
  inkMid   : '#4A3B28',
  inkMuted : '#9CA3AF',
  border   : '#F0F0F4',
  green    : '#16A34A',
  orange   : '#EA580C',
};

const HeaderDecor = () => (
  <>
    <View style={HD.c1} />
    <View style={HD.c2} />
    <View style={HD.c3} />
  </>
);

const HD = StyleSheet.create({
  c1: {
    position: 'absolute', width: 200, height: 200, borderRadius: 100,
    backgroundColor: '#2E1060', top: -70, right: -55, opacity: 0.7,
  },
  c2: {
    position: 'absolute', width: 120, height: 120, borderRadius: 60,
    backgroundColor: T.saffron, bottom: -45, left: -25, opacity: 0.11,
  },
  c3: {
    position: 'absolute', width: 80, height: 80, borderRadius: 40,
    backgroundColor: T.gold, bottom: -20, right: 40, opacity: 0.09,
  },
});

const MarketplaceListings = () => {
  const navigation = useNavigation();
  const route      = useRoute();
  const { category, listings: initListings } = route.params || {};

  const [listings]       = useState(initListings || []);
  const [saved, setSaved] = useState({});
  const [sortBy, setSortBy] = useState('newest');
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const scrollY = useRef(new Animated.Value(0)).current;

  // ── Derived state ──────────────────────────────────────────────────────────
  const catColor = category?.topBg || T.saffron;

  const filtered = [...listings]
    .filter(l =>
      !search ||
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.location.includes(search),
    )
    .sort((a, b) => {
      const toNum = s => parseInt(s.replace(/[^\d]/g, ''), 10) || 0;
      if (sortBy === 'price_low')  return toNum(a.price) - toNum(b.price);
      if (sortBy === 'price_high') return toNum(b.price) - toNum(a.price);
      return 0;
    });

  // ── Header collapse animation ──────────────────────────────────────────────
  const headerH = scrollY.interpolate({
    inputRange: [0, 100], outputRange: [260, 150], extrapolate: 'clamp',
  });
  const chipsOpacity = scrollY.interpolate({
    inputRange: [0, 60], outputRange: [1, 0], extrapolate: 'clamp',
  });
  const chipsTranslateY = scrollY.interpolate({
    inputRange: [0, 60], outputRange: [0, -12], extrapolate: 'clamp',
  });

  // ── WhatsApp helper ────────────────────────────────────────────────────────
  const openWhatsApp = (phone, title) => {
    const msg = `નમસ્તે! "${title}" ની વધુ માહિતી જોઈએ છે. (KisanBazaar)`;
    Linking.openURL(`whatsapp://send?phone=91${phone}&text=${encodeURIComponent(msg)}`)
      .catch(() =>
        Linking.openURL(`https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`),
      );
  };

  // ── Listing Card ───────────────────────────────────────────────────────────
  const ListingCard = ({ item }) => {
    const pressScale = useRef(new Animated.Value(1)).current;
    const isSaved    = saved[item.id];
    const isNew      = item.condition === 'new';

    return (
      <Animated.View style={{ transform: [{ scale: pressScale }], marginBottom: 14 }}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setSelectedItem(item)}
          onPressIn={() =>
            Animated.spring(pressScale, { toValue: 0.97, speed: 80, useNativeDriver: true }).start()
          }
          onPressOut={() =>
            Animated.spring(pressScale, { toValue: 1, speed: 20, useNativeDriver: true }).start()
          }
        >
          <View style={S.card}>

            {/* ── Image zone ── */}
            <View style={S.imgWrap}>
              <Image source={{ uri: item.image }} style={S.img} resizeMode="cover" />
              <LinearGradient
                colors={['rgba(0,0,0,0.42)', 'transparent']}
                style={S.imgGradTop}
              />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.62)']}
                style={S.imgGradBot}
              />

              {/* Condition tag */}
              <View style={[S.condTag, { backgroundColor: isNew ? T.green : T.orange }]}>
                <Text style={S.condTagTxt}>{isNew ? '✦ નવું' : '◉ વપરાયેલ'}</Text>
              </View>

              {/* Save button */}
              <TouchableOpacity
                style={S.saveBtn}
                onPress={() => setSaved(p => ({ ...p, [item.id]: !isSaved }))}
              >
                <View style={S.saveBtnInner}>
                  <Text style={{ fontSize: 16 }}>{isSaved ? '❤️' : '🤍'}</Text>
                </View>
              </TouchableOpacity>

              {/* Views badge */}
              <View style={S.viewsBadge}>
                <Text style={S.viewsTxt}>👁 {item.views}</Text>
              </View>

              {/* Title overlay */}
              <View style={S.imgTitleBox}>
                <Text style={S.imgTitle} numberOfLines={2}>{item.title}</Text>
              </View>
            </View>

            {/* ── Card body ── */}
            <View style={S.cardBody}>
              {/* Price row */}
              <View style={S.priceRow}>
                <Text style={S.price}>{item.price}</Text>
                {item.negotiable && (
                  <View style={S.negoPill}>
                    <Text style={S.negoTxt}>ભાવ ચર્ચા ✓</Text>
                  </View>
                )}
                {item.year && (
                  <View style={S.yearPill}>
                    <Text style={S.yearTxt}>{item.year}</Text>
                  </View>
                )}
              </View>

              {/* Meta row */}
              <View style={S.metaRow}>
                <Text style={S.metaTxt}>📍 {item.location}</Text>
                <View style={S.metaDot} />
                <Text style={S.metaTxt}>🕐 {item.timeAgo}</Text>
              </View>

              <View style={S.divider} />

              {/* Footer: seller + WhatsApp */}
              <View style={S.cardFooter}>
                <View style={S.sellerRow}>
                  <View style={[S.avatar, { backgroundColor: catColor + '20' }]}>
                    <Text style={{ fontSize: 18 }}>👤</Text>
                  </View>
                  <View>
                    <Text style={S.sellerName}>{item.seller}</Text>
                    <Text style={S.sellerRole}>વિક્રેતા</Text>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => openWhatsApp(item.phone, item.title)}
                  activeOpacity={0.85}
                >
                  <LinearGradient
                    colors={['#25D366', '#075E54']}
                    style={S.waBtn}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    <Text style={{ fontSize: 15 }}>💬</Text>
                    <Text style={S.waTxt}>WhatsApp</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <View style={S.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* ╔══════════════════════════════╗
          ║      COLLAPSING HEADER       ║
          ╚══════════════════════════════╝ */}
      <Animated.View style={[S.header, { height: headerH }]}>
        <LinearGradient
          colors={[T.headerBg, T.headerMid, catColor + 'CC']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <HeaderDecor />

        {/* Top row: back, category info, count */}
        <View style={S.headerTopRow}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <View style={S.backBtn}>
              <Text style={S.backBtnTxt}>←</Text>
            </View>
          </TouchableOpacity>

          <View style={S.headerCenter}>
            <View style={S.headerEmojiBox}>
              <Text style={S.headerEmoji}>{category?.emoji || '🌾'}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={S.headerTitle} numberOfLines={1}>
                {category?.label || 'Listings'}
              </Text>
              <Text style={S.headerSub}>{filtered.length} જાહેરાત મળ્યા</Text>
            </View>
          </View>

          <View style={S.countBox}>
            <Text style={S.countNum}>{filtered.length}</Text>
            <Text style={S.countLbl}>જાહેરાત</Text>
          </View>
        </View>

        {/* Search bar */}
        <View style={S.searchBar}>
          <Text style={{ fontSize: 15 }}>🔍</Text>
          <TextInput
            style={S.searchInput}
            placeholder="શોધો..."
            placeholderTextColor="rgba(255,255,255,0.42)"
            value={search}
            onChangeText={setSearch}
            selectionColor={T.gold}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14 }}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Sort chips — fade out on scroll */}
        <Animated.View
          style={{
            opacity: chipsOpacity,
            transform: [{ translateY: chipsTranslateY }],
            marginTop: 10,
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8, paddingRight: 4 }}
          >
            {[
              ['newest',     '🕐 નવા'],
              ['price_low',  '⬇ સસ્તા'],
              ['price_high', '⬆ મોંઘા'],
            ].map(([val, lbl]) => {
              const on = sortBy === val;
              return (
                <TouchableOpacity
                  key={val}
                  onPress={() => setSortBy(val)}
                  style={on ? S.chipOn : S.chip}
                  activeOpacity={0.8}
                >
                  <Text style={on ? S.chipTxtOn : S.chipTxt}>{lbl}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </Animated.View>
      </Animated.View>

      {/* ╔══════════════════════════════╗
          ║        LISTINGS LIST         ║
          ╚══════════════════════════════╝ */}
      {filtered.length === 0 ? (
        <View style={S.emptyState}>
          <Text style={S.emptyEmoji}>{category?.emoji || '📦'}</Text>
          <Text style={S.emptyTitle}>કોઈ જાહેરાત નથી</Text>
          <Text style={S.emptySub}>પ્રથમ જાહેરાત આપો!</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('AddAgriMarketplace')}
            activeOpacity={0.88}
          >
            <LinearGradient
              colors={[T.saffron, T.gold]}
              style={S.emptyBtn}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={S.emptyBtnTxt}>➕ જાહેરાત આપો</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      ) : (
        <Animated.FlatList
          data={filtered}
          keyExtractor={i => i.id}
          contentContainerStyle={S.listContent}
          showsVerticalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false },
          )}
          scrollEventThrottle={16}
          renderItem={({ item }) => <ListingCard item={item} />}
          ListFooterComponent={<View style={{ height: 130 }} />}
        />
      )}

      {/* ╔══════════════════════════════╗
          ║       FLOATING FAB           ║
          ╚══════════════════════════════╝ */}
      <View style={S.fab}>
        <TouchableOpacity
          onPress={() => navigation.navigate('AddAgriMarketplace')}
          activeOpacity={0.88}
        >
          <LinearGradient
            colors={[T.saffron, T.gold]}
            style={S.fabGrad}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={{ fontSize: 18 }}>➕</Text>
            <Text style={S.fabTxt}>જાહેરાત આપો</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* ╔══════════════════════════════╗
          ║      DETAIL MODAL SHEET      ║
          ╚══════════════════════════════╝ */}
      <Modal
        visible={!!selectedItem}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedItem(null)}
      >
        <TouchableOpacity
          style={S.backdrop}
          activeOpacity={1}
          onPress={() => setSelectedItem(null)}
        />

        {selectedItem && (
          <View style={S.sheet}>
            <View style={S.sheetHandle} />

            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
              {/* Image */}
              <View style={S.sheetImgWrap}>
                <Image
                  source={{ uri: selectedItem.image }}
                  style={S.sheetImg}
                  resizeMode="cover"
                />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.72)']}
                  style={S.sheetImgGrad}
                />

                <View style={[
                  S.condTag,
                  { backgroundColor: selectedItem.condition === 'new' ? T.green : T.orange },
                  { top: 14, left: 14 },
                ]}>
                  <Text style={S.condTagTxt}>
                    {selectedItem.condition === 'new' ? '✦ નવું' : '◉ વપરાયેલ'}
                  </Text>
                </View>

                <TouchableOpacity
                  style={S.sheetSaveBtn}
                  onPress={() =>
                    setSaved(p => ({ ...p, [selectedItem.id]: !saved[selectedItem.id] }))
                  }
                >
                  <Text style={{ fontSize: 26 }}>
                    {saved[selectedItem.id] ? '❤️' : '🤍'}
                  </Text>
                </TouchableOpacity>

                <View style={S.sheetImgTitleBox}>
                  <Text style={S.sheetImgTitle}>{selectedItem.title}</Text>
                  <Text style={S.sheetImgViews}>👁 {selectedItem.views} views</Text>
                </View>
              </View>

              {/* Body */}
              <View style={S.sheetBody}>
                {/* Price */}
                <View style={S.sheetPriceRow}>
                  <Text style={S.sheetPrice}>{selectedItem.price}</Text>
                  {selectedItem.negotiable && (
                    <View style={S.sheetNegoPill}>
                      <Text style={S.sheetNegoTxt}>✓ ભાવ ચર્ચા</Text>
                    </View>
                  )}
                </View>

                {/* Info grid 2×2 */}
                <View style={S.infoGrid}>
                  {[
                    { ico: '📍', lbl: 'સ્થળ',   val: selectedItem.location     },
                    { ico: '📅', lbl: 'વર્ષ',   val: selectedItem.year || '—'  },
                    { ico: '🕐', lbl: 'Posted',  val: selectedItem.timeAgo      },
                    { ico: '👁', lbl: 'Views',   val: `${selectedItem.views}`   },
                  ].map(info => (
                    <View key={info.lbl} style={S.infoBox}>
                      <Text style={S.infoIco}>{info.ico}</Text>
                      <Text style={S.infoLbl}>{info.lbl}</Text>
                      <Text style={S.infoVal} numberOfLines={1}>{info.val}</Text>
                    </View>
                  ))}
                </View>

                {/* Seller block */}
                <View style={[S.sellerBlock, { borderColor: catColor + '30', backgroundColor: catColor + '08' }]}>
                  <View style={[S.sellerAvatar, { backgroundColor: catColor + '20' }]}>
                    <Text style={{ fontSize: 26 }}>👤</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={S.sellerBlockName}>{selectedItem.seller}</Text>
                    <Text style={S.sellerBlockMeta}>
                      📍 {selectedItem.location}  ·  ✓ Verified
                    </Text>
                  </View>
                  <View style={[S.verifiedBadge, { backgroundColor: catColor }]}>
                    <Text style={S.verifiedTxt}>✓</Text>
                  </View>
                </View>

                {/* Tips */}
                <View style={S.tipsBox}>
                  <Text style={S.tipsTitle}>🛡️ ખરીદ ટિપ્સ</Text>
                  <Text style={S.tipLine}>• ખરીદ પહેલા રૂબરૂ inspect કરો</Text>
                  <Text style={S.tipLine}>• Online advance payment ટાળો</Text>
                  <Text style={S.tipLine}>• RC / Documents ચકાસો</Text>
                </View>
              </View>

              <View style={{ height: 160 }} />
            </ScrollView>

            {/* CTA Bar */}
            <View style={S.ctaBar}>
              <TouchableOpacity
                style={[S.callBtn, { borderColor: catColor + '40', backgroundColor: catColor + '10' }]}
                onPress={() => Linking.openURL(`tel:${selectedItem.phone}`)}
              >
                <Text style={{ fontSize: 22 }}>📞</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={S.waFullBtn}
                onPress={() => {
                  setSelectedItem(null);
                  openWhatsApp(selectedItem.phone, selectedItem.title);
                }}
                activeOpacity={0.88}
              >
                <LinearGradient
                  colors={['#25D366', '#075E54']}
                  style={S.waFullGrad}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                >
                  <Text style={{ fontSize: 20 }}>💬</Text>
                  <Text style={S.waFullTxt}>WhatsApp પર સંપર્ક</Text>
                  <Text style={{ fontSize: 18, color: 'rgba(255,255,255,0.65)' }}>→</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
};

// ─── Styles ─────────────────────────────────────────────────────────────────
const S = StyleSheet.create({

  root: { flex: 1, backgroundColor: T.pageBg },

  // ── Header ─────────────────────────────────────────────────────────────────
  header: {
    paddingTop:        Platform.OS === 'ios' ? 54 : 38,
    paddingHorizontal: 16,
    paddingBottom:     12,
    overflow:          'hidden',
    zIndex:            10,
    shadowColor:       '#000',
    shadowOffset:      { width: 0, height: 6 },
    shadowOpacity:     0.28,
    shadowRadius:      14,
    elevation:         14,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems:    'center',
    marginBottom:  12,
    gap:           10,
  },
  backBtn: {
    width:           38,
    height:          38,
    borderRadius:    19,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth:     1.5,
    borderColor:     'rgba(255,255,255,0.28)',
    justifyContent:  'center',
    alignItems:      'center',
  },
  backBtnTxt: { fontSize: 20, color: T.white, fontWeight: '700' },
  headerCenter: {
    flex:          1,
    flexDirection: 'row',
    alignItems:    'center',
    gap:           10,
  },
  headerEmojiBox: {
    width:           44,
    height:          44,
    borderRadius:    22,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth:     1.5,
    borderColor:     'rgba(255,255,255,0.25)',
    justifyContent:  'center',
    alignItems:      'center',
  },
  headerEmoji: { fontSize: 24 },
  headerTitle: {
    fontSize:    19,
    fontWeight:  '900',
    color:       T.white,
    letterSpacing: -0.3,
  },
  headerSub: {
    fontSize:   11,
    color:      'rgba(255,255,255,0.65)',
    fontWeight: '600',
    marginTop:  1,
  },
  countBox: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius:    16,
    borderWidth:     1.5,
    borderColor:     'rgba(255,255,255,0.28)',
    paddingHorizontal: 12,
    paddingVertical:    7,
    alignItems:        'center',
    minWidth:          56,
  },
  countNum: {
    fontSize:   18,
    fontWeight: '900',
    color:      T.saffron,
    lineHeight: 20,
  },
  countLbl: {
    fontSize:   9,
    color:      'rgba(255,255,255,0.72)',
    fontWeight: '700',
    marginTop:  1,
  },

  // Search
  searchBar: {
    flexDirection:   'row',
    alignItems:      'center',
    backgroundColor: 'rgba(255,255,255,0.13)',
    borderRadius:    15,
    borderWidth:     1.5,
    borderColor:     'rgba(255,255,255,0.22)',
    paddingHorizontal: 13,
    paddingVertical:   10,
    gap:             10,
    marginBottom:    0,
  },
  searchInput: {
    flex:       1,
    fontSize:   15,
    color:      T.white,
    fontWeight: '500',
  },

  // Sort chips
  chip: {
    paddingHorizontal: 15,
    paddingVertical:    8,
    backgroundColor:   'rgba(255,255,255,0.12)',
    borderRadius:      20,
    borderWidth:       1,
    borderColor:       'rgba(255,255,255,0.2)',
  },
  chipOn: {
    paddingHorizontal: 15,
    paddingVertical:    8,
    backgroundColor:   'rgba(255,255,255,0.26)',
    borderRadius:      20,
    borderWidth:       1.5,
    borderColor:       'rgba(255,255,255,0.55)',
  },
  chipTxt:   { fontSize: 12, color: 'rgba(255,255,255,0.72)', fontWeight: '600' },
  chipTxtOn: { fontSize: 12, color: T.white, fontWeight: '800' },

  // ── List ────────────────────────────────────────────────────────────────────
  listContent: {
    paddingHorizontal: 14,
    paddingTop:        14,
  },

  // ── Card ────────────────────────────────────────────────────────────────────
  card: {
    backgroundColor: T.white,
    borderRadius:    22,
    overflow:        'hidden',
    borderWidth:     1,
    borderColor:     '#ECEAF7',
    shadowColor:     '#16053A',
    shadowOffset:    { width: 0, height: 4 },
    shadowOpacity:   0.08,
    shadowRadius:    12,
    elevation:       5,
  },
  imgWrap: { height: 210, position: 'relative' },
  img:     { width: '100%', height: '100%' },
  imgGradTop: {
    position: 'absolute', top: 0, left: 0, right: 0, height: 75,
  },
  imgGradBot: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: 95,
  },
  condTag: {
    position:          'absolute',
    top:               12,
    left:              12,
    paddingHorizontal: 9,
    paddingVertical:   4,
    borderRadius:      10,
    borderWidth:       1,
    borderColor:       'rgba(255,255,255,0.35)',
  },
  condTagTxt: {
    fontSize:    11,
    color:       T.white,
    fontWeight:  '800',
    letterSpacing: 0.3,
  },
  saveBtn: { position: 'absolute', top: 10, right: 10 },
  saveBtnInner: {
    width:           36,
    height:          36,
    borderRadius:    18,
    backgroundColor: 'rgba(255,255,255,0.88)',
    justifyContent:  'center',
    alignItems:      'center',
    shadowColor:     '#000',
    shadowOffset:    { width: 0, height: 2 },
    shadowOpacity:   0.15,
    shadowRadius:    4,
    elevation:       4,
  },
  viewsBadge: {
    position:          'absolute',
    bottom:            52,
    right:             12,
    backgroundColor:   'rgba(0,0,0,0.48)',
    paddingHorizontal: 7,
    paddingVertical:   3,
    borderRadius:      8,
    borderWidth:       1,
    borderColor:       'rgba(255,255,255,0.18)',
  },
  viewsTxt: { fontSize: 11, color: 'rgba(255,255,255,0.95)', fontWeight: '600' },
  imgTitleBox: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 12, paddingTop: 0,
  },
  imgTitle: {
    fontSize:          17,
    fontWeight:        '900',
    color:             T.white,
    textShadowColor:   'rgba(0,0,0,0.65)',
    textShadowOffset:  { width: 0, height: 1 },
    textShadowRadius:  6,
  },

  // Card body
  cardBody: {
    padding:          14,
    backgroundColor:  T.white,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           8,
    marginBottom:  9,
    flexWrap:      'wrap',
  },
  price: {
    fontSize:   25,
    fontWeight: '900',
    color:      T.ink,
    letterSpacing: -0.5,
  },
  negoPill: {
    paddingHorizontal: 9,
    paddingVertical:   4,
    borderWidth:       1.5,
    borderColor:       '#D97706',
    borderRadius:      10,
    backgroundColor:   '#FFFBEB',
  },
  negoTxt: { fontSize: 11, color: '#92400E', fontWeight: '800' },
  yearPill: {
    paddingHorizontal: 8,
    paddingVertical:   3,
    backgroundColor:   '#F3F4F6',
    borderRadius:      9,
    marginLeft:        'auto',
  },
  yearTxt: { fontSize: 11, color: '#6B7280', fontWeight: '700' },
  metaRow: {
    flexDirection: 'row',
    alignItems:    'center',
    marginBottom:  10,
  },
  metaTxt:  { fontSize: 12, color: T.inkMuted, fontWeight: '600' },
  metaDot:  { width: 3, height: 3, borderRadius: 2, backgroundColor: '#D1D5DB', marginHorizontal: 8 },
  divider:  { height: 1, backgroundColor: T.border, marginBottom: 10 },
  cardFooter: {
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'space-between',
  },
  sellerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avatar: {
    width:          34,
    height:         34,
    borderRadius:   17,
    justifyContent: 'center',
    alignItems:     'center',
  },
  sellerName: { fontSize: 13, fontWeight: '800', color: T.ink },
  sellerRole: { fontSize: 10, color: T.inkMuted, fontWeight: '600' },
  waBtn: {
    flexDirection:    'row',
    alignItems:       'center',
    gap:              6,
    paddingHorizontal: 14,
    paddingVertical:   9,
    borderRadius:     14,
  },
  waTxt: { fontSize: 12, fontWeight: '800', color: T.white },

  // ── Empty state ─────────────────────────────────────────────────────────────
  emptyState: {
    flex:              1,
    justifyContent:    'center',
    alignItems:        'center',
    paddingHorizontal: 32,
  },
  emptyEmoji: { fontSize: 72, marginBottom: 16 },
  emptyTitle: { fontSize: 22, fontWeight: '900', color: T.ink, marginBottom: 8 },
  emptySub:   { fontSize: 15, color: T.inkMuted, marginBottom: 24, textAlign: 'center' },
  emptyBtn: {
    borderRadius:      16,
    paddingHorizontal: 28,
    paddingVertical:   14,
  },
  emptyBtnTxt: { fontSize: 16, fontWeight: '800', color: '#1C0500' },

  // ── FAB ─────────────────────────────────────────────────────────────────────
  fab: {
    position:    'absolute',
    bottom:      24,
    left:        20,
    right:       20,
    shadowColor: T.saffron,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.42,
    shadowRadius:  14,
    elevation:     12,
  },
  fabGrad: {
    borderRadius:   20,
    paddingVertical: 15,
    flexDirection:  'row',
    alignItems:     'center',
    justifyContent: 'center',
    gap:            10,
  },
  fabTxt: { fontSize: 16, fontWeight: '900', color: '#1C0500' },

  // ── Modal sheet ─────────────────────────────────────────────────────────────
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.52)' },
  sheet: {
    backgroundColor:    T.white,
    borderTopLeftRadius:  28,
    borderTopRightRadius: 28,
    overflow:           'hidden',
    maxHeight:          height * 0.9,
    borderTopWidth:     1,
    borderColor:        '#E5E7EB',
  },
  sheetHandle: {
    width:        42,
    height:       5,
    borderRadius: 3,
    backgroundColor: '#D1D5DB',
    alignSelf:   'center',
    marginTop:   10,
    marginBottom: 4,
  },
  sheetImgWrap: { height: 250, position: 'relative' },
  sheetImg:     { width: '100%', height: '100%' },
  sheetImgGrad: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 },
  sheetSaveBtn: { position: 'absolute', top: 14, right: 14 },
  sheetImgTitleBox: { position: 'absolute', bottom: 14, left: 16, right: 16 },
  sheetImgTitle: {
    fontSize:          20,
    fontWeight:        '900',
    color:             T.white,
    textShadowColor:   'rgba(0,0,0,0.75)',
    textShadowOffset:  { width: 0, height: 1 },
    textShadowRadius:  6,
  },
  sheetImgViews: {
    fontSize:   12,
    color:      'rgba(255,255,255,0.72)',
    fontWeight: '600',
    marginTop:  4,
  },

  sheetBody:     { padding: 20 },
  sheetPriceRow: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           10,
    marginBottom:  18,
  },
  sheetPrice: {
    fontSize:   30,
    fontWeight: '900',
    color:      T.ink,
    letterSpacing: -0.5,
  },
  sheetNegoPill: {
    paddingHorizontal: 9,
    paddingVertical:   4,
    borderWidth:       1.5,
    borderColor:       '#D97706',
    borderRadius:      10,
    backgroundColor:   '#FFFBEB',
  },
  sheetNegoTxt: { fontSize: 12, color: '#92400E', fontWeight: '800' },

  infoGrid: {
    flexDirection: 'row',
    flexWrap:      'wrap',
    gap:           10,
    marginBottom:  18,
  },
  infoBox: {
    width:           (width - 60) / 2,
    backgroundColor: '#F9F8FE',
    borderRadius:    16,
    padding:         14,
    alignItems:      'center',
    borderWidth:     1,
    borderColor:     '#ECEAF7',
  },
  infoIco:  { fontSize: 22, marginBottom: 4 },
  infoLbl:  { fontSize: 10, color: T.inkMuted, fontWeight: '600', marginBottom: 2 },
  infoVal:  { fontSize: 14, color: T.ink, fontWeight: '800' },

  sellerBlock: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           12,
    padding:       14,
    borderRadius:  18,
    borderWidth:   1.5,
    marginBottom:  16,
  },
  sellerAvatar: {
    width:          50,
    height:         50,
    borderRadius:   25,
    justifyContent: 'center',
    alignItems:     'center',
  },
  sellerBlockName: { fontSize: 16, fontWeight: '800', color: T.ink },
  sellerBlockMeta: { fontSize: 12, color: T.inkMuted, marginTop: 2, fontWeight: '600' },
  verifiedBadge: {
    width:          30,
    height:         30,
    borderRadius:   15,
    justifyContent: 'center',
    alignItems:     'center',
  },
  verifiedTxt: { fontSize: 14, color: T.white, fontWeight: '900' },

  tipsBox: {
    backgroundColor: '#FFFBEB',
    borderRadius:    16,
    padding:         14,
    borderWidth:     1.5,
    borderColor:     '#FDE68A',
  },
  tipsTitle: { fontSize: 13, fontWeight: '800', color: '#92400E', marginBottom: 8 },
  tipLine:   { fontSize: 13, color: '#78350F', lineHeight: 22, fontWeight: '500' },

  // CTA Bar
  ctaBar: {
    position:          'absolute',
    bottom:            0,
    left:              0,
    right:             0,
    flexDirection:     'row',
    alignItems:        'center',
    gap:               10,
    paddingHorizontal: 20,
    paddingTop:        14,
    paddingBottom:     Platform.OS === 'ios' ? 36 : 18,
    backgroundColor:   T.white,
    borderTopWidth:    1,
    borderTopColor:    T.border,
    shadowColor:       '#000',
    shadowOffset:      { width: 0, height: -4 },
    shadowOpacity:     0.07,
    shadowRadius:      10,
    elevation:         10,
  },
  callBtn: {
    width:          52,   
    height:         52,
    borderRadius:   18,
    borderWidth:    2,
    justifyContent: 'center',
    alignItems:     'center',
  },
  waFullBtn: { flex: 1, borderRadius: 18, overflow: 'hidden' },
  waFullGrad: {
    flexDirection:    'row',
    alignItems:       'center',
    height:           52,
    gap:              10,
    paddingHorizontal: 18,
    justifyContent:   'center',
  },
  waFullTxt: { fontSize: 15, fontWeight: '800', color: T.white, flex: 1 },
});

export default MarketplaceListings;
