import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    TextInput,
    StatusBar,
    TextInputProps,
    Animated,
    Platform,
    KeyboardAvoidingView,
    Alert,
    Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { CATEGORIES } from './Marketplacecategories';
import { useLanguage } from '../../context/LanguageContext';

const { width } = Dimensions.get('window');

const T = {
    headerBg: '#16053A',
    headerMid: '#2E1060',
    saffron: '#FF7700',
    gold: '#FFB800',
    pageBg: '#F2F0FB',
    white: '#FFFFFF',
    ink: '#16053A',
    inkMid: '#4A3E72',
    inkMuted: '#8C86A8',
    fieldBg: '#F9F8FE',
    fieldBord: '#D8D2EC',
    fieldActive: '#FF7700',
    error: '#DC2626',
    green: '#16A34A',
};

const STEPS = [
    { id: 1, label: 'Category' },
    { id: 2, label: 'Details' },
    { id: 3, label: 'Photos' },
];

const MOCK_PHOTOS = [
    'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?w=400',
    'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=400',
    'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
];

type FieldProps = {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder: string;
    keyboardType?: TextInputProps['keyboardType'];
    multiline?: boolean;
    error?: string;
    required?: boolean;
    maxLength?: number;
};

const Field = ({
    label,
    value,
    onChangeText,
    placeholder,
    keyboardType = 'default',
    multiline = false,
    error,
    required,
    maxLength,
}: FieldProps) => {
    const [focused, setFocused] = useState<boolean>(false);
    return (
        <View style={F.wrap}>
            <Text style={F.label}>
                {label}
                {required && <Text style={{ color: T.error }}> *</Text>}
            </Text>
            <TextInput
                style={[
                    F.input,
                    multiline && F.inputMulti,
                    focused && F.inputFocused,
                    error && F.inputError,
                ]}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={T.inkMuted}
                keyboardType={keyboardType}
                multiline={multiline}
                maxLength={maxLength}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                selectionColor={T.saffron}
                textAlignVertical={multiline ? 'top' : 'center'}
            />
            {error && <Text style={F.error}>{error}</Text>}
        </View>
    );
};

const F = StyleSheet.create({
    wrap: {
        marginBottom: 14
    },
    label: {
        fontSize: 11,
        fontWeight: '800',
        color: T.inkMid,
        marginBottom: 5
    },
    input: {
        backgroundColor: T.fieldBg,
        borderWidth: 1.5,
        borderColor: T.fieldBord,
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 11,
        fontSize: 14,
        fontWeight: '600',
        color: T.ink,
    },
    inputMulti: { height: 90, paddingTop: 12 },
    inputFocused: { borderColor: T.saffron, backgroundColor: '#FFF8F0' },
    inputError: { borderColor: T.error },
    error: { fontSize: 11, color: T.error, fontWeight: '600', marginTop: 4 },
});

type ToggleProps = {
    label: string;
    value: boolean;
    onPress: () => void;
};

const Toggle = ({ label, value, onPress }: ToggleProps) => (
    <TouchableOpacity
        style={[TG.wrap, value && TG.wrapOn]}
        onPress={onPress}
        activeOpacity={0.8}
    >
        <View style={[TG.dot, value && TG.dotOn]} />
        <Text style={[TG.txt, value && TG.txtOn]}>{label}</Text>
    </TouchableOpacity>
);

const TG = StyleSheet.create({
    wrap: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 14, paddingVertical: 9, borderRadius: 22, borderWidth: 1.5, borderColor: T.fieldBord, backgroundColor: T.fieldBg },
    wrapOn: { backgroundColor: '#F0FDF4', borderColor: T.green },
    dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: T.inkMuted },
    dotOn: { backgroundColor: T.green },
    txt: { fontSize: 12, fontWeight: '700', color: T.inkMuted },
    txtOn: { color: '#166534' },
});

