// // ═══════════════════════════════════════════════════════════════════════════
// //  MarketplaceListings.jsx  —  Screen 2
// //  Liquid Glass UI • Category Listings
// // ═══════════════════════════════════════════════════════════════════════════

// import React, { useState, useRef } from 'react';
// import {
//   View, Text, ScrollView, TouchableOpacity, StyleSheet,
//   FlatList, Dimensions, TextInput, StatusBar, Animated,
//   Image, Linking, Modal, Platform,
// } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { useNavigation, useRoute } from '@react-navigation/native';

// const { width, height } = Dimensions.get('window');

// const MarketplaceListings = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { category, listings: initListings } = route.params || {};

//   const [listings] = useState(initListings || []);
//   const [saved, setSaved] = useState({});
//   const [sortBy, setSortBy] = useState('newest');
//   const [search, setSearch] = useState('');
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [activeImgIdx, setActiveImgIdx] = useState(0);
//   const scrollY = useRef(new Animated.Value(0)).current;

//   const openWhatsApp = (phone, title) => {
//     const msg = `નમસ્તે! "${title}" ની વધુ માહિતી જોઈએ છે. (AgriApp)`;
//     Linking.openURL(`whatsapp://send?phone=91${phone}&text=${encodeURIComponent(msg)}`)
//       .catch(() => Linking.openURL(`https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`));
//   };

//   const filtered = [...listings]
//     .filter(l => !search || l.title.toLowerCase().includes(search.toLowerCase()) || l.location.includes(search))
//     .sort((a, b) => {
//       if (sortBy === 'price_low') return parseInt(a.price.replace(/[^\d]/g, '')) - parseInt(b.price.replace(/[^\d]/g, ''));
//       if (sortBy === 'price_high') return parseInt(b.price.replace(/[^\d]/g, '')) - parseInt(a.price.replace(/[^\d]/g, ''));
//       return 0;
//     });

//   // ── Header animation ──────────────────────────────────────────────────────
//   const headerOpacity = scrollY.interpolate({ inputRange: [0, 60], outputRange: [1, 0.95], extrapolate: 'clamp' });

//   // ── Listing Card ──────────────────────────────────────────────────────────
//   const ListingCard = ({ item }) => {
//     const scale = useRef(new Animated.Value(1)).current;
//     const cardSaved = saved[item.id];

//     return (
//       <Animated.View style={{ transform: [{ scale }] }}>
//         <TouchableOpacity
//           style={LS.card}
//           activeOpacity={1}
//           onPress={() => setSelectedItem(item)}
//           onPressIn={() => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 50 }).start()}
//           onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20 }).start()}
//         >
//           {/* ─ Image Section ─ */}
//           <View style={LS.cardImgWrap}>
//             <Image source={{ uri: item.image }} style={LS.cardImg} resizeMode="cover" />

//             {/* Glass top strip */}
//             <LinearGradient colors={['rgba(0,0,0,0.55)', 'transparent']} style={LS.imgTopGrad} />
//             <LinearGradient colors={['transparent', 'rgba(0,0,0,0.6)']} style={LS.imgBottomGrad} />

//             {/* Condition badge */}
//             <View style={[LS.condBadge, { backgroundColor: item.condition === 'new' ? 'rgba(34,197,94,0.9)' : 'rgba(234,88,12,0.9)' }]}>
//               <Text style={LS.condText}>{item.condition === 'new' ? '✦ New' : '◉ Used'}</Text>
//             </View>

//             {/* Save button */}
//             <TouchableOpacity style={LS.saveBtn} onPress={() => setSaved(p => ({ ...p, [item.id]: !cardSaved }))}>
//               <View style={LS.saveBtnGlass}>
//                 <Text style={LS.saveBtnIcon}>{cardSaved ? '❤️' : '🤍'}</Text>
//               </View>
//             </TouchableOpacity>

//             {/* Views */}
//             <View style={LS.viewsBadge}>
//               <Text style={LS.viewsText}>👁 {item.views}</Text>
//             </View>

//             {/* Title overlay at bottom */}
//             <View style={LS.imgTitleOverlay}>
//               <Text style={LS.imgTitle} numberOfLines={1}>{item.title}</Text>
//             </View>
//           </View>

//           {/* ─ Body ─ */}
//           <View style={LS.cardBody}>
//             {/* Price row */}
//             <View style={LS.priceRow}>
//               <Text style={LS.price}>{item.price}</Text>
//               {item.negotiable && (
//                 <View style={LS.negoPill}>
//                   <Text style={LS.negoText}>Nego ✓</Text>
//                 </View>
//               )}
//               {item.year && <Text style={LS.yearText}>{item.year}</Text>}
//             </View>

//             {/* Meta row */}
//             <View style={LS.metaRow}>
//               <View style={LS.metaItem}>
//                 <Text style={LS.metaIcon}>📍</Text>
//                 <Text style={LS.metaText}>{item.location}</Text>
//               </View>
//               <View style={LS.metaDot} />
//               <View style={LS.metaItem}>
//                 <Text style={LS.metaIcon}>🕐</Text>
//                 <Text style={LS.metaText}>{item.timeAgo}</Text>
//               </View>
//             </View>

//             {/* Footer: seller + WhatsApp */}
//             <View style={LS.cardFooter}>
//               <View style={LS.sellerRow}>
//                 <View style={LS.sellerAvatar}>
//                   <Text style={LS.sellerAvatarText}>👤</Text>
//                 </View>
//                 <Text style={LS.sellerName}>{item.seller}</Text>
//               </View>

//               <TouchableOpacity onPress={() => openWhatsApp(item.phone, item.title)} activeOpacity={0.85}>
//                 <LinearGradient colors={['#25D366', '#128C7E']} style={LS.waBtn} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
//                   <Text style={LS.waIcon}>💬</Text>
//                   <Text style={LS.waText}>WhatsApp</Text>
//                 </LinearGradient>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </TouchableOpacity>
//       </Animated.View>
//     );
//   };

//   return (
//     <View style={LS.root}>
//       <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

