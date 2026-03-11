import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
  StatusBar,
} from 'react-native';
import ProductCard from '../../components/ProductCard/ProductCard';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import COLORS from '../../theme/Colors';
import GradientStatusBar from '../../components/StatusBar/GradientStatusBar';

// ─── Sample Data ─────────────────────────────────────────────────────────────

const INITIAL_PRODUCTS = [
  {
    id: '1',
    title: 'તાજા મગફળી',
    price: '50',
    unit: 'kg',
    quantity: '100',
    category: 'oilseeds',
    seller: 'રમેશભાઈ પટેલ',
    location: 'અમદાવાદ, ગુજરાત',
    image: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400',
    rating: 4.5,
    posted: '2 કલાક પહેલાં',
    verified: true,
  },
  {
    id: '2',
    title: 'કપાસ ઉત્તમ ગુણવત્તા',
    price: '6500',
    unit: 'quintal',
    quantity: '50',
    category: 'cotton',
    seller: 'સુરેશભાઈ શાહ',
    location: 'સુરત, ગુજરાત',
    image: 'https://images.unsplash.com/photo-1586063893123-9198ca9d0b40?w=400',
    rating: 4.8,
    posted: '5 કલાક પહેલાં',
    verified: true,
  },
  {
    id: '3',
    title: 'તાજા ટામેટાં',
    price: '25',
    unit: 'kg',
    quantity: '200',
    category: 'vegetables',
    seller: 'મહેશભાઈ પરમાર',
    location: 'વડોદરા, ગુજરાત',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
    rating: 4.3,
    posted: '1 દિવસ પહેલાં',
    verified: false,
  },
  {
    id: '4',
    title: 'ઘઉંના દાણા',
    price: '2200',
    unit: 'quintal',
    quantity: '100',
    category: 'grains',
    seller: 'કૈલાશભાઈ ઠાકોર',
    location: 'રાજકોટ, ગુજરાત',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
    rating: 4.7,
    posted: '3 કલાક પહેલાં',
    verified: true,
  },
  {
    id: '5',
    title: 'લીલી ડુંગળી',
    price: '30',
    unit: 'kg',
    quantity: '80',
    category: 'vegetables',
    seller: 'ભાવેશભાઈ ચૌધરી',
    location: 'ભૂજ, ગુજરાત',
    image: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=400',
    rating: 4.2,
    posted: '6 કલાક પહેલાં',
    verified: false,
  },
];