const AddAgriMarketplace = () => {
    const navigation = useNavigation<any>();
    const { strings } = useLanguage();

    const [step, setStep] = useState<number>(1);
    const stepAnim = useRef(new Animated.Value(0)).current;

    const [selectedCat, setSelectedCat] = useState<any>(null);
    const [title, setTitle] = useState<string>('');
    const [price, setPrice] = useState<string>('');
    const [year, setYear] = useState<string>('');
    const [location, setLocation] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [condition, setCondition] = useState<string>('used');
    const [negotiable, setNegotiable] = useState<boolean>(true);
    const [phone, setPhone] = useState<string>('');
    const [photos, setPhotos] = useState<string[]>([]);

    const [errors, setErrors] = useState<Record<string, string>>({});

    const goTo = (next: number) => {
        Animated.sequence([
            Animated.timing(stepAnim, { toValue: 1, duration: 160, useNativeDriver: true }),
            Animated.timing(stepAnim, { toValue: 0, duration: 160, useNativeDriver: true }),
        ]).start();
        setStep(next);
    };

    const validateStep1 = () => {
        if (!selectedCat) {
            Alert.alert(strings.category, strings.selectCategoryError);
            return false;
        }
        return true;
    };

    const validateStep2 = () => {
        const e: Record<string, string> = {};
        if (!title.trim()) e.title = strings.titleRequired;
        if (!price.trim()) e.price = strings.priceRequired;
        if (!location.trim()) e.location = strings.locationRequired;
        if (!phone.trim() || phone.length < 10) e.phone = strings.validPhoneRequired;
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleNext = () => {
        if (step === 1 && validateStep1()) goTo(2);
        if (step === 2 && validateStep2()) goTo(3);
    };

    const handleBack = () => {
        if (step > 1) goTo(step - 1);
        else navigation.goBack();
    };

    const togglePhoto = (url: string) => {
        setPhotos(prev =>
            prev.includes(url) ? prev.filter(p => p !== url) : [...prev, url].slice(0, 4),
        );
    };

    const handleSubmit = () => {
        if (photos.length === 0) {
            Alert.alert('Photos', 'Please select at least 1 photo.');
            return;
        }
        Alert.alert(
            '🎉 Success!',
            'Your ad has been posted successfully!\n\nIt will appear in listings shortly.',
            [{ text: 'OK', onPress: () => navigation.goBack() }],
        );
    };

    const stepOpacity = stepAnim.interpolate({
        inputRange: [0, 0.5, 1], outputRange: [1, 0, 1],
    });

    return (
        <KeyboardAvoidingView
            style={S.root}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <View style={S.header}>
                <View style={S.blob1} />
                <View style={S.blob2} />

                <View style={S.headerRow}>
                    <TouchableOpacity onPress={handleBack}>
                        <View style={S.backBtn}>
                            <Text style={S.backBtnTxt}>←</Text>
                        </View>
                    </TouchableOpacity>
                    <View style={{ flex: 1 }}>
                        <Text style={S.headerTitle}>{strings.newAdvertisement}</Text>
                        <Text style={S.headerSub}>
                            {step === 1 && strings.selectCategory}
                            {step === 2 && strings.enterDetails}
                            {step === 3 && strings.uploadPhotos}
                        </Text>
                    </View>
                    <View style={S.stepBadge}>
                        <Text style={S.stepBadgeTxt}>{step}/3</Text>
                    </View>
                </View>

                <View style={S.progressRow}>
                    {STEPS.map((s) => (
                        <View key={s.id} style={S.progressItem}>
                            <View
                                style={[
                                    S.progressBar,
                                    step > s.id && S.progressDone,
                                    step === s.id && S.progressActive,
                                ]}
                            />
                            <Text style={[
                                S.progressLbl,
                                step === s.id && S.progressLblActive,
                            ]}>
                                {s.label}
                            </Text>
                        </View>
                    ))}
                </View>
            </View>

            <Animated.View style={[{ flex: 1 }, { opacity: stepOpacity }]}>
                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={S.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {step === 1 && (
                        <>
                            <View style={S.section}>
                                <View style={S.sectionHeader}>
                                    <View style={S.sectionDot} />
                                    <Text style={S.sectionTitle}>{strings.selectCategory}</Text>
                                </View>
                                <View style={S.catGrid}>
                                    {CATEGORIES.map((cat) => {
                                        const sel = selectedCat?.id === cat.id;
                                        return (
                                            <TouchableOpacity
                                                key={cat.id}
                                                style={[S.catChip, sel && { backgroundColor: cat.topBg, borderColor: cat.topBg }]}
                                                onPress={() => setSelectedCat(cat)}
                                                activeOpacity={0.8}
                                            >
                                                <Text style={S.catEmoji}>{cat.emoji}</Text>
                                                <Text
                                                    style={[S.catLabel, sel && { color: T.white }]}
                                                    numberOfLines={2}
                                                >
                                                    {cat.label}
                                                </Text>
                                                {sel && (
                                                    <View style={S.catTick}>
                                                        <Text style={{ fontSize: 10, color: T.white, fontWeight: '900' }}>✓</Text>
                                                    </View>
                                                )}
                                            </TouchableOpacity>
                                        );
                                    })}
                                </View>
                            </View>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            {selectedCat && (
                                <View style={[S.selectedCatPill, { backgroundColor: selectedCat.topBg + '18', borderColor: selectedCat.topBg + '40' }]}>
                                    <Text style={{ fontSize: 18 }}>{selectedCat.emoji}</Text>
                                    <Text style={[S.selectedCatTxt, { color: selectedCat.tc }]}>
                                        {selectedCat.label}
                                    </Text>
                                    <TouchableOpacity
                                        onPress={() => { setSelectedCat(null); goTo(1); }}
                                        style={S.changeCatBtn}
                                    >
                                        <Text style={S.changeCatTxt}>{strings.change}</Text>
                                    </TouchableOpacity>
                                </View>
                            )}

                            <View style={S.section}>
                                <View style={S.sectionHeader}>
                                    <View style={S.sectionDot} />
                                    <Text style={S.sectionTitle}>{strings.enterDetails}</Text>
                                </View>

                                <Field
                                    label={strings.title}
                                    value={title}
                                    onChangeText={t => { setTitle(t); setErrors(e => ({ ...e, title: '' })); }}
                                    placeholder={strings.titlePlaceholder}
                                    error={errors.title}
                                    required
                                    maxLength={80}
                                />

                                <View style={S.row}>
                                    <View style={{ flex: 1 }}>
                                        <Field
                                            label={strings.price}
                                            value={price}
                                            onChangeText={t => { setPrice(t); setErrors(e => ({ ...e, price: '' })); }}
                                            placeholder="85000"
                                            keyboardType="numeric"
                                            error={errors.price}
                                            required
                                        />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Field
                                            label={strings.year}
                                            value={year}
                                            onChangeText={setYear}
                                            placeholder="2021"
                                            keyboardType="numeric"
                                            maxLength={4}
                                        />
                                    </View>
                                </View>

                                <Field
                                    label={strings.location}
                                    value={location}
                                    onChangeText={t => { setLocation(t); setErrors(e => ({ ...e, location: '' })); }}
                                    placeholder={strings.locationExample}
                                    error={errors.location}
                                    required
                                />

                                <Field
                                    label={strings.phoneNumber}
                                    value={phone}
                                    onChangeText={t => { setPhone(t); setErrors(e => ({ ...e, phone: '' })); }}
                                    placeholder="9876543210"
                                    keyboardType="phone-pad"
                                    error={errors.phone}
                                    required
                                    maxLength={10}
                                />

                                <Field
                                    label={strings.descriptionOptional}
                                    value={description}
                                    onChangeText={setDescription}
                                    placeholder={strings.moreAdvertisementInfo}
                                    multiline
                                    maxLength={300}
                                />
                            </View>

                            <View style={S.section}>
                                <View style={S.sectionHeader}>
                                    <View style={S.sectionDot} />
                                    <Text style={S.sectionTitle}>{strings.condition}</Text>
                                </View>
                                <View style={S.condRow}>
                                    {['new', 'used'].map(c => {
                                        const sel = condition === c;
                                        return (
                                            <TouchableOpacity
                                                key={c}
                                                style={[
                                                    S.condBtn,
                                                    sel && c === strings.newCondition && S.condBtnNew,
                                                    sel && c === strings.usedCondition && S.condBtnUsed,
                                                ]}
                                                onPress={() => setCondition(c)}
                                                activeOpacity={0.8}
                                            >
                                                <Text style={[S.condBtnTxt, sel && S.condBtnTxtSel]}>
                                                    {c === strings.newCondition ? '✦ ' + strings.newCondition : c === strings.usedCondition ? '◉ ' + strings.usedCondition : c}
                                                </Text>
                                            </TouchableOpacity>
                                        );
                                    })}
                                </View>
                            </View>

                            <View style={S.section}>
                                <View style={S.sectionHeader}>
                                    <View style={S.sectionDot} />
                                    <Text style={S.sectionTitle}>{strings.otherOptions}</Text>
                                </View>
                                <View style={S.toggleRow}>
                                    <Toggle
                                        label={strings.priceNegotiable}
                                        value={negotiable}
                                        onPress={() => setNegotiable(v => !v)}
                                    />
                                </View>
                            </View>
                        </>
                    )}

                    {/* ── STEP 3: Photos ── */}
                    {step === 3 && (
                        <>
                            <View style={S.section}>
                                <View style={S.sectionHeader}>
                                    <View style={S.sectionDot} />
                                    <Text style={S.sectionTitle}>{strings.uploadPhotos}</Text>
                                </View>
                                <Text style={S.photoHint}>
                                    {strings.maxPhotosInfo}
                                </Text>

                                <View style={S.photoGrid}>
                                    {MOCK_PHOTOS.map((url, i) => {
                                        const sel = photos.includes(url);
                                        return (
                                            <TouchableOpacity
                                                key={i}
                                                style={[S.photoBox, sel && S.photoBoxSel]}
                                                onPress={() => togglePhoto(url)}
                                                activeOpacity={0.85}
                                            >
                                                <View style={[S.photoThumb, { backgroundColor: ['#FF6B2B20', '#2070CC20', '#1E9845 20', '#7048D020'][i] }]}>
                                                    <Text style={{ fontSize: 32 }}>
                                                        {['📸', '🖼️', '🌄', '🏞️'][i]}
                                                    </Text>
                                                </View>
                                                {sel && (
                                                    <View style={S.photoTick}>
                                                        <Text style={{ fontSize: 14, color: T.white, fontWeight: '900' }}>✓</Text>
                                                    </View>
                                                )}
                                                <Text style={S.photoNumTxt}>{strings.photo} {i + 1}</Text>
                                            </TouchableOpacity>
                                        );
                                    })}
                                </View>

                                <Text style={S.photoCount}>
                                    {photos.length} / 4 {strings.photosSelected}
                                </Text>
                            </View>

                            <View style={S.summaryCard}>
                                <View style={S.sectionHeader}>
                                    <View style={S.sectionDot} />
                                    <Text style={S.sectionTitle}>{strings.summary}</Text>
                                </View>

                                {[
                                    { lbl: 'Category', val: `${selectedCat?.emoji} ${selectedCat?.label}` },
                                    { lbl: 'Title', val: title || '—' },
                                    { lbl: 'Price', val: price ? `₹${price}` : '—' },
                                    { lbl: 'Location', val: location || '—' },
                                    { lbl: 'Condition', val: condition === 'new' ? '✦ Navun' : '◉ Vaparayel' },
                                    { lbl: 'Negotiable', val: negotiable ? '✓ Yes' : '✗ No' },
                                    { lbl: 'Phone', val: phone || '—' },
                                ].map(row => (
                                    <View key={row.lbl} style={S.summaryRow}>
                                        <Text style={S.summaryLbl}>{row.lbl}</Text>
                                        <Text style={S.summaryVal} numberOfLines={1}>{row.val}</Text>
                                    </View>
                                ))}
                            </View>
                        </>
                    )}

                    <View style={{ height: 140 }} />
                </ScrollView>
            </Animated.View>

            <View style={S.ctaBar}>
                {step > 1 && (
                    <TouchableOpacity style={S.backCta} onPress={handleBack} activeOpacity={0.8}>
                        <Text style={S.backCtaTxt}>← Back</Text>
                    </TouchableOpacity>
                )}

                {step < 3 ? (
                    <TouchableOpacity style={S.nextCta} onPress={handleNext} activeOpacity={0.88}>
                        <LinearGradient
                            colors={[T.saffron, T.gold]}
                            style={S.nextCtaGrad}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={S.nextCtaTxt}>
                                {step === 1 ? strings.categoryToDetails : strings.detailsToPhotos}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity style={S.nextCta} onPress={handleSubmit} activeOpacity={0.88}>
                        <LinearGradient
                            colors={['#16A34A', '#15803D']}
                            style={S.nextCtaGrad}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                        >
                            <Text style={S.nextCtaTxt}>📢 {strings.publishAdvertisement}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                )}
            </View>
        </KeyboardAvoidingView>
    );
};

// ─── Styles ──────────────────────────────────────────────────────────────────
const S = StyleSheet.create({

    root: { flex: 1, backgroundColor: T.pageBg },

    // ── Header ─────────────────────────────────────────────────────────────────
    header: {
        backgroundColor: T.headerBg,
        paddingTop: Platform.OS === 'ios' ? 58 : 44,
        paddingHorizontal: 18,
        paddingBottom: 18,
        overflow: 'hidden',
        shadowColor: '#0A0520',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 14,
    },
    blob1: {
        position: 'absolute', width: 200, height: 200, borderRadius: 100,
        backgroundColor: T.headerMid, top: -70, right: -55, opacity: 0.7,
    },
    blob2: {
        position: 'absolute', width: 130, height: 130, borderRadius: 65,
        backgroundColor: T.saffron, bottom: -60, left: -30, opacity: 0.11,
    },
    headerRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18, zIndex: 2,
    },
    backBtn: {
        width: 38, height: 38, borderRadius: 19,
        backgroundColor: 'rgba(255,255,255,0.14)',
        borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.26)',
        justifyContent: 'center', alignItems: 'center',
    },
    backBtnTxt: { fontSize: 20, color: T.white, fontWeight: '700' },
    headerTitle: { fontSize: 20, fontWeight: '900', color: T.white, letterSpacing: -0.3 },
    headerSub: { fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: '600', marginTop: 2 },
    stepBadge: {
        backgroundColor: 'rgba(255,119,0,0.22)', borderRadius: 12,
        borderWidth: 1, borderColor: 'rgba(255,119,0,0.4)',
        paddingHorizontal: 10, paddingVertical: 4,
    },
    stepBadgeTxt: { fontSize: 12, fontWeight: '900', color: T.gold },

    // Progress bar
    progressRow: {
        flexDirection: 'row', gap: 8, zIndex: 2,
    },
    progressItem: { flex: 1 },
    progressBar: {
        height: 5, borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.18)',
        marginBottom: 5,
    },
    progressDone: { backgroundColor: T.gold },
    progressActive: { backgroundColor: T.saffron },
    progressLbl: { fontSize: 9, fontWeight: '700', color: 'rgba(255,255,255,0.45)', textAlign: 'center' },
    progressLblActive: { color: T.gold },

    // ── Scroll ──────────────────────────────────────────────────────────────────
    scrollContent: { padding: 14 },

    // ── Section ─────────────────────────────────────────────────────────────────
    section: {
        backgroundColor: T.white,
        borderRadius: 20,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#16053A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    sectionHeader: {
        flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14,
    },
    sectionDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: T.saffron },
    sectionTitle: { fontSize: 13, fontWeight: '800', color: T.ink },

    // ── Category grid ────────────────────────────────────────────────────────────
    catGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginHorizontal: -4,
    },
    catChip: {
        width: '31%',
        backgroundColor: T.fieldBg,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: T.fieldBord,
        paddingVertical: 10,
        paddingHorizontal: 4,
        alignItems: 'center',
        marginBottom: 10,
        gap: 4,
        position: 'relative',
    },
    catEmoji: { fontSize: 22 },
    catLabel: { fontSize: 10, fontWeight: '700', color: T.inkMid, textAlign: 'center', lineHeight: 14 },
    catTick: {
        position: 'absolute',
        top: 4,
        right: 4,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    // ── Step 2 ───────────────────────────────────────────────────────────────────
    selectedCatPill: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: T.fieldBg,
        borderRadius: 14,
        borderWidth: 1.5,
        paddingHorizontal: 14,
        paddingVertical: 10,
        marginBottom: 12,
    },
    selectedCatTxt: { flex: 1, fontSize: 14, fontWeight: '800' },
    changeCatBtn: {
        backgroundColor: 'rgba(22,5,58,0.08)',
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 5,
    },
    changeCatTxt: { fontSize: 11, fontWeight: '800', color: T.ink },

    row: { flexDirection: 'row', gap: 10 },

    condRow: { flexDirection: 'row', gap: 10 },
    condBtn: {
        flex: 1,
        borderWidth: 1.5,
        borderColor: T.fieldBord,
        borderRadius: 14,
        paddingVertical: 11,
        alignItems: 'center',
        backgroundColor: T.fieldBg,
    },
    condBtnNew: { backgroundColor: '#F0FDF4', borderColor: T.green },
    condBtnUsed: { backgroundColor: '#FFF7ED', borderColor: '#EA580C' },
    condBtnTxt: { fontSize: 13, fontWeight: '700', color: T.inkMid },
    condBtnTxtSel: { color: T.ink, fontWeight: '800' },

    toggleRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },

    // ── Step 3 ───────────────────────────────────────────────────────────────────
    photoHint: {
        fontSize: 12,
        fontWeight: '600',
        color: T.inkMuted,
        marginBottom: 14,
    },
    photoGrid: {
        flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 12,
    },
    photoBox: {
        width: (width - 28 - 32 - 10) / 2,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: T.fieldBord,
        overflow: 'hidden',
        backgroundColor: T.fieldBg,
        position: 'relative',
    },
    photoBoxSel: { borderColor: T.saffron, borderWidth: 2.5 },
    photoThumb: {
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
    },
    photoTick: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: T.saffron,
        justifyContent: 'center',
        alignItems: 'center',
    },
    photoNumTxt: {
        fontSize: 11,
        fontWeight: '700',
        color: T.inkMid,
        textAlign: 'center',
        paddingVertical: 8,
    },
    photoCount: {
        fontSize: 12,
        fontWeight: '700',
        color: T.inkMuted,
        textAlign: 'center',
    },

    // Summary
    summaryCard: {
        backgroundColor: T.white,
        borderRadius: 20,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#16053A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#F2F0FB',
    },
    summaryLbl: { fontSize: 12, fontWeight: '600', color: T.inkMuted },
    summaryVal: { fontSize: 12, fontWeight: '800', color: T.ink, maxWidth: width * 0.5, textAlign: 'right' },

    // ── CTA Bar ──────────────────────────────────────────────────────────────────
    ctaBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: Platform.OS === 'ios' ? 34 : 18,
        backgroundColor: T.white,
        borderTopWidth: 1,
        borderTopColor: '#ECEAF7',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.06,
        shadowRadius: 10,
        elevation: 12,
    },
    backCta: {
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 16,
        borderWidth: 1.5,
        borderColor: T.fieldBord,
        backgroundColor: T.fieldBg,
    },
    backCtaTxt: { fontSize: 13, fontWeight: '800', color: T.inkMid },
    nextCta: { flex: 1, borderRadius: 16, overflow: 'hidden' },
    nextCtaGrad: {
        paddingVertical: 14,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    nextCtaTxt: { fontSize: 14, fontWeight: '900', color: '#1C0500' },
});

export default AddAgriMarketplace;
