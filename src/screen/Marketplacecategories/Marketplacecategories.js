// // ═══════════════════════════════════════════════════════════════════════════
// //  MarketplaceCategories.jsx  —  FIXED VERSION
// //  Liquid Glass UI • Category Grid — Emoji + Label properly visible
// // ═══════════════════════════════════════════════════════════════════════════

// import React, { useState, useRef } from 'react';
// import {
//   View, Text, TouchableOpacity, StyleSheet,
//   FlatList, Dimensions, TextInput, StatusBar,
//   Animated, Platform,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation } from '@react-navigation/native';

// const { width } = Dimensions.get('window');

// // ── Grid math — 3 columns, fixed sizes ───────────────────────────────────
// const COLS = 3;
// const H_PAD = 14;         // horizontal screen padding
// const GAP = 10;           // gap between cards
// const CELL_W = Math.floor((width - H_PAD * 2 - GAP * (COLS - 1)) / COLS);
// const CELL_H = CELL_W + 18; // cards slightly taller than wide

// // ─── Category Data ────────────────────────────────────────────────────────
// export const CATEGORIES = [
//   { id: 'cow',        label: 'ગાય',          emoji: '🐄', gradient: ['#FF6B35','#FF8E53'], glow: '#FF6B35' },
//   { id: 'buffalo',    label: 'ભેંસ',          emoji: '🐃', gradient: ['#667eea','#764ba2'], glow: '#667eea' },
//   { id: 'bullock',    label: 'બળદ-ગોઢળા',   emoji: '🐂', gradient: ['#f093fb','#f5576c'], glow: '#f093fb' },
//   { id: 'horse',      label: 'ઘોડા',          emoji: '🐎', gradient: ['#4facfe','#00f2fe'], glow: '#4facfe' },
//   { id: 'sheep',      label: 'ઘેટા-બકરા',    emoji: '🐑', gradient: ['#43e97b','#38f9d7'], glow: '#43e97b' },
//   { id: 'camel',      label: 'ઊંટ',           emoji: '🐪', gradient: ['#fa709a','#fee140'], glow: '#fa709a' },
//   { id: 'dog',        label: 'કુતરા',         emoji: '🐕', gradient: ['#a18cd1','#fbc2eb'], glow: '#a18cd1' },
//   { id: 'poultry',    label: 'મરઘાં-કબૂતર',  emoji: '🐓', gradient: ['#f6d365','#fda085'], glow: '#f6d365' },
//   { id: 'crop',       label: 'ખેત પેદાશ',    emoji: '🌽', gradient: ['#11998e','#38ef7d'], glow: '#38ef7d' },
//   { id: 'seeds',      label: 'બિયારણ-દવા',   emoji: '🌿', gradient: ['#56ab2f','#a8e063'], glow: '#56ab2f' },
//   { id: 'organic',    label: 'ઓર્ગેનિક',     emoji: '🥦', gradient: ['#0f9b58','#00bf72'], glow: '#0f9b58' },
//   { id: 'nursery',    label: 'નર્સરી રોપ',    emoji: '🌺', gradient: ['#f953c6','#b91d73'], glow: '#f953c6' },
//   { id: 'tractor',    label: 'ટ્રેક્ટર',     emoji: '🚜', gradient: ['#1FA2FF','#12D8FA'], glow: '#1FA2FF' },
//   { id: 'minitract',  label: 'મીની ટ્રેક્ટર', emoji: '🚛', gradient: ['#f7971e','#ffd200'], glow: '#f7971e' },
//   { id: 'trolley',    label: 'ટ્રોલી',        emoji: '🚚', gradient: ['#30cfd0','#667eea'], glow: '#30cfd0' },
//   { id: 'rotavator',  label: 'રોટાવેટર',      emoji: '⚙️', gradient: ['#fc4a1a','#f7b733'], glow: '#fc4a1a' },
//   { id: 'thresher',   label: 'થ્રેસર',        emoji: '🌾', gradient: ['#834d9b','#d04ed6'], glow: '#834d9b' },
//   { id: 'sowing',     label: 'ઓરણી',          emoji: '🌱', gradient: ['#25aae1','#04befe'], glow: '#25aae1' },
//   { id: 'drip',       label: 'ડ્રિપ-ફુવારા', emoji: '💧', gradient: ['#4481eb','#04befe'], glow: '#4481eb' },
//   { id: 'tools',      label: 'ખેત ઓજાર',      emoji: '🔧', gradient: ['#4286f4','#373B44'], glow: '#4286f4' },
//   { id: 'chaffcut',   label: 'ચાફ કટર',       emoji: '⚡', gradient: ['#eb3349','#f45c43'], glow: '#eb3349' },
//   { id: 'cart',       label: 'ગાડુ-રેકડો',   emoji: '🛻', gradient: ['#ee9ca7','#c86dd7'], glow: '#ee9ca7' },
//   { id: 'twowheeler', label: 'ટુ વ્હીલર',    emoji: '🛵', gradient: ['#6a82fb','#fc5c7d'], glow: '#6a82fb' },
//   { id: 'fourwheel',  label: 'ફોર વ્હીલ',    emoji: '🚗', gradient: ['#2980B9','#6DD5FA'], glow: '#2980B9' },
//   { id: 'rickshaw',   label: 'રીક્ષા',        emoji: '🛺', gradient: ['#f2994a','#f2c94c'], glow: '#f2994a' },
//   { id: 'otherwheel', label: 'અન્ય વાહન',    emoji: '🚌', gradient: ['#606c88','#3f4c6b'], glow: '#606c88' },
//   { id: 'saneda',     label: 'સનેડા',         emoji: '🚐', gradient: ['#7F00FF','#E100FF'], glow: '#7F00FF' },
// ];