const CATEGORIES = [
  { id: 'all', label: 'બધું', icon: '🌾' },
  { id: 'vegetables', label: 'શાકભાજી', icon: '🥬' },
  { id: 'grains', label: 'અનાજ', icon: '🌾' },
  { id: 'oilseeds', label: 'તેલીબિયાં', icon: '🥜' },
  { id: 'cotton', label: 'કપાસ', icon: '🧶' },
  { id: 'fruits', label: 'ફળો', icon: '🍎' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

const CategoryChip = ({ cat, isActive, onPress }) => (
  <TouchableOpacity
    style={[styles.chip, isActive && styles.chipActive]}
    onPress={onPress}
    activeOpacity={0.75}
  >
    <Text style={styles.chipIcon}>{cat.icon}</Text>
    <Text style={[styles.chipLabel, isActive && styles.chipLabelActive]}>
      {cat.label}
    </Text>
  </TouchableOpacity>
);

const EmptyState = () => (
  <View style={styles.emptyWrap}>
    <Text style={styles.emptyEmoji}>🌿</Text>
    <Text style={styles.emptyTitle}>કોઈ ઉત્પાદન મળ્યું નથી</Text>
    <Text style={styles.emptyHint}>શ્રેણી બદલો અથવા નવી ખોજ કરો</Text>
  </View>
);

// ─── Main Screen ──────────────────────────────────────────────────────────────

const AllProduct = () => {
  const navigation = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [products] = useState(INITIAL_PRODUCTS);

  const filteredProducts = products.filter((p) => {
    const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      p.title.toLowerCase().includes(q) ||
      p.seller.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const renderItem = ({ item }) => (
    <ProductCard
      item={item}
      onPress={() => navigation.navigate('ProductDetails', { product: item })}
    />
  );

  const ListHeader = () => (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipsRow}
      >
        {CATEGORIES.map((cat) => (
          <CategoryChip
            key={cat.id}
            cat={cat}
            isActive={selectedCategory === cat.id}
            onPress={() => setSelectedCategory(cat.id)}
          />
        ))}
      </ScrollView>

      <View style={styles.resultRow}>
        <Text style={styles.resultCount}>
          {filteredProducts.length} ઉત્પાદન મળ્યા
        </Text>
        <View style={styles.sortPill}>
          <Text style={styles.sortText}>⬇ નવા પ્રથમ</Text>
        </View>
      </View>
    </>
  );

  return (
    <View style={styles.root}>
      {/* <StatusBar barStyle="light-content" backgroundColor="#C74D00" /> */}
      <GradientStatusBar />

      <View style={styles.headerWrap}>
        <LinearGradient
          colors={['#FF6B1A', '#E55A00', '#C74D00']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.decCircle1} />
        <View style={styles.decCircle2} />

        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>બજાર 🛒</Text>
          <Text style={styles.headerSub}>ખેડૂત-થી-ગ્રાહક સીધો સોદો</Text>
        </View>
        <View style={styles.searchBar}>
          <Text style={styles.searchEmoji}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="પાક અથવા વેચનાર શોધો..."
            placeholderTextColor="#B0B8C1"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation.navigate('AddPost')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#22C55E', '#16A34A']}
              style={styles.addBtnGrad}
            >
              <Text style={styles.addBtnText}>+ નવું</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={<ListHeader />}
        ListEmptyComponent={<EmptyState />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  headerWrap: {
    overflow: 'hidden',
    height: verticalScale(145),
    justifyContent: 'flex-end',
    borderBottomLeftRadius: moderateScale(16),
    borderBottomRightRadius: moderateScale(16),
  },
  headerContent: {
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(14),
  },
  headerTitle: {
    fontSize: moderateScale(26),
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
  headerSub: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.82)',
    fontWeight: '500',
    marginTop: 2,
  },
  decCircle1: {
    position: 'absolute',
    width: scale(100),
    height: scale(100),
    borderRadius: scale(65),
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: -scale(30),
    right: -scale(20),
  },
  decCircle2: {
    position: 'absolute',
    width: scale(65),
    height: scale(65),
    borderRadius: scale(35),
    backgroundColor: 'rgba(255,255,255,0.06)',
    top: scale(10),
    right: scale(55),
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(16),
    paddingHorizontal: scale(14),
    height: verticalScale(50),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    marginHorizontal: scale(10),
    marginBottom: verticalScale(10),
  },
  searchEmoji: {
    fontSize: moderateScale(17),
    marginRight: scale(8),
  },
  searchInput: {
    flex: 1,
    fontSize: moderateScale(14),
    color: '#1A2233',
    fontWeight: '500',
  },
  clearBtn: {
    fontSize: moderateScale(14),
    color: '#B0B8C1',
    paddingHorizontal: scale(4),
  },
  addBtn: {
    marginLeft: scale(10),
    borderRadius: moderateScale(11),
    overflow: 'hidden',
    shadowColor: '#22C55E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 4,
  },
  addBtnGrad: {
    paddingHorizontal: scale(15),
    paddingVertical: verticalScale(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: {
    color: COLORS.white,
    fontSize: moderateScale(13),
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  chipsRow: {
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(8),
    gap: scale(10),
    flexDirection: 'row',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(22),
    paddingHorizontal: scale(13),
    paddingVertical: verticalScale(7),
    borderWidth: 1.5,
    borderColor: '#E8ECF0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  chipActive: {
    backgroundColor: '#FF6B1A',
    borderColor: '#E55A00',
    shadowColor: '#FF6B1A',
    shadowOpacity: 0.3,
    elevation: 5,
  },
  chipIcon: {
    fontSize: moderateScale(15),
    marginRight: scale(5),
  },
  chipLabel: {
    fontSize: moderateScale(12),
    color: '#6B7280',
    fontWeight: '700',
  },
  chipLabelActive: {
    color: '#FFFFFF',
  },

  // ── Result Row
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: scale(18),
    marginTop: verticalScale(4),
    marginBottom: verticalScale(10),
  },
  resultCount: {
    fontSize: moderateScale(12),
    color: '#8A94A6',
    fontWeight: '600',
  },
  sortPill: {
    backgroundColor: '#FFF4ED',
    borderRadius: moderateScale(10),
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderWidth: 1,
    borderColor: '#FFD5B8',
  },
  sortText: {
    fontSize: moderateScale(11),
    color: '#E55A00',
    fontWeight: '700',
  },

  // ── FlatList content
  listContent: {
    paddingHorizontal: scale(8),
    paddingBottom: verticalScale(28),
  },

  // ── Empty State
  emptyWrap: {
    alignItems: 'center',
    paddingTop: verticalScale(60),
    paddingBottom: verticalScale(40),
  },
  emptyEmoji: {
    fontSize: moderateScale(50),
    marginBottom: verticalScale(12),
  },
  emptyTitle: {
    fontSize: moderateScale(16),
    fontWeight: '700',
    color: '#374151',
    marginBottom: verticalScale(6),
  },
  emptyHint: {
    fontSize: moderateScale(13),
    color: '#9CA3AF',
    fontWeight: '500',
  },
});

export default AllProduct;
