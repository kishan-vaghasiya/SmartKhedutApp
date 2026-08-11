import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  Share,
  ScrollView,
  Animated,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import COLORS from '../../theme/Colors';
import GradientStatusBar from '../../components/StatusBar/GradientStatusBar';

const { width, height } = Dimensions.get('window');

// ─── Category label map ───────────────────────────────────────────────────────
const CATEGORY_MAP = {
  vegetables: { label: 'શાકભાજી', color: '#16A34A', bg: '#DCFCE7' },
  grains:     { label: 'અનાજ',      color: '#D97706', bg: '#FEF3C7' },
  oilseeds:   { label: 'તેલીબિયાં', color: '#7C3AED', bg: '#EDE9FE' },
  cotton:     { label: 'કપાસ',      color: '#0284C7', bg: '#E0F2FE' },
  fruits:     { label: 'ફળો',       color: '#DB2777', bg: '#FCE7F3' },
};

// ─── Main Screen ──────────────────────────────────────────────────────────────
const ProductDetails = ({ route, navigation }) => {
  const { product } = route.params;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isFavorite,  setIsFavorite]  = useState<boolean>(false);

  const scrollX    = useRef(new Animated.Value(0)).current;
  const fadeAnim   = useRef(new Animated.Value(0)).current;
  const slideAnim  = useRef(new Animated.Value(30)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 480, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 480, useNativeDriver: true }),
    ]).start();
  }, []);

  const productImages = [
    product.image,
    'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800',
    'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=800',
    'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800',
  ];

  const catInfo = CATEGORY_MAP[product.category] || { label: product.category, color: '#6B7280', bg: '#F3F4F6' };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `🌾 ${product.title}\n💰 ₹${product.price}/${product.unit}\n📍 ${product.location}`,
      });
    } catch (e) { console.log(e); }
  };

  // Dot indicator per image
  const renderDots = () =>
    productImages.map((_, i) => {
      const inputRange = [(i - 1) * width, i * width, (i + 1) * width];
      const dotW = scrollX.interpolate({ inputRange, outputRange: [8, 24, 8], extrapolate: 'clamp' });
      const op   = scrollX.interpolate({ inputRange, outputRange: [0.35, 1, 0.35], extrapolate: 'clamp' });
      return (
        <Animated.View
          key={i}
          style={[styles.dot, { width: dotW, opacity: op }]}
        />
      );
    });

  return (
    <View style={styles.root}>
      {/* <StatusBar barStyle="light-content" translucent backgroundColor="transparent" /> */}
            <GradientStatusBar />
      <View style={styles.galleryWrap}>
        <Animated.ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            {
              useNativeDriver: false,
              listener: (e: any) => {
                const idx = Math.round(e.nativeEvent.contentOffset.x / width);
                setActiveIndex(idx);
              },
            },
          )}
          scrollEventThrottle={16}
        >
          {productImages.map((img, i) => (
            <Image
              key={i}
              source={{ uri: img }}
              style={styles.galleryImg}
              resizeMode="cover"
            />
          ))}
        </Animated.ScrollView>

        {/* Top gradient fade — for header buttons */}
        <LinearGradient
          colors={['rgba(0,0,0,0.55)', 'transparent']}
          style={styles.topFade}
          pointerEvents="none"
        />

        {/* Bottom gradient fade — for dots */}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.45)']}
          style={styles.bottomFade}
          pointerEvents="none"
        />

        {/* Back + actions */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.iconBtnTxt}>←</Text>
          </TouchableOpacity>
        </View>

        {/* Image counter pill */}
        <View style={styles.counterPill}>
          <Text style={styles.counterText}>{activeIndex + 1} / {productImages.length}</Text>
        </View>

        {/* Dot indicators */}
        <View style={styles.dotsRow}>{renderDots()}</View>
      </View>

      {/* ══════════════════════════════════════
          CONTENT CARD — slides up over image
      ══════════════════════════════════════ */}
      <Animated.View
        style={[
          styles.contentCard,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentScroll}
        >
          {/* ── Category chip + posted time ── */}
          <View style={styles.topMeta}>
            <View style={[styles.catChip, { backgroundColor: catInfo.bg }]}>
              <Text style={[styles.catChipText, { color: catInfo.color }]}>
                {catInfo.label}
              </Text>
            </View>
            <Text style={styles.postedText}>🕐 {product.posted}</Text>
          </View>

          {/* ── Product Title ── */}
          <Text style={styles.title}>{product.title}</Text>

          {/* ══════════════════════════════════
              PRICE + QUANTITY — side by side
          ══════════════════════════════════ */}
          <View style={styles.statsRow}>
            {/* Price */}
            <LinearGradient
              colors={['#FF6B1A', '#C74D00']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.statCard}
            >
              <View style={styles.statDecCircle} />
              <Text style={styles.statCardLabel}>ભાવ</Text>
              <Text style={styles.statCardValue}>₹{product.price}</Text>
              <Text style={styles.statCardUnit}>પ્રતિ {product.unit}</Text>
            </LinearGradient>

            {/* Quantity */}
            <LinearGradient
              colors={['#1D4ED8', '#1E40AF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.statCard}
            >
              <View style={styles.statDecCircle} />
              <Text style={styles.statCardLabel}>ઉપલબ્ધ જથ્થો</Text>
              <Text style={styles.statCardValue}>{product.quantity}</Text>
              <Text style={styles.statCardUnit}>{product.unit}</Text>
            </LinearGradient>
          </View>

          {/* ══════════════════════════════════
              PRODUCT DETAILS
          ══════════════════════════════════ */}
          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionAccent} />
              <Text style={styles.sectionTitle}>ઉત્પાદન વિગત</Text>
            </View>

            <Text style={styles.description}>
              {product.description ||
                `ખૂબ જ સારી ગુણવત્તાના ${product.title}. સીધા ખેતરમાંથી તાજા માલ. કોઈ રસાયણો કે જીવનાશકોનો ઉપયોગ નથી. સંપૂર્ણ ઓર્ગેનિક રીતે ઉગાડેલ. ઘરે delivery ઉપલબ્ધ છે.`}
            </Text>

            {/* Feature tags */}
            <View style={styles.featureTags}>
              {['🌿 ઓર્ગેનિક', '🚚 Delivery', '✅ તાજા', '💯 ગુણવત્તા'].map((tag) => (
                <View key={tag} style={styles.featureTag}>
                  <Text style={styles.featureTagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* ══════════════════════════════════
              SELLER INFO
          ══════════════════════════════════ */}
          <View style={styles.section}>
            <View style={styles.sectionTitleRow}>
              <View style={styles.sectionAccent} />
              <Text style={styles.sectionTitle}>વેચનારની માહિતી</Text>
            </View>

            <View style={styles.sellerCard}>
              {/* Avatar */}
              <View style={styles.sellerAvatarWrap}>
                <LinearGradient
                  colors={['#FF6B1A', '#C74D00']}
                  style={styles.sellerAvatar}
                >
                  <Text style={styles.sellerAvatarText}>
                    {product.seller.charAt(0)}
                  </Text>
                </LinearGradient>
                {product.verified && (
                  <View style={styles.sellerVerifyDot}>
                    <Text style={styles.sellerVerifyDotText}>✓</Text>
                  </View>
                )}
              </View>

              {/* Name + meta */}
              <View style={styles.sellerInfo}>
                <Text style={styles.sellerName}>{product.seller}</Text>

                <View style={styles.sellerMetaRow}>
                  <View style={styles.sellerMetaChip}>
                    <Text style={styles.sellerMetaChipText}>⭐ {product.rating}</Text>
                  </View>
                  {product.verified && (
                    <View style={[styles.sellerMetaChip, styles.sellerMetaChipGreen]}>
                      <Text style={[styles.sellerMetaChipText, { color: '#16A34A' }]}>✓ Verified</Text>
                    </View>
                  )}
                </View>

                <View style={styles.sellerLocation}>
                  <Text style={styles.sellerLocationIcon}>📍</Text>
                  <Text style={styles.sellerLocationText}>{product.location}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={{ height: verticalScale(110) }} />
        </ScrollView>
      </Animated.View>

      {/* ══════════════════════════════════════
          BOTTOM ACTION BAR
      ══════════════════════════════════════ */}
      <View style={styles.bottomBar}>
        {/* Call button */}
        <TouchableOpacity style={styles.callBtn} activeOpacity={0.85}>
          <Text style={styles.callBtnIcon}>📞</Text>
          <Text style={styles.callBtnText}>કૉલ</Text>
        </TouchableOpacity>

        {/* WhatsApp button */}
        <TouchableOpacity style={styles.whatsappBtn} activeOpacity={0.85}>
          <LinearGradient
            colors={['#25D366', '#128C7E']}
            style={styles.whatsappGrad}
          >
            <Text style={styles.whatsappIcon}>💬</Text>
            <Text style={styles.whatsappText}>WhatsApp પર સંપર્ક કરો</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ─── Styles ───────────────────────────────────────────────────────────────────

const GALLERY_H = height * 0.48;
const CARD_TOP  = GALLERY_H - verticalScale(28);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },

  // ── Gallery
  galleryWrap: {
    height: GALLERY_H,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 0,
  },
  galleryImg: {
    width,
    height: GALLERY_H,
    backgroundColor: '#E5E7EB',
  },
  topFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: verticalScale(120),
  },
  bottomFade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: verticalScale(80),
  },

  // ── Header buttons (over image)
  headerRow: {
    position: 'absolute',
    top: verticalScale(50),
    left: scale(16),
    right: scale(16),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  iconBtnRow: {
    flexDirection: 'row',
    gap: scale(10),
  },
  iconBtn: {
    width: scale(40),
    height: scale(40),
    borderRadius: scale(21),
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBtnTxt: {
    fontSize: moderateScale(20),
    bottom:scale(3)
  },

  // ── Counter pill
  counterPill: {
    position: 'absolute',
    top: verticalScale(52),
    alignSelf: 'center',
    left: '50%',
    marginLeft: -scale(20),
    backgroundColor: 'rgba(0,0,0,0.45)',
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(5),
    borderRadius: moderateScale(20),
  },
  counterText: {
    fontSize: moderateScale(12),
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // ── Verified badge
  verifiedBadge: {
    position: 'absolute',
    top: verticalScale(100),
    right: scale(16),
    backgroundColor: '#10B981',
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(5),
    borderRadius: moderateScale(10),
  },
  verifiedText: {
    fontSize: moderateScale(11),
    color: '#FFFFFF',
    fontWeight: '800',
  },

  // ── Dots
  dotsRow: {
    position: 'absolute',
    bottom: verticalScale(16),
    alignSelf: 'center',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: scale(5),
  },
  dot: {
    height: scale(7),
    borderRadius: scale(4),
    backgroundColor: '#FFFFFF',
  },

  // ── Content card — slides over image
  contentCard: {
    position: 'absolute',
    top: CARD_TOP,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#F5F7FA',
    borderTopLeftRadius: moderateScale(28),
    borderTopRightRadius: moderateScale(28),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 14,
    zIndex: 10,
  },
  contentScroll: {
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(22),
  },

  // ── Top meta
  topMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(10),
  },
  catChip: {
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(5),
    borderRadius: moderateScale(10),
  },
  catChipText: {
    fontSize: moderateScale(12),
    fontWeight: '800',
  },
  postedText: {
    fontSize: moderateScale(11),
    color: '#9CA3AF',
    fontWeight: '600',
  },

  // ── Title
  title: {
    fontSize: moderateScale(26),
    fontWeight: '900',
    color: '#111827',
    marginBottom: verticalScale(18),
    lineHeight: moderateScale(34),
    letterSpacing: -0.3,
  },

  // ── Stats row (price + quantity)
  statsRow: {
    flexDirection: 'row',
    gap: scale(12),
    marginBottom: verticalScale(22),
  },
  statCard: {
    flex: 1,
    borderRadius: moderateScale(20),
    paddingHorizontal: scale(16),
    paddingVertical: verticalScale(18),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 6,
  },
  statDecCircle: {
    position: 'absolute',
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: 'rgba(255,255,255,0.1)',
    right: -scale(20),
    bottom: -scale(20),
  },
  statCardLabel: {
    fontSize: moderateScale(11),
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '700',
    marginBottom: verticalScale(6),
    letterSpacing: 0.3,
  },
  statCardValue: {
    fontSize: moderateScale(30),
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: moderateScale(36),
  },
  statCardUnit: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
    marginTop: verticalScale(3),
  },

  // ── Section
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(20),
    padding: scale(18),
    marginBottom: verticalScale(14),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginBottom: verticalScale(12),
  },
  sectionAccent: {
    width: scale(4),
    height: scale(20),
    borderRadius: scale(2),
    backgroundColor: '#FF6B1A',
  },
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: '#111827',
  },

  // ── Description
  description: {
    fontSize: moderateScale(14),
    color: '#6B7280',
    lineHeight: moderateScale(23),
    marginBottom: verticalScale(14),
  },
  featureTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(8),
  },
  featureTag: {
    backgroundColor: '#FFF7ED',
    borderRadius: moderateScale(10),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(5),
    borderWidth: 1,
    borderColor: '#FDBA74',
  },
  featureTagText: {
    fontSize: moderateScale(12),
    color: '#C2410C',
    fontWeight: '700',
  },

  // ── Seller card
  sellerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(14),
  },
  sellerAvatarWrap: {
    position: 'relative',
  },
  sellerAvatar: {
    width: scale(60),
    height: scale(60),
    borderRadius: scale(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  sellerAvatarText: {
    fontSize: moderateScale(26),
    color: '#FFFFFF',
    fontWeight: '900',
  },
  sellerVerifyDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: scale(20),
    height: scale(20),
    borderRadius: scale(10),
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  sellerVerifyDotText: {
    fontSize: moderateScale(10),
    color: '#FFFFFF',
    fontWeight: '900',
  },
  sellerInfo: {
    flex: 1,
  },
  sellerName: {
    fontSize: moderateScale(17),
    fontWeight: '800',
    color: '#111827',
    marginBottom: verticalScale(6),
  },
  sellerMetaRow: {
    flexDirection: 'row',
    gap: scale(8),
    marginBottom: verticalScale(6),
  },
  sellerMetaChip: {
    backgroundColor: '#FEF3C7',
    borderRadius: moderateScale(8),
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(3),
  },
  sellerMetaChipGreen: {
    backgroundColor: '#DCFCE7',
  },
  sellerMetaChipText: {
    fontSize: moderateScale(11),
    color: '#92400E',
    fontWeight: '700',
  },
  sellerLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(4),
  },
  sellerLocationIcon: {
    fontSize: moderateScale(12),
  },
  sellerLocationText: {
    fontSize: moderateScale(12),
    color: '#9CA3AF',
    fontWeight: '600',
  },

  // ── Bottom Bar
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(32),
    gap: scale(12),
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 14,
    zIndex: 20,
  },
  callBtn: {
    width: scale(56),
    height: scale(56),
    borderRadius: scale(16),
    backgroundColor: '#FFF7ED',
    borderWidth: 1.5,
    borderColor: '#FDBA74',
    justifyContent: 'center',
    alignItems: 'center',
    gap: scale(2),
  },
  callBtnIcon: {
    fontSize: moderateScale(20),
  },
  callBtnText: {
    fontSize: moderateScale(9),
    color: '#C2410C',
    fontWeight: '800',
  },
  whatsappBtn: {
    flex: 1,
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    shadowColor: '#25D366',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  whatsappGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: verticalScale(16),
    gap: scale(8),
  },
  whatsappIcon: {
    fontSize: moderateScale(20),
  },
  whatsappText: {
    fontSize: moderateScale(15),
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
});

export default ProductDetails;