// // ─── Mock Listings ────────────────────────────────────────────────────────
// export const LISTINGS_DATA = {
//   tractor: [
//     { id: '1', title: 'Mahindra 575 DI Tractor', price: '₹4,50,000', negotiable: true, condition: 'used', year: '2019', location: 'અમદાવાદ', timeAgo: '2 દિવસ', seller: 'રમેશભાઈ', phone: '9876543210', views: 234, image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600' },
//     { id: '2', title: 'John Deere 5050D 50HP', price: '₹6,80,000', negotiable: true, condition: 'used', year: '2020', location: 'વડોદરા', timeAgo: '3 દિવસ', seller: 'નિલેશભાઈ', phone: '9000011111', views: 678, image: 'https://images.unsplash.com/photo-1586339949216-35c2747cc36d?w=600' },
//     { id: '3', title: 'Sonalika DI 60 Tractor', price: '₹5,20,000', negotiable: false, condition: 'used', year: '2018', location: 'રાજકોટ', timeAgo: '1 અઠ.', seller: 'ભરતભાઈ', phone: '9988776655', views: 145, image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600' },
//   ],
//   trolley: [
//     { id: '4', title: 'Steel Trolley 5 Ton Hydraulic', price: '₹95,000', negotiable: true, condition: 'used', year: '2021', location: 'રાજકોટ', timeAgo: '5 દિવસ', seller: 'ભરતભાઈ', phone: '9988776655', views: 89, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' },
//     { id: '5', title: 'New Iron Trolley 3 Ton', price: '₹65,000', negotiable: false, condition: 'new', year: '2024', location: 'સુરત', timeAgo: '2 દિવસ', seller: 'સોમાભાઈ', phone: '9123456789', views: 45, image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600' },
//   ],
//   cow: [
//     { id: '6', title: 'ગીર ગાય - 15 લિટર દૂધ', price: '₹85,000', negotiable: true, condition: 'used', year: '2021', location: 'ભાવનગર', timeAgo: '1 દિવસ', seller: 'ધીરુભાઈ', phone: '9876500000', views: 312, image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=600' },
//     { id: '7', title: 'HF ગાય - 20 લિટર દૂધ', price: '₹1,10,000', negotiable: true, condition: 'used', year: '2020', location: 'આણંદ', timeAgo: '3 દિવસ', seller: 'મનુભાઈ', phone: '9000022222', views: 198, image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=600' },
//   ],
//   buffalo: [
//     { id: '8', title: 'મુર્રા ભેંસ - 18 લિટર', price: '₹1,20,000', negotiable: true, condition: 'used', year: '2022', location: 'ગાંધીનગર', timeAgo: '2 દિવસ', seller: 'ઈશ્વરભાઈ', phone: '9876501234', views: 445, image: 'https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=600' },
//   ],
//   crop: [
//     { id: '9', title: 'ઘઉં - 50 ક્વિ. (GW 322)', price: '₹2,400/ક્વિ.', negotiable: true, condition: 'new', year: '2024', location: 'મહેસાણા', timeAgo: '1 દિવસ', seller: 'કાંતિભાઈ', phone: '9876512345', views: 234, image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600' },
//     { id: '10', title: 'મગફળી - 100 ક્વિ.', price: '₹5,500/ક્વિ.', negotiable: true, condition: 'new', year: '2024', location: 'જૂનાગઢ', timeAgo: '4 દિવસ', seller: 'રણછોડભાઈ', phone: '9123400000', views: 567, image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600' },
//   ],
//   seeds: [
//     { id: '11', title: 'BT કપાસ બિયારણ Bollgard II', price: '₹950/પેક.', negotiable: false, condition: 'new', year: '2024', location: 'અમદાવાદ', timeAgo: '2 દિવસ', seller: 'AgroStore', phone: '9000099999', views: 890, image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600' },
//   ],
//   rotavator: [
//     { id: '12', title: 'Rotavator 7 Feet Brand New', price: '₹1,25,000', negotiable: false, condition: 'new', year: '2024', location: 'સુરત', timeAgo: '1 દિવસ', seller: 'ખેત-સાધન', phone: '9123456789', views: 512, image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600' },
//   ],
//   drip: [
//     { id: '13', title: 'ડ્રિપ Irrigation Kit 1 Acre', price: '₹45,000', negotiable: true, condition: 'new', year: '2024', location: 'રાજકોટ', timeAgo: '5 દિવસ', seller: 'Jain Irrigation', phone: '9876500099', views: 678, image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600' },
//   ],
// };