//       {/* ── HEADER ── */}
//       <Animated.View style={[LS.header, { opacity: headerOpacity }]}>
//         <LinearGradient
//           colors={category?.gradient || ['#0F0C29', '#302B63']}
//           style={StyleSheet.absoluteFill}
//           start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
//         />
//         {/* Glass overlay on header */}
//         <View style={LS.headerGlassTop} />
//         <View style={LS.headerOrb} />

//         <View style={LS.headerRow}>
//           <TouchableOpacity style={LS.backBtn} onPress={() => navigation.goBack()}>
//             <View style={LS.backBtnGlass}>
//               <Text style={LS.backBtnIcon}>←</Text>
//             </View>
//           </TouchableOpacity>

//           <View style={LS.headerCenter}>
//             <Text style={LS.headerEmoji}>{category?.emoji || '📦'}</Text>
//             <View>
//               <Text style={LS.headerTitle}>{category?.label || 'Listings'}</Text>
//               <Text style={LS.headerSub}>{filtered.length} જાહેરાત</Text>
//             </View>
//           </View>

//           <View style={LS.headerCount}>
//             <Text style={LS.headerCountNum}>{filtered.length}</Text>
//             <Text style={LS.headerCountLbl}>posts</Text>
//           </View>
//         </View>

//         {/* Search */}
//         <View style={LS.searchBar}>
//           <Text style={{ fontSize: 16 }}>🔍</Text>
//           <TextInput
//             style={LS.searchInput}
//             placeholder="શોધો..."
//             placeholderTextColor="rgba(255,255,255,0.45)"
//             value={search}
//             onChangeText={setSearch}
//             selectionColor="#fff"
//           />
//           {search.length > 0 && (
//             <TouchableOpacity onPress={() => setSearch('')}>
//               <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 16 }}>✕</Text>
//             </TouchableOpacity>
//           )}
//         </View>

//         {/* Sort chips */}
//         <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }} contentContainerStyle={{ gap: 8 }}>
//           {[['newest', '🕐 નવા'], ['price_low', '⬇ સસ્તા'], ['price_high', '⬆ મોંઘા']].map(([val, lbl]) => (
//             <TouchableOpacity
//               key={val}
//               style={[LS.sortChip, sortBy === val && LS.sortChipOn]}
//               onPress={() => setSortBy(val)}
//             >
//               <Text style={[LS.sortChipText, sortBy === val && LS.sortChipTextOn]}>{lbl}</Text>
//             </TouchableOpacity>
//           ))}
//         </ScrollView>
//       </Animated.View>

//       {/* ── LISTINGS ── */}
//       {filtered.length === 0 ? (
//         <View style={LS.emptyWrap}>
//           <Text style={LS.emptyEmoji}>{category?.emoji || '📦'}</Text>
//           <Text style={LS.emptyTitle}>કોઈ જાહેરાત નથી</Text>
//           <Text style={LS.emptySub}>સૌ પ્રથમ જાહેરાત આપો!</Text>
//           <TouchableOpacity style={LS.emptyBtn} onPress={() => navigation.navigate('AgriMarketplace')}>
//             <LinearGradient colors={['#f7971e', '#ffd200']} style={LS.emptyBtnGrad}>
//               <Text style={LS.emptyBtnText}>➕ જાહેરાત આપો</Text>
//             </LinearGradient>
//           </TouchableOpacity>
//         </View>
//       ) : (
//         <Animated.FlatList
//           data={filtered}
//           keyExtractor={i => i.id}
//           contentContainerStyle={LS.list}
//           showsVerticalScrollIndicator={false}
//           onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: false })}
//           scrollEventThrottle={16}
//           renderItem={({ item }) => <ListingCard item={item} />}
//           ListFooterComponent={<View style={{ height: 120 }} />}
//         />
//       )}

//       {/* ── FAB: Post ── */}
//       <View style={LS.fabArea}>
//         <TouchableOpacity onPress={() => navigation.navigate('AgriMarketplace')} activeOpacity={0.85}>
//           <LinearGradient colors={['#f7971e', '#ffd200']} style={LS.fab} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
//             <Text style={LS.fabIcon}>➕</Text>
//             <Text style={LS.fabText}>જાહેરાત આપો</Text>
//           </LinearGradient>
//         </TouchableOpacity>
//       </View>

//       {/* ═════════════════════════════════════════════════
//           DETAIL BOTTOM SHEET MODAL
//       ═════════════════════════════════════════════════ */}
//       <Modal
//         visible={!!selectedItem}
//         animationType="slide"
//         transparent
//         onRequestClose={() => setSelectedItem(null)}
//       >
//         {/* Backdrop */}
//         <TouchableOpacity style={LS.backdrop} activeOpacity={1} onPress={() => setSelectedItem(null)} />

//         {selectedItem && (
//           <View style={LS.sheet}>
//             {/* Drag handle */}
//             <View style={LS.dragHandle} />

//             <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
//               {/* ─ Image ─ */}
//               <View style={LS.sheetImgWrap}>
//                 <Image source={{ uri: selectedItem.image }} style={LS.sheetImg} resizeMode="cover" />
//                 <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={LS.sheetImgGrad} />

//                 {/* Condition */}
//                 <View style={[LS.sheetCondBadge, { backgroundColor: selectedItem.condition === 'new' ? '#16A34A' : '#EA580C' }]}>
//                   <Text style={LS.condText}>{selectedItem.condition === 'new' ? '✦ New' : '◉ Used'}</Text>
//                 </View>

//                 {/* Save */}
//                 <TouchableOpacity style={LS.sheetSaveBtn} onPress={() => setSaved(p => ({ ...p, [selectedItem.id]: !saved[selectedItem.id] }))}>
//                   <Text style={{ fontSize: 28 }}>{saved[selectedItem.id] ? '❤️' : '🤍'}</Text>
//                 </TouchableOpacity>

//                 {/* Title on image */}
//                 <View style={LS.sheetImgTitle}>
//                   <Text style={LS.sheetImgTitleText}>{selectedItem.title}</Text>
//                   <Text style={LS.sheetImgViews}>👁 {selectedItem.views} views</Text>
//                 </View>
//               </View>

