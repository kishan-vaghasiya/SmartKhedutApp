import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Platform,
  Animated,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import { Dropdown } from 'react-native-element-dropdown';
import { useLanguage } from '../../context/LanguageContext';

const ORANGE = '#FF6B1A';
const ORANGE_DARK = '#C74D00';
const ORANGE_MID = '#E55A00';
const ORANGE_LIGHT = '#FFF1E8';
const ORANGE_BORDER = '#FFDCC8';

const categories = [
  { id: 'vegetables', label: 'શાકભાજી', icon: '🥬' },
  { id: 'grains', label: 'અનાજ', icon: '🌾' },
  { id: 'oilseeds', label: 'તેલીબિયાં', icon: '🥜' },
  { id: 'cotton', label: 'કપાસ', icon: '🧶' },
  { id: 'fruits', label: 'ફળો', icon: '🍎' },
];

const QUICK_TAGS = ['ઓર્ગેનિક', 'તાજો માલ', 'ઘરનો', 'ખેત સીધો'];

const AddPost = () => {
  const { strings } = useLanguage();

  const units = [
    { value: 'kg', label: strings.kg },
    { value: 'quintal', label: strings.quintal },
    { value: 'ton', label: strings.ton },
    { value: 'piece', label: strings.piece },
  ];

  const navigation = useNavigation<any>();
  const submitScale = useRef(new Animated.Value(1)).current;
  const [newProduct, setNewProduct] = useState<{ title: string; price: string; quantity: string; unit: string; category: string; description: string; location: string; photos: string[] }>({
    title: '',
    price: '',
    quantity: '',
    unit: 'kg',
    category: 'vegetables',
    description: '',
    location: '',
    photos: [],
  });

  const pickImage = async () => {
    const options = { mediaType: 'photo' as const, quality: 0.8 as any, selectionLimit: 5 };
    launchImageLibrary(options as any, (response) => {
      if (response.didCancel) return;
      if (response.errorCode) { Alert.alert('Error', response.errorMessage); return; }
      const selected = (response.assets ?? []).map(a => a.uri).filter((uri): uri is string => Boolean(uri));
      const total = [...newProduct.photos, ...selected].slice(0, 5);
      setNewProduct({ ...newProduct, photos: total });
    });
  };

  const takePhoto = async () => {
    const options = { mediaType: 'photo' as const, quality: 0.8 as any, saveToPhotos: true };
    launchCamera(options as any, (response) => {
      if (response.didCancel) return;
      if (response.errorCode) { Alert.alert('Error', response.errorMessage); return; }
      const uri = response.assets?.[0]?.uri;
      if (uri && newProduct.photos.length < 5) {
        setNewProduct({ ...newProduct, photos: [...newProduct.photos, uri] });
      }
    });
  };

  const removePhoto = (index: number) => {
    setNewProduct({ ...newProduct, photos: newProduct.photos.filter((_, i) => i !== index) });
  };

  const appendTag = (tag: string) => {
    const current = newProduct.description;
    const updated = current ? `${current}, ${tag}` : tag;
    if (updated.length <= 200) {
      setNewProduct({ ...newProduct, description: updated });
    }
  };

  const animateSubmit = () => {
    Animated.sequence([
      Animated.timing(submitScale, { toValue: 0.96, duration: 100, useNativeDriver: true }),
      Animated.timing(submitScale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  const handleSubmitProduct = () => {
    animateSubmit();
    if (!newProduct.title || !newProduct.price || !newProduct.quantity) {
      Alert.alert('ભૂલ', 'કૃપા કરીને બધી માહિતી ભરો.');
      return;
    }
    if (newProduct.photos.length === 0) {
      Alert.alert('ભૂલ', 'ઓછામાં ઓછો એક ફોટો upload કરો.');
      return;
    }
    Alert.alert('સફળતા! 🎉', 'તમારી પોસ્ટ સફળતાપૂર્વક ઉમેરાઈ છે!', [
      { text: 'ઠીક છે', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={ORANGE_DARK} />

      {/* ── HEADER ── */}
      <LinearGradient
        colors={[ORANGE, ORANGE_MID, ORANGE_DARK]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.decor1} />
        <View style={styles.decor2} />
        <View style={styles.decor3} />

        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} activeOpacity={0.7}>
            <Icon name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>{strings.newProduct || 'નવી પ્રોડક્ટ ઉમેરો'}</Text>
            <Text style={styles.headerSub}>{strings.startGrowth || 'તમારા પાક ને બજારમાં લઈ જાઓ 🌱'}</Text>
          </View>

          <View style={styles.headerIconBox}>
            <Text style={styles.headerEmoji}>🛒</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        <SectionCard icon="camera" title={`${strings.addPhoto || 'ફોટો ઉમેરો'} *`}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoStrip}>
            {newProduct.photos.map((uri, index) => (
              <View key={index} style={styles.photoThumb}>
                <Image source={{ uri }} style={styles.photoImg} />
                <TouchableOpacity style={styles.removeBtn} onPress={() => removePhoto(index)} activeOpacity={0.8}>
                  <Icon name="close" size={12} color="#fff" />
                </TouchableOpacity>
              </View>
            ))}
            {newProduct.photos.length < 5 && (
              <>
                <TouchableOpacity style={styles.photoSlot} onPress={takePhoto} activeOpacity={0.7}>
                  <Icon name="camera-plus" size={28} color={ORANGE} />
                  <Text style={styles.photoSlotText}>{strings.takePhoto || 'Camera'}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.photoSlot} onPress={pickImage} activeOpacity={0.7}>
                  <Icon name="image-multiple" size={28} color={ORANGE} />
                  <Text style={styles.photoSlotText}>{strings.gallery || 'Gallery'}</Text>
                </TouchableOpacity>
              </>
            )}
          </ScrollView>
          <Text style={styles.photoHint}>{strings.maxPhotos || 'વધુમાં વધુ 5 ફોટો ઉમેરી શકો છો'}</Text>
        </SectionCard>

        {/* ── PRODUCT INFO ── */}
        <SectionCard icon="information" title={strings.productInfo || 'પ્રોડક્ટ માહિતી'}>
          <FieldLabel icon="tag" label={`${strings.productName || 'પ્રોડક્ટ નામ'} *`} />
          <View style={styles.inputWrap}>
            <Icon name="sprout" size={18} color={ORANGE} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder={strings.productExample || 'દા.ત., તાજા ટામેટા, ઘઉં, કપાસ...'}
              placeholderTextColor="#C0B8B0"
              value={newProduct.title}
              onChangeText={(t) => setNewProduct({ ...newProduct, title: t })}
            />
          </View>

          <FieldLabel icon="shape" label={strings.type || 'શ્રેણી'} style={{ marginTop: 14 }} />
          <Dropdown
            style={styles.dropdown}
            containerStyle={styles.dropdownContainer}
            placeholderStyle={styles.dropdownPlaceholder}
            selectedTextStyle={styles.dropdownSelectedText}
            itemTextStyle={styles.dropdownItemText}
            iconStyle={styles.dropdownIcon}
            data={categories}
            maxHeight={250}
            labelField="label"
            valueField="id"
            placeholder="શ્રેણી પસંદ કરો"
            value={newProduct.category}
            onChange={(item) => {
              setNewProduct({ ...newProduct, category: item.id });
            }}
            renderLeftIcon={() => {
              const selected = categories.find(
                (c) => c.id === newProduct.category
              );

              return (
                <Text style={{ fontSize: 18, marginRight: 8 }}>
                  {selected?.icon}
                </Text>
              );
            }}
            renderItem={(item) => (
              <View style={styles.dropdownItem}>
                <Text style={{ fontSize: 18 }}>{item.icon}</Text>

                <Text style={styles.dropdownRenderText}>
                  {item.label}
                </Text>
              </View>
            )}
          />
        </SectionCard>

        <SectionCard icon="currency-inr" title={strings.priceAndQuantity || 'ભાવ અને જથ્થો'}>
          <FieldLabel icon="currency-inr" label={`${strings.price || 'ભાવ'} (₹) *`} />
          <View style={styles.inputWrap}>
            <Icon name="currency-inr" size={18} color={ORANGE} style={styles.inputIcon} />
            <TextInput
              style={[styles.input, { paddingRight: 80 }]}
              placeholder="0.00"
              placeholderTextColor="#C0B8B0"
              value={newProduct.price}
              onChangeText={(t) => setNewProduct({ ...newProduct, price: t })}
              keyboardType="numeric"
            />
            <View style={styles.perTag}>
              <Text style={styles.perTagText}>per {newProduct.unit}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <FieldLabel icon="package-variant" label={`${strings.quantity || 'જથ્થો'} *`} />
              <View style={styles.inputWrap}>
                <Icon name="layers-triple" size={17} color={ORANGE} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="100"
                  placeholderTextColor="#C0B8B0"
                  value={newProduct.quantity}
                  onChangeText={(t) => setNewProduct({ ...newProduct, quantity: t })}
                  keyboardType="numeric"
                />
              </View>
            </View>
            <View style={{ flex: 1 }}>
              <FieldLabel icon="ruler" label={strings.unit || 'એકમ'} />
              <View style={styles.unitGrid}>
                {units.map((u) => (
                  <TouchableOpacity
                    key={u.value}
                    style={[styles.unitBtn, newProduct.unit === u.value && styles.unitBtnActive]}
                    onPress={() => setNewProduct({ ...newProduct, unit: u.value })}
                    activeOpacity={0.75}
                  >
                    <Text style={[styles.unitLabel, newProduct.unit === u.value && styles.unitLabelActive]}>
                      {u.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
        </SectionCard>

        {/* ── LOCATION ── */}
        <SectionCard icon="map-marker" title={strings.place || 'સ્થળ'}>
          <FieldLabel icon="map-marker-outline" label={strings.location || 'ગામ / શહેર'} />
          <View style={styles.inputWrap}>
            <Icon name="map-marker" size={18} color={ORANGE} style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder={strings.locationExample || 'દા.ત., સુરત, ભાવનગર, અમદાવાદ...'}
              placeholderTextColor="#C0B8B0"
              value={newProduct.location}
              onChangeText={(t) => setNewProduct({ ...newProduct, location: t })}
            />
          </View>
        </SectionCard>

        {/* ── DESCRIPTION ── */}
        <SectionCard icon="note-text" title={strings.detailsOptional || 'વધારાની માહિતી (Optional)'}>
          <TextInput
            style={styles.textarea}
            placeholder={strings.moreInfo || 'તમારા ઉત્પાદન વિશે વધારે જાણકારી આપો...'}
            placeholderTextColor="#C0B8B0"
            value={newProduct.description}
            onChangeText={(t) => t.length <= 200 && setNewProduct({ ...newProduct, description: t })}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>{newProduct.description.length} / 300</Text>


        </SectionCard>

        {/* ── SUBMIT ── */}
        <Animated.View style={{ transform: [{ scale: submitScale }] }}>
          <TouchableOpacity onPress={handleSubmitProduct} activeOpacity={0.85}>
            <LinearGradient
              colors={[ORANGE, ORANGE_DARK]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.submitBtn}
            >
              <Icon name="rocket-launch" size={22} color="#fff" />
              <Text style={styles.submitText}>{strings.postNow || 'હવે પોસ્ટ કરો'} 🚀</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

/* ── Sub-components ── */

const SectionCard = ({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) => (
  <View style={styles.sectionCard}>
    <View style={styles.sectionLabel}>
      <View style={styles.sectionIconBox}>
        <Icon name={icon} size={15} color={ORANGE} />
      </View>
      <Text style={styles.sectionLabelText}>{title}</Text>
    </View>
    {children}
  </View>
);

const FieldLabel = ({ icon, label, style }: { icon: string; label: string; style?: any }) => (
  <View style={[styles.fieldLabelRow, style]}>
    <Icon name={icon} size={14} color={ORANGE} />
    <Text style={styles.fieldLabelText}>{label}</Text>
  </View>
);

/* ── Styles ── */

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },

  /* Header */
  header: {
    paddingTop: Platform.OS === 'ios' ? 54 : 38,
    paddingBottom: 28,
    paddingHorizontal: 20,
    borderBottomLeftRadius: moderateScale(24),
    borderBottomRightRadius: moderateScale(24),
    overflow: 'hidden',
    position: 'relative',
  },
  decor1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -70,
    left: -55,
  },
  decor2: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.06)',
    bottom: -40,
    right: -30,
  },
  decor3: {
    position: 'absolute',
    width: 75,
    height: 75,
    borderRadius: 37,
    backgroundColor: 'rgba(255,255,255,0.07)',
    top: 14,
    right: 85,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    zIndex: 2,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: scale(18),
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.3,
  },
  headerSub: {
    fontSize: scale(11),
    color: 'rgba(255,255,255,0.82)',
    marginTop: 3,
    fontWeight: '500',
  },
  headerIconBox: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerEmoji: {
    fontSize: 22,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 20,
    zIndex: 2,
  },
  progressDot: {
    flex: 1,
    height: 4,
    borderRadius: 99,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  progressDotActive: {
    backgroundColor: '#fff',
  },

  /* Scroll */
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },

  /* Section Card */
  sectionCard: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(20),
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8 },
      android: { elevation: 2 },
    }),
  },
  sectionLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  sectionIconBox: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: ORANGE_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionLabelText: {
    fontSize: scale(11),
    fontWeight: '700',
    color: ORANGE,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },

  /* Field Label */
  fieldLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 8,
  },
  fieldLabelText: {
    fontSize: scale(12),
    fontWeight: '600',
    color: '#444',
  },

  /* Input */
  inputWrap: {
    position: 'relative',
    justifyContent: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: 13,
    zIndex: 1,
  },
  input: {
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#EEEEEE',
    paddingHorizontal: 14,
    paddingLeft: 40,
    paddingVertical: Platform.OS === 'ios' ? 14 : 12,
    fontSize: scale(13),
    color: '#222',
    fontWeight: '500',
  },
  perTag: {
    position: 'absolute',
    right: 12,
    backgroundColor: ORANGE_LIGHT,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
  },
  perTagText: {
    fontSize: scale(11),
    color: ORANGE_DARK,
    fontWeight: '700',
  },

  /* Row */
  row: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 14,
  },

  /* Photos */
  photoStrip: {
    flexDirection: 'row',
  },
  photoThumb: {
    width: 80,
    height: 80,
    borderRadius: 14,
    marginRight: 10,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 2,
    borderColor: ORANGE,
  },
  photoImg: {
    width: '100%',
    height: '100%',
  },
  removeBtn: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.65)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoSlot: {
    width: 80,
    height: 80,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: ORANGE,
    borderStyle: 'dashed',
    backgroundColor: ORANGE_LIGHT,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    gap: 4,
  },
  photoSlotText: {
    fontSize: scale(11),
    color: ORANGE,
    fontWeight: '700',
  },
  photoHint: {
    fontSize: scale(11),
    color: '#AAA',
    marginTop: 10,
    textAlign: 'center',
  },

  /* Categories */
  catScroll: {
    flexDirection: 'row',
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 99,
    borderWidth: 1.5,
    borderColor: '#EEE',
    backgroundColor: '#F9F9F9',
    marginRight: 8,
  },
  catChipActive: {
    backgroundColor: ORANGE,
    borderColor: ORANGE,
  },
  catEmoji: {
    fontSize: 15,
  },
  catLabel: {
    fontSize: scale(12),
    fontWeight: '600',
    color: '#555',
  },
  catLabelActive: {
    color: '#fff',
  },

  /* Units */
  unitGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  unitBtn: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#EEE',
    backgroundColor: '#F9F9F9',
    alignItems: 'center',
  },
  unitBtnActive: {
    backgroundColor: ORANGE_LIGHT,
    borderColor: ORANGE,
  },
  unitLabel: {
    fontSize: scale(12),
    fontWeight: '700',
    color: '#666',
  },
  unitLabelActive: {
    color: ORANGE_DARK,
  },

  /* Textarea */
  textarea: {
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#EEE',
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
    fontSize: scale(13),
    color: '#222',
    height: verticalScale(90),
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: scale(11),
    color: '#BBB',
    textAlign: 'right',
    marginTop: 6,
  },

  /* Quick Tags */
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  tagPill: {
    backgroundColor: ORANGE_LIGHT,
    borderWidth: 1,
    borderColor: ORANGE_BORDER,
    borderRadius: 99,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  tagText: {
    fontSize: scale(12),
    color: ORANGE_DARK,
    fontWeight: '700',
  },

  /* Submit */
  submitBtn: {
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    ...Platform.select({
      ios: { shadowColor: ORANGE, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12 },
      android: { elevation: 6 },
    }),
  },
  submitText: {
    fontSize: scale(17),
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.3,
  },
  dropdown: {
    height: 52,
    borderColor: '#EEEEEE',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#F9F9F9',
  },

  dropdownContainer: {
    borderRadius: 14,
    borderWidth: 0,
    paddingVertical: 6,
  },

  dropdownPlaceholder: {
    fontSize: scale(13),
    color: '#999',
    fontWeight: '500',
  },

  dropdownSelectedText: {
    fontSize: scale(13),
    color: '#222',
    fontWeight: '600',
  },

  dropdownIcon: {
    width: 20,
    height: 20,
  },

  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },

  dropdownRenderText: {
    marginLeft: 10,
    fontSize: scale(13),
    color: '#222',
    fontWeight: '600',
  },

  dropdownItemText: {
    fontSize: scale(13),
    color: '#222',
  },
});

export default AddPost;