// export const getFallback = (label) => [
//   { id: 'f1', title: `${label} - જાહેરાત 1`, price: '₹50,000', negotiable: true, condition: 'used', year: '2022', location: 'ગુજરાત', timeAgo: '1 દિવસ', seller: 'ખેડૂત ભાઈ', phone: '9876543210', views: 45, image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600' },
//   { id: 'f2', title: `${label} - જાહેરાત 2`, price: '₹30,000', negotiable: false, condition: 'new', year: '2024', location: 'ગુજરાત', timeAgo: '3 દિવસ', seller: 'ખેડૂત ભાઈ 2', phone: '9999900000', views: 23, image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600' },
// ];

// // ─── Category Card — FIXED ────────────────────────────────────────────────
// const CategoryCard = ({ item, onPress }) => {
//   const scale = useRef(new Animated.Value(1)).current;
//   const count = (LISTINGS_DATA[item.id] || getFallback(item.label)).length;

//   return (
//     <Animated.View style={[CS.cellOuter, { transform: [{ scale }] }]}>
//       <TouchableOpacity
//         onPress={() => onPress(item)}
//         onPressIn={() =>
//           Animated.spring(scale, { toValue: 0.92, useNativeDriver: true, speed: 60 }).start()
//         }
//         onPressOut={() =>
//           Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 25 }).start()
//         }
//         activeOpacity={1}
//         style={CS.cellTouchable}
//       >
//         {/* Gradient background */}
//         <LinearGradient
//           colors={item.gradient}
//           style={CS.cellGradient}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//         >
//           {/* Top glass shimmer */}
//           <View style={CS.shimmer} />
//           {/* Border ring */}
//           <View style={CS.borderRing} />
//           {/* Bottom glow orb */}
//           <View style={[CS.glowOrb, { backgroundColor: item.glow + '66' }]} />

//           {/* Listing count badge */}
//           <View style={CS.badge}>
//             <Text style={CS.badgeText}>{count}</Text>
//           </View>

//           {/* ── EMOJI ── */}
//           <Text style={CS.emoji}>{item.emoji}</Text>

//           {/* ── LABEL ── */}
//           <Text style={CS.labelText} numberOfLines={2}>
//             {item.label}
//           </Text>
//         </LinearGradient>
//       </TouchableOpacity>
//     </Animated.View>
//   );
// };

// // ─── Main Screen ──────────────────────────────────────────────────────────
// const MarketplaceCategories = () => {
//   const navigation = useNavigation();
//   const [search, setSearch] = useState('');
//   const scrollY = useRef(new Animated.Value(0)).current;

//   const filtered = CATEGORIES.filter(
//     c => !search || c.label.includes(search)
//   );

//   const openCategory = (cat) => {
//     const listings = LISTINGS_DATA[cat.id] || getFallback(cat.label);
//     navigation.navigate('MarketplaceListings', { category: cat, listings });
//   };

//   const totalCount = Object.values(LISTINGS_DATA).flat().length;

//   const headerH = scrollY.interpolate({
//     inputRange: [0, 80],
//     outputRange: [200, 128],
//     extrapolate: 'clamp',
//   });

//   return (
//     <View style={CS.root}>
//       <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

//       {/* ── HEADER ── */}
//       <Animated.View style={[CS.header, { height: headerH }]}>
//         <LinearGradient
//           colors={['#0F0C29', '#302B63', '#24243e']}
//           style={StyleSheet.absoluteFill}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//         />
//         <View style={CS.orb1} />
//         <View style={CS.orb2} />
//         <View style={CS.orb3} />

//         <View style={CS.headerRow}>
//           <View>
//             <Text style={CS.headerEye}>🌾 ખેત બજાર</Text>
//             <Text style={CS.headerTitle}>જાહેરાત</Text>
//           </View>
//           <View style={CS.statsBadge}>
//             <Text style={CS.statsNum}>{totalCount}+</Text>
//             <Text style={CS.statsLbl}>Listings</Text>
//           </View>
//         </View>

//         <View style={CS.searchBox}>
//           <Text style={{ fontSize: 16 }}>🔍</Text>
//           <TextInput
//             style={CS.searchInput}
//             placeholder="Category શોધો..."
//             placeholderTextColor="rgba(255,255,255,0.4)"
//             value={search}
//             onChangeText={setSearch}
//             selectionColor="#fff"
//           />
//           {search.length > 0 && (
//             <TouchableOpacity onPress={() => setSearch('')}>
//               <Text style={{ color: 'rgba(255,255,255,0.5)', fontSize: 16 }}>✕</Text>
//             </TouchableOpacity>
//           )}
//         </View>
//       </Animated.View>