//               {/* ─ Content ─ */}
//               <View style={LS.sheetContent}>
//                 {/* Price */}
//                 <View style={LS.sheetPriceRow}>
//                   <Text style={LS.sheetPrice}>{selectedItem.price}</Text>
//                   {selectedItem.negotiable && (
//                     <View style={LS.sheetNegoPill}>
//                       <Text style={LS.sheetNegoText}>✓ ભાવ ચર્ચા</Text>
//                     </View>
//                   )}
//                 </View>

//                 {/* Info chips grid */}
//                 <View style={LS.infoGrid}>
//                   {[
//                     { icon: '📍', label: 'સ્થળ', value: selectedItem.location },
//                     { icon: '📅', label: 'વર્ષ', value: selectedItem.year || 'N/A' },
//                     { icon: '🕐', label: 'Posted', value: selectedItem.timeAgo },
//                     { icon: '👁', label: 'Views', value: `${selectedItem.views}` },
//                   ].map((info) => (
//                     <View key={info.label} style={LS.infoChip}>
//                       <Text style={LS.infoChipIcon}>{info.icon}</Text>
//                       <Text style={LS.infoChipLabel}>{info.label}</Text>
//                       <Text style={LS.infoChipValue} numberOfLines={1}>{info.value}</Text>
//                     </View>
//                   ))}
//                 </View>

//                 {/* Seller card — liquid glass */}
//                 <View style={LS.sheetSellerCard}>
//                   <LinearGradient colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.03)']} style={LS.sheetSellerGlass}>
//                     <View style={LS.sheetSellerAvatar}>
//                       <Text style={LS.sheetSellerAvatarText}>👤</Text>
//                     </View>
//                     <View style={LS.sheetSellerInfo}>
//                       <Text style={LS.sheetSellerName}>{selectedItem.seller}</Text>
//                       <Text style={LS.sheetSellerLocation}>📍 {selectedItem.location}</Text>
//                     </View>
//                     <View style={LS.sheetSellerVerified}>
//                       <Text style={LS.sheetSellerVerifiedText}>✓</Text>
//                     </View>
//                   </LinearGradient>
//                 </View>

//                 {/* Safety box */}
//                 <View style={LS.safetyBox}>
//                   <Text style={LS.safetyTitle}>🛡️ ખરીદ ટિપ્સ</Text>
//                   <Text style={LS.safetyText}>• ખરીદ કરતા પહેલા રૂબરૂ inspect કરો</Text>
//                   <Text style={LS.safetyText}>• Online advance payment ટાળો</Text>
//                   <Text style={LS.safetyText}>• RC / Documents ચકાસો</Text>
//                 </View>
//               </View>

//               <View style={{ height: 160 }} />
//             </ScrollView>

//             <View style={LS.sheetCta}>
//               <LinearGradient colors={['rgba(15,12,41,0.98)', 'rgba(30,27,75,0.98)']} style={LS.sheetCtaBg}>
//                 <TouchableOpacity
//                   style={LS.callBtn}
//                   onPress={() => Linking.openURL(`tel:${selectedItem.phone}`)}
//                 >
//                   <View style={LS.callBtnGlass}>
//                     <Text style={LS.callBtnIcon}>📞</Text>
//                   </View>
//                 </TouchableOpacity>

//                 <TouchableOpacity
//                   style={LS.waFullBtn}
//                   onPress={() => { setSelectedItem(null); openWhatsApp(selectedItem.phone, selectedItem.title); }}
//                   activeOpacity={0.85}
//                 >
//                   <LinearGradient
//                     colors={['#25D366', '#128C7E']}
//                     style={LS.waFullBtnGrad}
//                     start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
//                   >
//                     <Text style={LS.waFullIcon}>💬</Text>
//                     <Text style={LS.waFullText}>WhatsApp પર સંપર્ક</Text>
//                     <Text style={LS.waFullArrow}>→</Text>
//                   </LinearGradient>
//                 </TouchableOpacity>
//               </LinearGradient>
//             </View>
//           </View>
//         )}
//       </Modal>
//     </View>
//   );
// };

// // ── Styles ─────────────────────────────────────────────────────────────────
// const LS = StyleSheet.create({
//   root: { flex: 1, backgroundColor: '#0D0D1A' },

//   // Header
//   header: {
//     paddingTop: Platform.OS === 'ios' ? 54 : 36,
//     paddingHorizontal: 16,
//     paddingBottom: 16,
//     overflow: 'hidden',
//     zIndex: 10,
//   },
//   headerGlassTop: { position: 'absolute', top: 0, left: 0, right: 0, height: '50%', backgroundColor: 'rgba(255,255,255,0.06)' },
//   headerOrb: { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,255,255,0.07)', top: -40, right: -30 },

//   headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 12 },
//   backBtn: {},
//   backBtnGlass: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.15)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
//   backBtnIcon: { fontSize: 20, color: '#FFF', fontWeight: '700' },
//   headerCenter: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
//   headerEmoji: { fontSize: 32 },
//   headerTitle: { fontSize: 20, fontWeight: '900', color: '#FFF' },
//   headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontWeight: '600', marginTop: 1 },
//   headerCount: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
//   headerCountNum: { fontSize: 18, fontWeight: '900', color: '#FFF' },
//   headerCountLbl: { fontSize: 9, color: 'rgba(255,255,255,0.6)', fontWeight: '600' },

//   searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 11, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', gap: 10 },
//   searchInput: { flex: 1, fontSize: 15, color: '#FFF', fontWeight: '500' },

//   sortChip: { paddingHorizontal: 14, paddingVertical: 7, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
//   sortChipOn: { backgroundColor: 'rgba(255,255,255,0.25)', borderColor: 'rgba(255,255,255,0.5)' },
//   sortChipText: { fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: '600' },
//   sortChipTextOn: { color: '#FFF', fontWeight: '800' },

//   // Listings
//   list: { padding: 14, paddingTop: 10 },