//       {/* ── SELL BANNER ── */}
//       <TouchableOpacity
//         style={CS.sellBanner}
//         activeOpacity={0.88}
//         onPress={() => navigation.navigate('AgriMarketplace')}
//       >
//         <LinearGradient
//           colors={['#f7971e', '#ffd200']}
//           style={CS.sellGrad}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 0 }}
//         >
//           <Text style={CS.sellEmoji}>📢</Text>
//           <View style={{ flex: 1 }}>
//             <Text style={CS.sellTitle}>વેચવું છે?</Text>
//             <Text style={CS.sellSub}>Free જાહેરાત આપો</Text>
//           </View>
//           <View style={CS.sellArrowBox}>
//             <Text style={CS.sellArrow}>→</Text>
//           </View>
//         </LinearGradient>
//       </TouchableOpacity>

//       {/* ── SECTION LABEL ── */}
//       <View style={CS.sectionRow}>
//         <Text style={CS.sectionTitle}>Category પસંદ કરો</Text>
//         <Text style={CS.sectionCount}>{filtered.length} categories</Text>
//       </View>

//       {/* ── GRID — using ScrollView + manual rows for reliable layout ── */}
//       <Animated.FlatList
//         data={filtered}
//         keyExtractor={i => i.id}
//         numColumns={COLS}
//         // columnWrapperStyle controls each row
//         columnWrapperStyle={CS.row}
//         contentContainerStyle={CS.gridContent}
//         showsVerticalScrollIndicator={false}
//         onScroll={Animated.event(
//           [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//           { useNativeDriver: false }
//         )}
//         scrollEventThrottle={16}
//         renderItem={({ item }) => (
//           <CategoryCard item={item} onPress={openCategory} />
//         )}
//         ListFooterComponent={<View style={{ height: 100 }} />}
//       />
//     </View>
//   );
// };

// // ─── Styles ───────────────────────────────────────────────────────────────
// const CS = StyleSheet.create({
//   root: { flex: 1, backgroundColor: '#0D0D1A' },

//   // Header
//   header: {
//     overflow: 'hidden',
//     paddingTop: Platform.OS === 'ios' ? 54 : 42,
//     paddingHorizontal: 18,
//     paddingBottom: 14,
//     zIndex: 10,
//   },
//   orb1: { position: 'absolute', width: 180, height: 180, borderRadius: 90, backgroundColor: '#7C3AED44', top: -50, right: -30 },
//   orb2: { position: 'absolute', width: 100, height: 100, borderRadius: 50, backgroundColor: '#2563EB44', bottom: -10, left: 30 },
//   orb3: { position: 'absolute', width: 70, height: 70, borderRadius: 35, backgroundColor: '#EC489944', top: 40, left: width * 0.42 },

//   headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
//   headerEye: { fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: '700', letterSpacing: 1.5, marginBottom: 2 },
//   headerTitle: { fontSize: 34, fontWeight: '900', color: '#FFF', letterSpacing: -0.5 },

//   statsBadge: {
//     backgroundColor: 'rgba(255,255,255,0.13)', borderRadius: 16,
//     paddingHorizontal: 14, paddingVertical: 10, alignItems: 'center',
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)',
//   },
//   statsNum: { fontSize: 20, fontWeight: '900', color: '#FFF' },
//   statsLbl: { fontSize: 9, color: 'rgba(255,255,255,0.65)', fontWeight: '700', marginTop: 1 },

//   searchBox: {
//     flexDirection: 'row', alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.11)',
//     borderRadius: 16, paddingHorizontal: 14, paddingVertical: 11,
//     borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)', gap: 10,
//   },
//   searchInput: { flex: 1, fontSize: 15, color: '#FFF', fontWeight: '500' },

//   // Sell Banner
//   sellBanner: {
//     marginHorizontal: H_PAD, marginTop: 12,
//     borderRadius: 18, overflow: 'hidden',
//     shadowColor: '#f7971e', shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.5, shadowRadius: 14, elevation: 8,
//   },
//   sellGrad: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, paddingHorizontal: 16, gap: 12 },
//   sellEmoji: { fontSize: 28 },
//   sellTitle: { fontSize: 16, fontWeight: '900', color: '#1a0800' },
//   sellSub: { fontSize: 12, color: '#5a3000', fontWeight: '600', marginTop: 1 },
//   sellArrowBox: { width: 34, height: 34, borderRadius: 17, backgroundColor: 'rgba(0,0,0,0.15)', justifyContent: 'center', alignItems: 'center' },
//   sellArrow: { fontSize: 20, color: '#1a0800', fontWeight: '900' },

//   // Section
//   sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: H_PAD, marginTop: 14, marginBottom: 8 },
//   sectionTitle: { fontSize: 16, fontWeight: '800', color: '#FFF' },
//   sectionCount: { fontSize: 12, color: 'rgba(255,255,255,0.4)', fontWeight: '600' },

//   // Grid
//   gridContent: { paddingHorizontal: H_PAD },
//   row: { flexDirection: 'row', justifyContent: 'flex-start', gap: GAP, marginBottom: GAP },

//   // ── CELL — explicit pixel dimensions (KEY FIX) ──────────────────────────
//   cellOuter: {
//     width: CELL_W,
//     height: CELL_H,
//   },
//   cellTouchable: {
//     width: CELL_W,
//     height: CELL_H,
//   },
//   cellGradient: {
//     width: CELL_W,
//     height: CELL_H,
//     borderRadius: 20,
//     // center content vertically + horizontally
//     justifyContent: 'center',
//     alignItems: 'center',
//     overflow: 'hidden',
//     // padding so content doesn't hit badge
//     paddingTop: 20,
//     paddingHorizontal: 6,
//     paddingBottom: 10,
//   },

//   // Glass layers
//   shimmer: {
//     position: 'absolute', top: 0, left: 0, right: 0,
//     height: '48%',
//     backgroundColor: 'rgba(255,255,255,0.22)',
//     borderTopLeftRadius: 20, borderTopRightRadius: 20,
//   },
//   borderRing: {
//     position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
//     borderRadius: 20, borderWidth: 1.2,
//     borderColor: 'rgba(255,255,255,0.38)',
//   },
//   glowOrb: {
//     position: 'absolute', width: 65, height: 65, borderRadius: 33,
//     bottom: -16, right: -16,
//   },

//   // Badge
//   badge: {
//     position: 'absolute', top: 8, right: 8,
//     backgroundColor: 'rgba(0,0,0,0.4)',
//     paddingHorizontal: 6, paddingVertical: 2,
//     borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
//   },
//   badgeText: { fontSize: 10, color: '#FFF', fontWeight: '800' },

//   // ★ EMOJI — explicitly sized, no flex issues ★
//   emoji: {
//     fontSize: 34,
//     lineHeight: 40,       // force proper height on Android
//     textAlign: 'center',
//     marginBottom: 6,
//     includeFontPadding: false,
//   },

//   // ★ LABEL — always visible ★
//   labelText: {
//     fontSize: 11,
//     fontWeight: '800',
//     color: '#FFFFFF',
//     textAlign: 'center',
//     lineHeight: 15,
//     textShadowColor: 'rgba(0,0,0,0.55)',
//     textShadowOffset: { width: 0, height: 1 },
//     textShadowRadius: 4,
//     paddingHorizontal: 2,
//   },
// });

// export default MarketplaceCategories;
// ═══════════════════════════════════════════════════════════════════════════
//  MarketplaceCategories.jsx  —  PREMIUM E-COMMERCE UI
//  Kisan Bazaar — Bold, Clear, Farmer-Friendly
// ═══════════════════════════════════════════════════════════════════════════

import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet,
  FlatList, Dimensions, TextInput, StatusBar,
  Animated, Platform, ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const COLS = 3;
const H_PAD = 12;
const GAP = 8;
const CELL_W = Math.floor((width - H_PAD * 2 - GAP * (COLS - 1)) / COLS);
const CELL_H = CELL_W * 1.15;