//   // Card
//   card: {
//     backgroundColor: '#1A1A2E',
//     borderRadius: 24,
//     marginBottom: 16,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.1)',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.4,
//     shadowRadius: 16,
//     elevation: 8,
//   },
//   cardImgWrap: { height: 200, position: 'relative' },
//   cardImg: { width: '100%', height: '100%' },
//   imgTopGrad: { position: 'absolute', top: 0, left: 0, right: 0, height: 80 },
//   imgBottomGrad: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 80 },

//   condBadge: { position: 'absolute', top: 12, left: 12, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
//   condText: { fontSize: 11, color: '#FFF', fontWeight: '800', letterSpacing: 0.5 },

//   saveBtn: { position: 'absolute', top: 10, right: 10 },
//   saveBtnGlass: { width: 38, height: 38, borderRadius: 19, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)' },
//   saveBtnIcon: { fontSize: 18 },

//   viewsBadge: { position: 'absolute', bottom: 42, right: 12, backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
//   viewsText: { fontSize: 11, color: 'rgba(255,255,255,0.9)' },

//   imgTitleOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 12 },
//   imgTitle: { fontSize: 16, fontWeight: '800', color: '#FFF', textShadowColor: 'rgba(0,0,0,0.8)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6 },

//   // Card body
//   cardBody: { padding: 14, backgroundColor: '#16213E' },
//   priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
//   price: { fontSize: 24, fontWeight: '900', color: '#FFF' },
//   negoPill: { backgroundColor: 'rgba(234, 179, 8, 0.2)', borderWidth: 1, borderColor: 'rgba(234,179,8,0.5)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
//   negoText: { fontSize: 11, color: '#EAB308', fontWeight: '700' },
//   yearText: { fontSize: 13, color: 'rgba(255,255,255,0.4)', fontWeight: '600', marginLeft: 'auto', backgroundColor: 'rgba(255,255,255,0.08)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },

//   metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
//   metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
//   metaIcon: { fontSize: 13 },
//   metaText: { fontSize: 13, color: 'rgba(255,255,255,0.55)', fontWeight: '600' },
//   metaDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.3)', marginHorizontal: 8 },

//   cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
//   sellerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
//   sellerAvatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
//   sellerAvatarText: { fontSize: 18 },
//   sellerName: { fontSize: 14, fontWeight: '700', color: 'rgba(255,255,255,0.85)' },
//   waBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 14 },
//   waIcon: { fontSize: 16 },
//   waText: { fontSize: 13, fontWeight: '800', color: '#FFF' },

//   // Empty
//   emptyWrap: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32 },
//   emptyEmoji: { fontSize: 72, marginBottom: 16 },
//   emptyTitle: { fontSize: 22, fontWeight: '900', color: '#FFF', marginBottom: 8 },
//   emptySub: { fontSize: 15, color: 'rgba(255,255,255,0.5)', marginBottom: 28, textAlign: 'center' },
//   emptyBtn: { borderRadius: 16, overflow: 'hidden' },
//   emptyBtnGrad: { paddingHorizontal: 28, paddingVertical: 14 },
//   emptyBtnText: { fontSize: 16, fontWeight: '800', color: '#1a0a00' },

//   // FAB
//   fabArea: { position: 'absolute', bottom: 24, left: 20, right: 20 },
//   fab: { borderRadius: 20, paddingVertical: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, shadowColor: '#f7971e', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.5, shadowRadius: 14, elevation: 10 },
//   fabIcon: { fontSize: 20 },
//   fabText: { fontSize: 17, fontWeight: '900', color: '#1a0a00' },

//   // Backdrop
//   backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.65)' },

//   // Detail Sheet
//   sheet: { backgroundColor: '#0F0C29', borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden', maxHeight: height * 0.9, borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
//   dragHandle: { width: 44, height: 5, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.25)', alignSelf: 'center', marginTop: 10, marginBottom: 4 },

//   sheetImgWrap: { height: 240, position: 'relative' },
//   sheetImg: { width: '100%', height: '100%' },
//   sheetImgGrad: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 },
//   sheetCondBadge: { position: 'absolute', top: 14, left: 14, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
//   sheetSaveBtn: { position: 'absolute', top: 12, right: 14 },
//   sheetImgTitle: { position: 'absolute', bottom: 14, left: 16, right: 16 },
//   sheetImgTitleText: { fontSize: 19, fontWeight: '900', color: '#FFF', textShadowColor: 'rgba(0,0,0,0.8)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 8 },
//   sheetImgViews: { fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4, fontWeight: '600' },

//   sheetContent: { padding: 20 },
//   sheetPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
//   sheetPrice: { fontSize: 30, fontWeight: '900', color: '#FFF' },
//   sheetNegoPill: { backgroundColor: 'rgba(234,179,8,0.15)', borderWidth: 1, borderColor: 'rgba(234,179,8,0.4)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12 },
//   sheetNegoText: { fontSize: 13, color: '#EAB308', fontWeight: '700' },

//   infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 18 },
//   infoChip: { width: (width - 60) / 2, backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: 16, padding: 14, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', alignItems: 'center' },
//   infoChipIcon: { fontSize: 22, marginBottom: 4 },
//   infoChipLabel: { fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: '600', marginBottom: 2 },
//   infoChipValue: { fontSize: 14, color: '#FFF', fontWeight: '800' },

//   sheetSellerCard: { borderRadius: 18, overflow: 'hidden', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)' },
//   sheetSellerGlass: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 14 },
//   sheetSellerAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
//   sheetSellerAvatarText: { fontSize: 30 },
//   sheetSellerInfo: { flex: 1 },
//   sheetSellerName: { fontSize: 17, fontWeight: '800', color: '#FFF' },
//   sheetSellerLocation: { fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 3 },
//   sheetSellerVerified: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#16A34A', justifyContent: 'center', alignItems: 'center' },
//   sheetSellerVerifiedText: { fontSize: 16, color: '#FFF', fontWeight: '900' },

//   safetyBox: { backgroundColor: 'rgba(234,179,8,0.1)', borderRadius: 16, padding: 16, borderWidth: 1, borderColor: 'rgba(234,179,8,0.25)', marginBottom: 10 },
//   safetyTitle: { fontSize: 14, fontWeight: '800', color: '#EAB308', marginBottom: 8 },
//   safetyText: { fontSize: 13, color: 'rgba(255,255,255,0.65)', lineHeight: 22 },