export const CATEGORIES = [
  { id: 'cow',        label: 'ગાય',          emoji: '🐄', color: '#FF6B35', bg: '#FFF1EB', tag: 'પશુ' },
  { id: 'buffalo',    label: 'ભેંસ',          emoji: '🐃', color: '#6C63FF', bg: '#EFEDFF', tag: 'પશુ' },
  { id: 'bullock',    label: 'બળદ',           emoji: '🐂', color: '#E91E8C', bg: '#FDEEF7', tag: 'પશુ' },
  { id: 'horse',      label: 'ઘોડા',          emoji: '🐎', color: '#0096FF', bg: '#E6F5FF', tag: 'પશુ' },
  { id: 'sheep',      label: 'ઘેટાં-બકરાં',  emoji: '🐑', color: '#00BFA5', bg: '#E0FAF7', tag: 'પશુ' },
  { id: 'camel',      label: 'ઊંટ',           emoji: '🐪', color: '#FF8F00', bg: '#FFF3E0', tag: 'પશુ' },
  { id: 'dog',        label: 'કૂતરા',         emoji: '🐕', color: '#7B5EA7', bg: '#F3EEFF', tag: 'પ્રાણી' },
  { id: 'poultry',    label: 'મરઘાં',         emoji: '🐓', color: '#D4AC0D', bg: '#FEF9E7', tag: 'પ્રાણી' },
  { id: 'crop',       label: 'ખેત પેદાશ',    emoji: '🌽', color: '#27AE60', bg: '#E8F8F0', tag: 'ખેતી' },
  { id: 'seeds',      label: 'બિયારણ',        emoji: '🌿', color: '#2ECC71', bg: '#EAFAF1', tag: 'ખેતી' },
  { id: 'organic',    label: 'ઓર્ગેનિક',     emoji: '🥦', color: '#1E8449', bg: '#E8F8F0', tag: 'ખેતી' },
  { id: 'nursery',    label: 'નર્સરી',        emoji: '🌺', color: '#E74C3C', bg: '#FDEDEC', tag: 'ખેતી' },
  { id: 'tractor',    label: 'ટ્રેક્ટર',     emoji: '🚜', color: '#1565C0', bg: '#E3F2FD', tag: 'યંત્ર' },
  { id: 'minitract',  label: 'મીની ટ્રેક.',   emoji: '🚛', color: '#F57F17', bg: '#FFFDE7', tag: 'યંત્ર' },
  { id: 'trolley',    label: 'ટ્રોલી',        emoji: '🚚', color: '#00838F', bg: '#E0F7FA', tag: 'યંત્ર' },
  { id: 'rotavator',  label: 'રોટાવેટર',      emoji: '⚙️', color: '#BF360C', bg: '#FBE9E7', tag: 'યંત્ર' },
  { id: 'thresher',   label: 'થ્રેસર',        emoji: '🌾', color: '#6A1B9A', bg: '#F3E5F5', tag: 'યંત્ર' },
  { id: 'sowing',     label: 'ઓરણી',          emoji: '🌱', color: '#0277BD', bg: '#E1F5FE', tag: 'યંત્ર' },
  { id: 'drip',       label: 'ડ્રિપ',         emoji: '💧', color: '#0288D1', bg: '#E1F5FE', tag: 'સિંચાઈ' },
  { id: 'tools',      label: 'ઓજાર',          emoji: '🔧', color: '#37474F', bg: '#ECEFF1', tag: 'ઓજાર' },
  { id: 'chaffcut',   label: 'ચાફ કટર',       emoji: '⚡', color: '#C62828', bg: '#FFEBEE', tag: 'યંત્ર' },
  { id: 'cart',       label: 'ગાડું',         emoji: '🛻', color: '#AD1457', bg: '#FCE4EC', tag: 'વાહન' },
  { id: 'twowheeler', label: 'ટુ વ્હીલર',    emoji: '🛵', color: '#4527A0', bg: '#EDE7F6', tag: 'વાહન' },
  { id: 'fourwheel',  label: 'ફોર વ્હીલ',    emoji: '🚗', color: '#1565C0', bg: '#E3F2FD', tag: 'વાહન' },
  { id: 'rickshaw',   label: 'રીક્ષા',        emoji: '🛺', color: '#E65100', bg: '#FBE9E7', tag: 'વાહન' },
  { id: 'otherwheel', label: 'અન્ય વાહન',    emoji: '🚌', color: '#424242', bg: '#F5F5F5', tag: 'વાહન' },
  { id: 'saneda',     label: 'સનેડા',         emoji: '🚐', color: '#7B1FA2', bg: '#F3E5F5', tag: 'વાહन' },
];

export const LISTINGS_DATA = {
  tractor: [
    { id: '1', title: 'Mahindra 575 DI Tractor', price: '₹4,50,000', negotiable: true, condition: 'used', year: '2019', location: 'અમદાવાદ', timeAgo: '2 દિવસ', seller: 'રમેશભાઈ', phone: '9876543210', views: 234, image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600' },
    { id: '2', title: 'John Deere 5050D 50HP', price: '₹6,80,000', negotiable: true, condition: 'used', year: '2020', location: 'વડોદરા', timeAgo: '3 દિવસ', seller: 'નિલેશભાઈ', phone: '9000011111', views: 678, image: 'https://images.unsplash.com/photo-1586339949216-35c2747cc36d?w=600' },
  ],
  cow: [
    { id: '6', title: 'ગીર ગાય - 15 લિટર', price: '₹85,000', negotiable: true, condition: 'used', year: '2021', location: 'ભાવનગર', timeAgo: '1 દિવસ', seller: 'ધીરુભાઈ', phone: '9876500000', views: 312, image: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=600' },
  ],
  crop: [
    { id: '9', title: 'ઘઉં - 50 ક્વિ. GW 322', price: '₹2,400/ક્વિ.', negotiable: true, condition: 'new', year: '2024', location: 'મહેસાણા', timeAgo: '1 દિવસ', seller: 'કાંતિભાઈ', phone: '9876512345', views: 234, image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600' },
    { id: '10', title: 'મગફળી - 100 ક્વિ.', price: '₹5,500/ક્વિ.', negotiable: true, condition: 'new', year: '2024', location: 'જૂનાગઢ', timeAgo: '4 દિવસ', seller: 'રણછોડભાઈ', phone: '9123400000', views: 567, image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600' },
  ],
};

export const getFallback = (label) => [
  { id: 'f1', title: `${label} - જાહેરાત 1`, price: '₹50,000', negotiable: true, condition: 'used', year: '2022', location: 'ગુજરાત', timeAgo: '1 દિવસ', seller: 'ખેડૂત ભાઈ', phone: '9876543210', views: 45, image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600' },
];

const TAGS = ['બધા', 'પશુ', 'ખેતી', 'યંત્ર', 'વાહન', 'ઓજાર', 'સિંચાઈ'];

const CategoryCard = ({ item, onPress, index }) => {
  const scale = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;
  const count = (LISTINGS_DATA[item.id] || getFallback(item.label)).length;

  useEffect(() => {
    const delay = (index % COLS) * 60 + Math.floor(index / COLS) * 80;
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, delay, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 350, delay, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[
      S.cellOuter,
      { opacity: fadeAnim, transform: [{ scale }, { translateY: slideAnim }] }
    ]}>
      <TouchableOpacity
        onPress={() => onPress(item)}
        onPressIn={() => Animated.spring(scale, { toValue: 0.93, useNativeDriver: true, speed: 80 }).start()}
        onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20 }).start()}
        activeOpacity={1}
        style={S.cellTouch}
      >
        <View style={[S.card, { borderColor: item.color + '25' }]}>
          <View style={[S.cardStrip, { backgroundColor: item.color }]} />

          <View style={[S.emojiWrap, { backgroundColor: item.bg }]}>
            <Text style={S.emoji}>{item.emoji}</Text>
          </View>

          <Text style={S.label} numberOfLines={2}>{item.label}</Text>

          <View style={[S.countPill, { backgroundColor: item.color + '15', borderColor: item.color + '30' }]}>
            <View style={[S.countDot, { backgroundColor: item.color }]} />
            <Text style={[S.countText, { color: item.color }]}>{count}</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const MarketplaceCategories = () => {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('બધા');
  const scrollY = useRef(new Animated.Value(0)).current;

  const filtered = CATEGORIES.filter(c => {
    const matchSearch = !search || c.label.includes(search);
    const matchTag = activeTag === 'બધા' || c.tag === activeTag;
    return matchSearch && matchTag;
  });

  const openCategory = (cat) => {
    const listings = LISTINGS_DATA[cat.id] || getFallback(cat.label);
    navigation.navigate('MarketplaceListings', { category: cat, listings });
  };

  const totalCount = Object.values(LISTINGS_DATA).flat().length;

  const headerScale = scrollY.interpolate({ inputRange: [-50, 0], outputRange: [1.05, 1], extrapolate: 'clamp' });
  const headerOpacity = scrollY.interpolate({ inputRange: [0, 100], outputRange: [1, 0.97], extrapolate: 'clamp' });

  return (
    <View style={S.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <Animated.View style={[S.header, { opacity: headerOpacity, transform: [{ scale: headerScale }] }]}>
        <LinearGradient
          colors={['#1B4332', '#2D6A4F', '#40916C']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        />

        <View style={S.patternOverlay} />

        <View style={S.headerTop}>
          <View>
            <View style={S.headerBadge}>
              <Text style={S.headerBadgeText}>🌾 ગુજરાત</Text>
            </View>
            <Text style={S.headerTitle}>કિસાન{'\n'}બજાર</Text>
          </View>

          <View style={S.statsCard}>
            <Text style={S.statsEmoji}>📢</Text>
            <Text style={S.statsNum}>{totalCount}+</Text>
            <Text style={S.statsLabel}>જાહેરાત</Text>
          </View>
        </View>

        <View style={S.searchWrap}>
          <View style={S.searchInner}>
            <Text style={S.searchIcon}>🔍</Text>
            <TextInput
              style={S.searchInput}
              placeholder="ગાય, ટ્રેક્ટર, ઘઉં..."
              placeholderTextColor="rgba(255,255,255,0.5)"
              value={search}
              onChangeText={setSearch}
              selectionColor="#fff"
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')} style={S.clearBtn}>
                <Text style={S.clearText}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Animated.View>

      <TouchableOpacity
        style={S.sellBanner}
        activeOpacity={0.9}
        onPress={() => navigation.navigate('AgriMarketplace')}
      >
        <LinearGradient
          colors={['#FF8008', '#FFC837']}
          style={S.sellGrad}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
        >
          <View style={S.sellLeft}>
            <Text style={S.sellTitle}>📢 વેચવું છે?</Text>
            <Text style={S.sellSub}>Free જાહેરાત આપો — 2 મિનિટ</Text>
          </View>
          <View style={S.sellArrow}>
            <Text style={S.sellArrowText}>→</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      <View style={S.filterWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={S.filterScroll}
        >
          {TAGS.map(tag => (
            <TouchableOpacity
              key={tag}
              style={[S.filterTab, activeTag === tag && S.filterTabActive]}
              onPress={() => setActiveTag(tag)}
              activeOpacity={0.8}
            >
              <Text style={[S.filterTabText, activeTag === tag && S.filterTabTextActive]}>
                {tag}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={S.sectionHeader}>
        <Text style={S.sectionTitle}>Category પસંદ કરો</Text>
        <View style={S.sectionBadge}>
          <Text style={S.sectionCount}>{filtered.length}</Text>
        </View>
      </View>

      <Animated.FlatList
        data={filtered}
        keyExtractor={i => i.id}
        numColumns={COLS}
        columnWrapperStyle={S.row}
        contentContainerStyle={S.grid}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        renderItem={({ item, index }) => (
          <CategoryCard item={item} onPress={openCategory} index={index} />
        )}
        ListEmptyComponent={
          <View style={S.empty}>
            <Text style={S.emptyEmoji}>🔍</Text>
            <Text style={S.emptyText}>કોઈ category મળી નથી</Text>
          </View>
        }
        ListFooterComponent={<View style={{ height: 110 }} />}
      />
    </View>
  );
};

const S = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F6F0' },

  header: {
    paddingTop: Platform.OS === 'ios' ? 54 : 40,
    paddingHorizontal: 20,
    paddingBottom: 18,
    overflow: 'hidden',
    zIndex: 10,
    shadowColor: '#1B4332',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 10,
  },
  patternOverlay: {
    position: 'absolute', top: 0, right: 0, bottom: 0, left: 0,
    opacity: 0.06,
  },
  headerTop: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerBadge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4,
    marginBottom: 6, alignSelf: 'flex-start',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
  },
  headerBadgeText: { fontSize: 11, color: 'rgba(255,255,255,0.9)', fontWeight: '700', letterSpacing: 0.8 },
  headerTitle: {
    fontSize: 36, fontWeight: '900', color: '#FFFFFF',
    lineHeight: 40, letterSpacing: -0.5,
  },
  statsCard: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20, padding: 14, alignItems: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
    minWidth: 80,
  },
  statsEmoji: { fontSize: 22, marginBottom: 4 },
  statsNum: { fontSize: 22, fontWeight: '900', color: '#FFF' },
  statsLabel: { fontSize: 10, color: 'rgba(255,255,255,0.75)', fontWeight: '700', marginTop: 2 },

  // Search
  searchWrap: {},
  searchInner: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12,
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)',
    gap: 10,
  },
  searchIcon: { fontSize: 16 },
  searchInput: { flex: 1, fontSize: 16, color: '#FFF', fontWeight: '500' },
  clearBtn: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center',
  },
  clearText: { 
    color: '#fff',
     fontSize: 13,
      fontWeight: '700'
     },

  sellBanner: {
    marginHorizontal: 14, marginTop: 12,
    borderRadius: 16, overflow: 'hidden',
    shadowColor: '#FF8008',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 10, elevation: 6,
  },
  sellGrad: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: 14, paddingHorizontal: 18,
  },
  sellLeft: { flex: 1 },
  sellTitle: { fontSize: 16, fontWeight: '900', color: '#1a0800' },
  sellSub: { fontSize: 12, color: 'rgba(26,8,0,0.65)', fontWeight: '600', marginTop: 2 },
  sellArrow: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.12)',
    justifyContent: 'center', alignItems: 'center',
  },
  sellArrowText: { fontSize: 20, color: '#1a0800', fontWeight: '900' },

  // Filter Tabs
  filterWrap: { marginTop: 12 },
  filterScroll: { paddingHorizontal: 14, gap: 8 },
  filterTab: {
    paddingHorizontal: 16, paddingVertical: 8,
    backgroundColor: '#FFF',
    borderRadius: 20,
    borderWidth: 1.5, borderColor: '#E0E0E0',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06, shadowRadius: 4, elevation: 2,
  },
  filterTabActive: {
    backgroundColor: '#1B4332',
    borderColor: '#1B4332',
  },
  filterTabText: { fontSize: 13, color: '#555', fontWeight: '700' },
  filterTabTextActive: { color: '#FFF' },

  // Section Header
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 14, marginTop: 14, marginBottom: 10,
  },
  sectionTitle: { fontSize: 15, fontWeight: '800', color: '#1a2e1a' },
  sectionBadge: {
    backgroundColor: '#1B4332', borderRadius: 10,
    paddingHorizontal: 8, paddingVertical: 2,
  },
  sectionCount: { fontSize: 11, color: '#FFF', fontWeight: '800' },

  // Grid
  grid: { paddingHorizontal: H_PAD },
  row: { flexDirection: 'row', gap: GAP, marginBottom: GAP },

  // Card
  cellOuter: { width: CELL_W },
  cellTouch: { width: CELL_W },
  card: {
    width: CELL_W,
    height: CELL_H,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    paddingBottom: 8,
    paddingTop: 6,
    borderWidth: 1.5,
    // shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  cardStrip: {
    position: 'absolute', top: 0, left: 0, right: 0,
    height: 4, borderTopLeftRadius: 18, borderTopRightRadius: 18,
  },
  emojiWrap: {
    width: CELL_W * 0.52,
    height: CELL_W * 0.52,
    borderRadius: CELL_W * 0.26,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 6,
  },
  emoji: {
    fontSize: CELL_W * 0.3,
    textAlign: 'center',
    includeFontPadding: false,
    lineHeight: CELL_W * 0.38,
  },
  label: {
    fontSize: CELL_W < 100 ? 11 : 12,
    fontWeight: '800',
    color: '#1a2e1a',
    textAlign: 'center',
    lineHeight: 16,
    marginBottom: 6,
    paddingHorizontal: 2,
  },
  countPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    paddingHorizontal: 8, paddingVertical: 3,
    borderRadius: 10, borderWidth: 1,
  },
  countDot: { width: 5, height: 5, borderRadius: 3 },
  countText: { fontSize: 10, fontWeight: '800' },

  // Empty
  empty: { alignItems: 'center', paddingVertical: 60 },
  emptyEmoji: { fontSize: 48, marginBottom: 12 },
  emptyText: { fontSize: 16, color: '#666', fontWeight: '600' },
});

export default MarketplaceCategories;