//   // Sheet CTA
//   sheetCta: { position: 'absolute', bottom: 0, left: 0, right: 0 },
//   sheetCtaBg: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingTop: 14, paddingBottom: Platform.OS === 'ios' ? 36 : 18, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)' },
//   callBtn: {},
//   callBtnGlass: { width: 54, height: 54, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
//   callBtnIcon: { fontSize: 24 },
//   waFullBtn: { flex: 1, borderRadius: 18, overflow: 'hidden' },
//   waFullBtnGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 54, gap: 10, paddingHorizontal: 16 },
//   waFullIcon: { fontSize: 22 },
//   waFullText: { fontSize: 16, fontWeight: '800', color: '#FFF', flex: 1 },
//   waFullArrow: { fontSize: 18, color: 'rgba(255,255,255,0.7)' },
// });

// export default MarketplaceListings;
// ═══════════════════════════════════════════════════════════════════════════
//  MarketplaceListings.jsx  —  PREMIUM E-COMMERCE UI
//  Kisan Bazaar — Bold, Clear, Farmer-Friendly
// ═══════════════════════════════════════════════════════════════════════════

import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  FlatList, Dimensions, TextInput, StatusBar, Animated,
  Image, Linking, Modal, Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation, useRoute } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const MarketplaceListings = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { category, listings: initListings } = route.params || {};

  const [listings] = useState(initListings || []);
  const [saved, setSaved] = useState({});
  const [sortBy, setSortBy] = useState('newest');
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const scrollY = useRef(new Animated.Value(0)).current;

  const catColor = category?.color || '#1B4332';

  const openWhatsApp = (phone, title) => {
    const msg = `નમસ્તે! "${title}" ની વધુ માહિતી જોઈએ છે. (KisanBazaar)`;
    Linking.openURL(`whatsapp://send?phone=91${phone}&text=${encodeURIComponent(msg)}`)
      .catch(() => Linking.openURL(`https://wa.me/91${phone}?text=${encodeURIComponent(msg)}`));
  };

  const filtered = [...listings]
    .filter(l => !search || l.title.toLowerCase().includes(search.toLowerCase()) || l.location.includes(search))
    .sort((a, b) => {
      if (sortBy === 'price_low') return parseInt(a.price.replace(/[^\d]/g, '')) - parseInt(b.price.replace(/[^\d]/g, ''));
      if (sortBy === 'price_high') return parseInt(b.price.replace(/[^\d]/g, '')) - parseInt(a.price.replace(/[^\d]/g, ''));
      return 0;
    });

  const ListingCard = ({ item, index }) => {
    const scale = useRef(new Animated.Value(1)).current;
    const cardSaved = saved[item.id];
    const isNew = item.condition === 'new';

    return (
      <Animated.View style={{ transform: [{ scale }], marginBottom: 14 }}>
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setSelectedItem(item)}
          onPressIn={() => Animated.spring(scale, { toValue: 0.97, useNativeDriver: true, speed: 80 }).start()}
          onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true, speed: 20 }).start()}
        >
          <View style={LS.card}>
            <View style={LS.imgWrap}>
              <Image source={{ uri: item.image }} style={LS.img} resizeMode="cover" />

              <LinearGradient
                colors={['rgba(0,0,0,0.4)', 'transparent']}
                style={LS.imgTopGrad}
              />
              <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.55)']}
                style={LS.imgBottomGrad}
              />

              <View style={[LS.condTag, { backgroundColor: isNew ? '#16A34A' : '#EA580C' }]}>
                <Text style={LS.condTagText}>{isNew ? '✦ નવું' : '◉ વপરાયેલ'}</Text>
              </View>

              <TouchableOpacity
                style={LS.saveBtn}
                onPress={() => setSaved(p => ({ ...p, [item.id]: !cardSaved }))}
              >
                <View style={LS.saveBtnInner}>
                  <Text style={{ fontSize: 17 }}>{cardSaved ? '❤️' : '🤍'}</Text>
                </View>
              </TouchableOpacity>

              <View style={LS.viewsTag}>
                <Text style={LS.viewsText}>👁 {item.views}</Text>
              </View>

              <View style={LS.imgTitleBox}>
                <Text style={LS.imgTitle} numberOfLines={2}>{item.title}</Text>
              </View>
            </View>

            <View style={LS.body}>
              <View style={LS.priceRow}>
                <Text style={LS.price}>{item.price}</Text>
                {item.negotiable && (
                  <View style={LS.negoPill}>
                    <Text style={LS.negoText}>ભાવ ચર્ચા ✓</Text>
                  </View>
                )}
                {item.year && (
                  <View style={LS.yearPill}>
                    <Text style={LS.yearText}>{item.year}</Text>
                  </View>
                )}
              </View>

              <View style={LS.metaRow}>
                <Text style={LS.metaText}>📍 {item.location}</Text>
                <View style={LS.metaDivider} />
                <Text style={LS.metaText}>🕐 {item.timeAgo}</Text>
              </View>

              <View style={LS.divider} />

              <View style={LS.footer}>
                <View style={LS.seller}>
                  <View style={[LS.sellerAvatar, { backgroundColor: catColor + '20' }]}>
                    <Text style={LS.sellerAvatarText}>👤</Text>
                  </View>
                  <View>
                    <Text style={LS.sellerName}>{item.seller}</Text>
                    <Text style={LS.sellerRole}>વિક્રેતા</Text>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => openWhatsApp(item.phone, item.title)}
                  activeOpacity={0.85}
                >
                  <LinearGradient
                    colors={['#25D366', '#075E54']}
                    style={LS.waBtn}
                    start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                  >
                    <Text style={LS.waIcon}>💬</Text>
                    <Text style={LS.waText}>WhatsApp</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const headerH = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [200, 130],
    extrapolate: 'clamp',
  });

  return (
    <View style={LS.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <Animated.View style={[LS.header, { height: headerH }]}>
        <LinearGradient
          colors={[catColor, catColor + 'CC', '#0a1a0a']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
        />
        <View style={LS.headerShine} />

        <View style={LS.headerTopRow}>
          <TouchableOpacity style={LS.backBtn} onPress={() => navigation.goBack()}>
            <View style={LS.backBtnInner}>
              <Text style={LS.backBtnText}>←</Text>
            </View>
          </TouchableOpacity>

          <View style={LS.headerCenter}>
            <View style={[LS.headerEmojiBox, { backgroundColor: 'rgba(255,255,255,0.15)' }]}>
              <Text style={LS.headerEmoji}>{category?.emoji || '📦'}</Text>
            </View>
            <View>
              <Text style={LS.headerTitle}>{category?.label || 'Listings'}</Text>
              <Text style={LS.headerSub}>{filtered.length} જાહેરાત મળ્યા</Text>
            </View>
          </View>

          <View style={LS.countBadge}>
            <Text style={LS.countNum}>{filtered.length}</Text>
          </View>
        </View>

        <View style={LS.searchRow}>
          <View style={LS.searchBox}>
            <Text style={{ fontSize: 15 }}>🔍</Text>
            <TextInput
              style={LS.searchInput}
              placeholder="શોધો..."
              placeholderTextColor="rgba(255,255,255,0.45)"
              value={search}
              onChangeText={setSearch}
              selectionColor="#fff"
            />
            {search.length > 0 && (
              <TouchableOpacity onPress={() => setSearch('')}>
                <Text style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>✕</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <ScrollView
          horizontal showsHorizontalScrollIndicator={false}
          style={{ marginTop: 8 }}
          contentContainerStyle={{ gap: 8, paddingHorizontal: 0 }}
        >
          {[
            ['newest', '🕐 નવા'],
            ['price_low', '⬇ સસ્તા'],
            ['price_high', '⬆ મોંઘા'],
          ].map(([val, lbl]) => (
            <TouchableOpacity
              key={val}
              onPress={() => setSortBy(val)}
              style={[LS.sortChip, sortBy === val && LS.sortChipOn]}
            >
              <Text style={[LS.sortChipText, sortBy === val && LS.sortChipTextOn]}>
                {lbl}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>

      {filtered.length === 0 ? (
        <View style={LS.emptyState}>
          <Text style={LS.emptyEmoji}>{category?.emoji || '📦'}</Text>
          <Text style={LS.emptyTitle}>કોઈ જાહેરાત નથી</Text>
          <Text style={LS.emptySub}>પ્રથમ જાહેરાત આપો!</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AgriMarketplace')}>
            <LinearGradient colors={['#FF8008', '#FFC837']} style={LS.emptyBtn}>
              <Text style={LS.emptyBtnText}>➕ જાહેરાત આપો</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      ) : (
        <Animated.FlatList
          data={filtered}
          keyExtractor={i => i.id}
          contentContainerStyle={LS.listContent}
          showsVerticalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { y: scrollY } } }],
            { useNativeDriver: false }
          )}
          scrollEventThrottle={16}
          renderItem={({ item, index }) => <ListingCard item={item} index={index} />}
          ListFooterComponent={<View style={{ height: 120 }} />}
        />
      )}

      {/* ── FAB ─────────────────────────────────────────────────────── */}
      <View style={LS.fab}>
        <TouchableOpacity
          onPress={() => navigation.navigate('AgriMarketplace')}
          activeOpacity={0.88}
        >
          <LinearGradient colors={['#FF8008', '#FFC837']} style={LS.fabGrad}>
            <Text style={LS.fabIcon}>➕</Text>
            <Text style={LS.fabText}>જાહેરાત આપો</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
      <Modal
        visible={!!selectedItem}
        animationType="slide"
        transparent
        onRequestClose={() => setSelectedItem(null)}
      >
        <TouchableOpacity style={LS.backdrop} activeOpacity={1} onPress={() => setSelectedItem(null)} />

        {selectedItem && (
          <View style={LS.sheet}>
            <View style={LS.sheetHandle} />

            <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
              {/* Image */}
              <View style={LS.sheetImgWrap}>
                <Image source={{ uri: selectedItem.image }} style={LS.sheetImg} resizeMode="cover" />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.75)']}
                  style={LS.sheetImgGrad}
                />

                {/* Condition */}
                <View style={[LS.sheetCondTag, {
                  backgroundColor: selectedItem.condition === 'new' ? '#16A34A' : '#EA580C'
                }]}>
                  <Text style={LS.condTagText}>
                    {selectedItem.condition === 'new' ? '✦ નવું' : '◉ વપરાયેલ'}
                  </Text>
                </View>

                {/* Save */}
                <TouchableOpacity
                  style={LS.sheetSave}
                  onPress={() => setSaved(p => ({ ...p, [selectedItem.id]: !saved[selectedItem.id] }))}
                >
                  <Text style={{ fontSize: 28 }}>{saved[selectedItem.id] ? '❤️' : '🤍'}</Text>
                </TouchableOpacity>

                {/* Title */}
                <View style={LS.sheetImgTitleBox}>
                  <Text style={LS.sheetImgTitle}>{selectedItem.title}</Text>
                  <Text style={LS.sheetImgViews}>👁 {selectedItem.views} views</Text>
                </View>
              </View>

              {/* Sheet body */}
              <View style={LS.sheetBody}>
                {/* Price */}
                <View style={LS.sheetPriceRow}>
                  <Text style={LS.sheetPrice}>{selectedItem.price}</Text>
                  {selectedItem.negotiable && (
                    <View style={[LS.negoPill, { borderColor: '#EAB308', backgroundColor: '#FEF9E7' }]}>
                      <Text style={[LS.negoText, { color: '#92400E' }]}>✓ ભાવ ચર્ચા</Text>
                    </View>
                  )}
                </View>

                {/* Info grid */}
                <View style={LS.infoGrid}>
                  {[
                    { icon: '📍', label: 'સ્થળ', value: selectedItem.location },
                    { icon: '📅', label: 'વર્ષ', value: selectedItem.year || '-' },
                    { icon: '🕐', label: 'Posted', value: selectedItem.timeAgo },
                    { icon: '👁', label: 'Views', value: `${selectedItem.views}` },
                  ].map(info => (
                    <View key={info.label} style={LS.infoBox}>
                      <Text style={LS.infoBoxIcon}>{info.icon}</Text>
                      <Text style={LS.infoBoxLabel}>{info.label}</Text>
                      <Text style={LS.infoBoxValue} numberOfLines={1}>{info.value}</Text>
                    </View>
                  ))}
                </View>

                {/* Seller */}
                <View style={[LS.sheetSellerBox, { borderColor: catColor + '30', backgroundColor: catColor + '08' }]}>
                  <View style={[LS.sheetSellerAvatar, { backgroundColor: catColor + '20' }]}>
                    <Text style={{ fontSize: 28 }}>👤</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={LS.sheetSellerName}>{selectedItem.seller}</Text>
                    <Text style={LS.sheetSellerMeta}>📍 {selectedItem.location} · ✓ Verified</Text>
                  </View>
                  <View style={[LS.verifiedBadge, { backgroundColor: catColor }]}>
                    <Text style={LS.verifiedText}>✓</Text>
                  </View>
                </View>

                {/* Tips */}
                <View style={LS.tipsBox}>
                  <Text style={LS.tipsTitle}>🛡️ ખરીદ ટિપ્સ</Text>
                  <Text style={LS.tipText}>• ખરીદ પહેલા રૂબરૂ inspect કરો</Text>
                  <Text style={LS.tipText}>• Online advance payment ટાળો</Text>
                  <Text style={LS.tipText}>• RC / Documents ચકાસો</Text>
                </View>
              </View>

              <View style={{ height: 160 }} />
            </ScrollView>

            {/* CTA Bar */}
            <View style={LS.ctaBar}>
              {/* Call button */}
              <TouchableOpacity
                style={[LS.callBtn, { borderColor: catColor + '40', backgroundColor: catColor + '10' }]}
                onPress={() => Linking.openURL(`tel:${selectedItem.phone}`)}
              >
                <Text style={LS.callBtnIcon}>📞</Text>
              </TouchableOpacity>

              {/* WhatsApp */}
              <TouchableOpacity
                style={LS.waFullBtn}
                onPress={() => {
                  setSelectedItem(null);
                  openWhatsApp(selectedItem.phone, selectedItem.title);
                }}
                activeOpacity={0.88}
              >
                <LinearGradient
                  colors={['#25D366', '#075E54']}
                  style={LS.waFullBtnGrad}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                >
                  <Text style={LS.waFullIcon}>💬</Text>
                  <Text style={LS.waFullText}>WhatsApp પર સંપર્ક</Text>
                  <Text style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)' }}>→</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
};

// ── Styles ─────────────────────────────────────────────────────────────────
const LS = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F6F0' },

  // Header
  header: {
    paddingTop: Platform.OS === 'ios' ? 54 : 36,
    paddingHorizontal: 16,
    paddingBottom: 14,
    overflow: 'hidden',
    zIndex: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  headerShine: {
    position: 'absolute', top: 0, left: 0, right: 0,
    height: '40%', backgroundColor: 'rgba(255,255,255,0.1)',
  },
  headerTopRow: {
    flexDirection: 'row', alignItems: 'center', marginBottom: 14, gap: 10,
  },
  backBtn: {},
  backBtnInner: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center', alignItems: 'center',
  },
  backBtnText: { fontSize: 20, color: '#FFF', fontWeight: '700' },
  headerCenter: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerEmojiBox: {
    width: 44, height: 44, borderRadius: 22,
    justifyContent: 'center', alignItems: 'center',
  },
  headerEmoji: { fontSize: 26 },
  headerTitle: { fontSize: 20, fontWeight: '900', color: '#FFF' },
  headerSub: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '600', marginTop: 1 },
  countBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12, paddingHorizontal: 12, paddingVertical: 6,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)',
  },
  countNum: { fontSize: 16, fontWeight: '900', color: '#FFF' },

  searchRow: {},
  searchBox: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10,
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.28)',
    gap: 10,
  },
  searchInput: { flex: 1, fontSize: 15, color: '#FFF', fontWeight: '500' },

  sortChip: {
    paddingHorizontal: 14, paddingVertical: 7,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)',
  },
  sortChipOn: { backgroundColor: 'rgba(255,255,255,0.3)', borderColor: 'rgba(255,255,255,0.6)' },
  sortChipText: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '600' },
  sortChipTextOn: { color: '#FFF', fontWeight: '800' },

  // List
  listContent: { padding: 14, paddingTop: 12 },

  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    overflow: 'hidden',
    borderWidth: 1, borderColor: '#E8EDE8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  imgWrap: { height: 210, position: 'relative' },
  img: { width: '100%', height: '100%' },
  imgTopGrad: { position: 'absolute', top: 0, left: 0, right: 0, height: 70 },
  imgBottomGrad: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 90 },

  condTag: {
    position: 'absolute', top: 12, left: 12,
    paddingHorizontal: 10, paddingVertical: 5,
    borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)',
  },
  condTagText: { fontSize: 11, color: '#FFF', fontWeight: '800', letterSpacing: 0.3 },

  saveBtn: { position: 'absolute', top: 10, right: 10 },
  saveBtnInner: {
    width: 38, height: 38, borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.85)',
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2, shadowRadius: 4, elevation: 4,
  },

  viewsTag: {
    position: 'absolute', bottom: 50, right: 12,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
  },
  viewsText: { fontSize: 11, color: 'rgba(255,255,255,0.95)' },

  imgTitleBox: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    padding: 12, paddingTop: 0,
  },
  imgTitle: {
    fontSize: 17, fontWeight: '900', color: '#FFF',
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6,
  },

  // Body
  body: { padding: 14, backgroundColor: '#FFFFFF' },
  priceRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap',
  },
  price: { fontSize: 26, fontWeight: '900', color: '#1a2e1a' },
  negoPill: {
    paddingHorizontal: 10, paddingVertical: 4,
    borderWidth: 1.5, borderColor: '#D97706',
    borderRadius: 10, backgroundColor: '#FFFBEB',
  },
  negoText: { fontSize: 11, color: '#92400E', fontWeight: '800' },
  yearPill: {
    paddingHorizontal: 8, paddingVertical: 4,
    backgroundColor: '#F3F4F6', borderRadius: 10,
    marginLeft: 'auto',
  },
  yearText: { fontSize: 12, color: '#6B7280', fontWeight: '700' },

  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  metaText: { fontSize: 13, color: '#6B7280', fontWeight: '600' },
  metaDivider: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#D1D5DB', marginHorizontal: 10 },

  divider: { height: 1, backgroundColor: '#F0F0F0', marginBottom: 12 },

  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seller: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sellerAvatar: {
    width: 36, height: 36, borderRadius: 18,
    justifyContent: 'center', alignItems: 'center',
  },
  sellerAvatarText: { fontSize: 20 },
  sellerName: { fontSize: 14, fontWeight: '800', color: '#1a2e1a' },
  sellerRole: { fontSize: 11, color: '#9CA3AF', fontWeight: '600' },

  waBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: 14,
  },
  waIcon: { fontSize: 16 },
  waText: { fontSize: 13, fontWeight: '800', color: '#FFF' },

  // Empty
  emptyState: {
    flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 32,
  },
  emptyEmoji: { fontSize: 72, marginBottom: 16 },
  emptyTitle: { fontSize: 22, fontWeight: '900', color: '#1a2e1a', marginBottom: 8 },
  emptySub: { fontSize: 15, color: '#6B7280', marginBottom: 24, textAlign: 'center' },
  emptyBtn: { borderRadius: 16, paddingHorizontal: 28, paddingVertical: 14 },
  emptyBtnText: { fontSize: 16, fontWeight: '800', color: '#1a0a00' },

  // FAB
  fab: {
    position: 'absolute', bottom: 24, left: 20, right: 20,
    shadowColor: '#FF8008', shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45, shadowRadius: 14, elevation: 10,
  },
  fabGrad: {
    borderRadius: 20, paddingVertical: 16,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 10,
  },
  fabIcon: { fontSize: 20 },
  fabText: { fontSize: 17, fontWeight: '900', color: '#1a0800' },

  // Modal
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28, borderTopRightRadius: 28,
    overflow: 'hidden',
    maxHeight: height * 0.9,
    borderTopWidth: 1, borderColor: '#E5E7EB',
  },
  sheetHandle: {
    width: 44, height: 5, borderRadius: 3,
    backgroundColor: '#D1D5DB',
    alignSelf: 'center', marginTop: 10, marginBottom: 4,
  },

  sheetImgWrap: { height: 250, position: 'relative' },
  sheetImg: { width: '100%', height: '100%' },
  sheetImgGrad: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 100 },
  sheetCondTag: {
    position: 'absolute', top: 14, left: 14,
    paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10,
  },
  sheetSave: { position: 'absolute', top: 12, right: 14 },
  sheetImgTitleBox: { position: 'absolute', bottom: 14, left: 16, right: 16 },
  sheetImgTitle: {
    fontSize: 20, fontWeight: '900', color: '#FFF',
    textShadowColor: 'rgba(0,0,0,0.8)',
    textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 6,
  },
  sheetImgViews: { fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 4, fontWeight: '600' },

  sheetBody: { padding: 20 },
  sheetPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 18 },
  sheetPrice: { fontSize: 32, fontWeight: '900', color: '#1a2e1a' },

  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 18 },
  infoBox: {
    width: (width - 60) / 2,
    backgroundColor: '#F9FAFB',
    borderRadius: 16, padding: 14,
    alignItems: 'center',
    borderWidth: 1, borderColor: '#E5E7EB',
  },
  infoBoxIcon: { fontSize: 22, marginBottom: 4 },
  infoBoxLabel: { fontSize: 11, color: '#9CA3AF', fontWeight: '600', marginBottom: 2 },
  infoBoxValue: { fontSize: 14, color: '#1a2e1a', fontWeight: '800' },

  sheetSellerBox: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    padding: 14, borderRadius: 18, borderWidth: 1.5, marginBottom: 16,
  },
  sheetSellerAvatar: {
    width: 52, height: 52, borderRadius: 26,
    justifyContent: 'center', alignItems: 'center',
  },
  sheetSellerName: { fontSize: 16, fontWeight: '800', color: '#1a2e1a' },
  sheetSellerMeta: { fontSize: 12, color: '#6B7280', marginTop: 2, fontWeight: '600' },
  verifiedBadge: {
    width: 32, height: 32, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
  },
  verifiedText: { fontSize: 15, color: '#FFF', fontWeight: '900' },

  tipsBox: {
    backgroundColor: '#FFFBEB',
    borderRadius: 16, padding: 14,
    borderWidth: 1.5, borderColor: '#FDE68A',
  },
  tipsTitle: { fontSize: 13, fontWeight: '800', color: '#92400E', marginBottom: 8 },
  tipText: { fontSize: 13, color: '#78350F', lineHeight: 22, fontWeight: '500' },

  // CTA
  ctaBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', gap: 10,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: Platform.OS === 'ios' ? 36 : 18,
    backgroundColor: '#FFF',
    borderTopWidth: 1, borderTopColor: '#F3F4F6',
    shadowColor: '#000', shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08, shadowRadius: 12, elevation: 10,
  },
  callBtn: {
    width: 54, height: 54, borderRadius: 18,
    borderWidth: 2,
    justifyContent: 'center', alignItems: 'center',
  },
  callBtnIcon: { fontSize: 24 },
  waFullBtn: { flex: 1, borderRadius: 18, overflow: 'hidden' },
  waFullBtnGrad: {
    flexDirection: 'row', alignItems: 'center',
    height: 54, gap: 10, paddingHorizontal: 18,
    justifyContent: 'center',
  },
  waFullIcon: { fontSize: 22 },
  waFullText: { fontSize: 16, fontWeight: '800', color: '#FFF', flex: 1 },
});

export default MarketplaceListings;
