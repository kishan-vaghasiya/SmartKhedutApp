import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  Animated,
  Dimensions,
  SafeAreaView,
  StatusBar,
  Easing,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useFocusEffect } from '@react-navigation/native';

const { width: SW, height: SH } = Dimensions.get('window');

const SEV = {
  1: {
    bg: 'rgba(0,200,80,0.08)',
    border: 'rgba(0,200,80,0.25)',
    text: '#00E676',
    bar: '#00E676',
    gradS: '#16A34A',
    gradE: '#15803D',
    label: 'ઓછો ખતરો',
    icon: '🟢',
    glow: 'rgba(0,230,118,0.15)',
  },
  2: {
    bg: 'rgba(255,179,0,0.08)',
    border: 'rgba(255,179,0,0.25)',
    text: '#FFB300',
    bar: '#FFB300',
    gradS: '#D97706',
    gradE: '#B45309',
    label: 'મધ્યમ ખતરો',
    icon: '🟡',
    glow: 'rgba(255,179,0,0.15)',
  },
  3: {
    bg: 'rgba(255,82,82,0.08)',
    border: 'rgba(255,82,82,0.25)',
    text: '#FF5252',
    bar: '#FF5252',
    gradS: '#DC2626',
    gradE: '#B91C1C',
    label: 'ઊંચો ખતરો',
    icon: '🔴',
    glow: 'rgba(255,82,82,0.15)',
  },
};

// ─── Hero Image with scan overlay ───
function HeroSection({ imageUri, result, sev }) {
  const scanAnim = useRef(new Animated.Value(0)).current;
  const shimmer = useRef(new Animated.Value(0)).current;
  const HERO_H = SH * 0.32;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, { toValue: 1, duration: 3500, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(scanAnim, { toValue: 0, duration: 3500, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ])
    ).start();
    Animated.loop(
      Animated.timing(shimmer, { toValue: 1, duration: 2000, easing: Easing.linear, useNativeDriver: true })
    ).start();
  }, []);

  const scanY = scanAnim.interpolate({ inputRange: [0, 1], outputRange: [0, HERO_H - 3] });

  return (
    <View style={[h.wrap, { height: HERO_H }]}>
      {imageUri ? (
        <Image source={{ uri: imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
      ) : (
        <LinearGradient colors={['#0D1F12', '#081510', '#050E08']} style={StyleSheet.absoluteFill} />
      )}

      {/* Overlay */}
      <LinearGradient
        colors={['rgba(0,8,2,0.25)', 'rgba(0,8,2,0.55)', 'rgba(8,13,9,0.95)']}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Scan line */}
      <Animated.View style={[h.scanLine, { transform: [{ translateY: scanY }] }]}>
        <View style={[h.scanLineBar, { backgroundColor: sev.bar }]} />
        <View style={[h.scanGlow, { backgroundColor: sev.glow }]} />
      </Animated.View>

      {/* Corner marks */}
      <View style={[h.cTL, { borderColor: sev.bar }]} />
      <View style={[h.cTR, { borderColor: sev.bar }]} />
      <View style={[h.cBL, { borderColor: sev.bar }]} />
      <View style={[h.cBR, { borderColor: sev.bar }]} />

      {/* Top pill */}
      <View style={h.topBar}>
        <View style={h.statusPill}>
          <View style={[h.statusDot, { backgroundColor: sev.bar }]} />
          <Text style={h.statusTxt}>AI સ્કેન પૂર્ણ</Text>
        </View>
      </View>

      {/* Disease name card */}
      <View style={h.nameCard}>
        <LinearGradient
          colors={[sev.gradS, sev.gradE]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={h.nameCardInner}
        >
          <View style={h.nameCardTop}>
            <View style={h.nameLabelPill}>
              <Text style={h.nameLabelIcon}>🌿</Text>
              <Text style={h.nameLabel}>ઓળખાયેલ રોગ</Text>
            </View>
            <View style={h.confPill}>
              <Text style={h.confPillTxt}>{result.confidence}%</Text>
            </View>
          </View>
          <Text style={h.nameDisease} numberOfLines={2}>{result.disease}</Text>
          <View style={h.nameCropRow}>
            <Text style={h.nameCropIcon}>🌾</Text>
            <Text style={h.nameCrop}>{result.crop}</Text>
          </View>
        </LinearGradient>
      </View>
    </View>
  );
}

const h = StyleSheet.create({
  wrap: { width: '100%', overflow: 'hidden' },
  scanLine: { position: 'absolute', left: 0, right: 0, top: 0, zIndex: 2 },
  scanLineBar: {
    height: 2,
    shadowColor: '#00E676',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 4,
  },
  scanGlow: { height: 28 },
  cTL: { position: 'absolute', top: 46, left: 18, width: 24, height: 24, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 6 },
  cTR: { position: 'absolute', top: 46, right: 18, width: 24, height: 24, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 6 },
  cBL: { position: 'absolute', bottom: 76, left: 18, width: 24, height: 24, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 6 },
  cBR: { position: 'absolute', bottom: 76, right: 18, width: 24, height: 24, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 6 },
  topBar: { position: 'absolute', top: 14, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', zIndex: 3 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusTxt: { color: '#fff', fontSize: 12, fontWeight: '800', letterSpacing: 0.3 },
  nameCard: {
    position: 'absolute',
    bottom: 12,
    left: 14,
    right: 14,
    borderRadius: 20,
    overflow: 'hidden',
    zIndex: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 12,
  },
  nameCardInner: { padding: 16 },
  nameCardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  nameLabelPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  nameLabelIcon: { fontSize: 10 },
  nameLabel: { fontSize: 10, color: 'rgba(255,255,255,0.85)', fontWeight: '700', letterSpacing: 0.8 },
  confPill: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  confPillTxt: { fontSize: 12, color: '#fff', fontWeight: '900' },
  nameDisease: { fontSize: 20, fontWeight: '900', color: '#fff', lineHeight: 26, marginBottom: 6 },
  nameCropRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  nameCropIcon: { fontSize: 13 },
  nameCrop: { fontSize: 13, color: 'rgba(255,255,255,0.8)', fontWeight: '600' },
});

// ─── Confidence Bar ───
function ConfidenceBar({ confidence, sev, confAnim }) {
  const animWidth = confAnim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'], extrapolate: 'clamp' });
  const pct = Math.round(confidence);

  return (
    <View style={cb.wrap}>
      <View style={{ flex: 1 }}>
        <View style={cb.labelRow}>
          <Text style={cb.label}>AI વિશ્વસનીયતા</Text>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
            <Text style={[cb.pct, { color: sev.bar }]}>{pct}</Text>
            <Text style={[cb.pctSign, { color: sev.bar }]}>%</Text>
          </View>
        </View>
        <View style={cb.track}>
          <Animated.View style={[cb.fill, { width: animWidth }]}>
            <LinearGradient
              colors={[sev.bar, sev.gradS]}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
            <View style={cb.glint} />
          </Animated.View>
        </View>
        <Text style={cb.sub}>
          {pct >= 85 ? '✅ ઉચ્ચ ચોકસાઈ — AI ને ખૂબ ભરોસો' : pct >= 65 ? '⚠️ સામાન્ય ચોકસાઈ' : '🔄 ઓછી — ફરી સ્કેન કરો'}
        </Text>
      </View>
      <View style={[cb.sevBox, { backgroundColor: sev.bg, borderColor: sev.border }]}>
        <Text style={{ fontSize: 24, marginBottom: 5 }}>{sev.icon}</Text>
        <Text style={[cb.sevLbl, { color: sev.text }]}>{sev.label}</Text>
      </View>
    </View>
  );
}

const cb = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  label: { fontSize: 13, fontWeight: '700', color: '#8FAF97' },
  pct: { fontSize: 26, fontWeight: '900', lineHeight: 28 },
  pctSign: { fontSize: 13, fontWeight: '800', marginBottom: 2, marginLeft: 1 },
  track: { height: 12, backgroundColor: '#1A2A1C', borderRadius: 6, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 6, overflow: 'hidden' },
  glint: { position: 'absolute', top: 0, left: 0, bottom: 0, width: 50, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 6 },
  sub: { fontSize: 11, color: '#5A7D62', marginTop: 8, fontWeight: '600' },
  sevBox: {
    width: 82,
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  sevLbl: { fontSize: 10, fontWeight: '800', textAlign: 'center', letterSpacing: 0.3 },
});

// ─── Section Card ───
function SectionCard({ icon, title, accentColor = '#00E676', children }) {
  return (
    <View style={sc.card}>
      <View style={sc.header}>
        <View style={[sc.iconWrap, { backgroundColor: accentColor + '12', borderColor: accentColor + '25' }]}>
          <Text style={{ fontSize: 18 }}>{icon}</Text>
        </View>
        <View style={[sc.accent, { backgroundColor: accentColor }]} />
        <Text style={sc.title}>{title}</Text>
      </View>
      <View style={sc.body}>
        {children}
      </View>
    </View>
  );
}

const sc = StyleSheet.create({
  card: {
    backgroundColor: '#121A14',
    borderWidth: 1,
    borderColor: '#1C2D1E',
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14 },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  accent: { width: 3, height: 20, borderRadius: 2 },
  title: { fontSize: 16, fontWeight: '800', color: '#F0FDF4', letterSpacing: -0.2 },
  body: { paddingLeft: 2 },
});

function TreatRow({ index, text, sev }) {
  return (
    <View style={tr.row}>
      <LinearGradient colors={[sev.gradS, sev.gradE]} style={tr.numBadge}>
        <Text style={tr.num}>{index + 1}</Text>
      </LinearGradient>
      <Text style={tr.txt}>{text}</Text>
    </View>
  );
}

function PreventRow({ text, index }) {
  return (
    <View style={[tr.row, index % 2 === 0 && tr.altBg]}>
      <View style={tr.tickBadge}>
        <Text style={tr.tick}>✓</Text>
      </View>
      <Text style={tr.txt}>{text}</Text>
    </View>
  );
}

const tr = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
    gap: 12,
    paddingVertical: 4,
    paddingHorizontal: 4,
    borderRadius: 10,
  },
  altBg: { backgroundColor: 'rgba(0,230,118,0.02)' },
  numBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  num: { fontSize: 13, fontWeight: '900', color: '#fff' },
  tickBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(0,200,80,0.08)',
    borderWidth: 1.5,
    borderColor: 'rgba(0,200,80,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
  },
  tick: { fontSize: 14, fontWeight: '800', color: '#00E676' },
  txt: { flex: 1, fontSize: 14, color: '#A7C4AF', lineHeight: 22, fontWeight: '500' },
});

function QuickInfoRow({ result, sev }) {
  const items = [
    { icon: '🎯', label: 'ચોકસાઈ', value: `${result.confidence}%` },
    { icon: sev.icon, label: 'તીવ્રતા', value: result.severity },
    { icon: '🌾', label: 'પાક', value: result.crop?.split('/')[0]?.trim() || result.crop },
  ];

  return (
    <View style={qi.row}>
      {items.map((item, i) => (
        <View key={i} style={[qi.item, i < items.length - 1 && qi.itemBorder]}>
          <Text style={qi.icon}>{item.icon}</Text>
          <Text style={qi.value}>{item.value}</Text>
          <Text style={qi.label}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

const qi = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: '#121A14',
    borderWidth: 1,
    borderColor: '#1C2D1E',
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
  },
  item: { flex: 1, alignItems: 'center', gap: 3 },
  itemBorder: { borderRightWidth: 1, borderRightColor: '#1C2D1E' },
  icon: { fontSize: 18, marginBottom: 2 },
  value: { fontSize: 14, fontWeight: '800', color: '#F0FDF4' },
  label: { fontSize: 10, color: '#5A7D62', fontWeight: '600' },
});

export default function CropDiseaseResult({ route, navigation }) {
  const [result, setResult] = useState(route.params?.result || null);
  const [imageUri, setImageUri] = useState(route.params?.imageUri || null);

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(30)).current;
  const confAnim = useRef(new Animated.Value(0)).current;
  const headerScale = useRef(new Animated.Value(0.96)).current;

  useFocusEffect(
    useCallback(() => {
      const r = route.params?.result;
      const img = route.params?.imageUri;
      if (r) setResult(r);
      if (img) setImageUri(img);

      fade.setValue(0);
      slide.setValue(30);
      confAnim.setValue(0);
      headerScale.setValue(0.96);

      Animated.parallel([
        Animated.timing(fade, { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(slide, { toValue: 0, duration: 500, easing: Easing.out(Easing.back(1.2)), useNativeDriver: true }),
        Animated.timing(headerScale, { toValue: 1, duration: 400, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(confAnim, {
          toValue: r?.confidence ?? result?.confidence ?? 0,
          duration: 1200, delay: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: false,
        }),
      ]).start();
    }, [route.params])
  );

  if (!result) {
    return (
      <SafeAreaView style={ms.safe}>
        <View style={[ms.root, { alignItems: 'center', justifyContent: 'center' }]}>
          <View style={ms.fallbackCard}>
            <Text style={{ fontSize: 50, marginBottom: 16 }}>🌿</Text>
            <Text style={ms.fallbackTitle}>પરિણામ મળ્યું નથી</Text>
            <Text style={ms.fallbackSub}>કૃપા કરી ફરી સ્કેન કરો</Text>
            <TouchableOpacity onPress={() => navigation.goBack()} style={ms.fallbackBtn} activeOpacity={0.8}>
              <Text style={ms.fallbackTxt}>← પાછા જાઓ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  const sev = SEV[result.severityLevel] || SEV[2];

  return (
    <SafeAreaView style={ms.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#080D09" />

      <View style={ms.root}>
        {/* Header */}
        <Animated.View style={[ms.header, { transform: [{ scale: headerScale }] }]}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={ms.backBtn}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            activeOpacity={0.7}
          >
            <Text style={ms.backIcon}>←</Text>
          </TouchableOpacity>

          <View style={ms.headerCenter}>
            <Text style={ms.headerTitle}>નિદાન પરિણામ</Text>
            <Text style={ms.headerSub}>AI · Gemini Vision</Text>
          </View>

          <View style={ms.liveBadge}>
            <View style={ms.liveDot} />
            <Text style={ms.liveTxt}>LIVE</Text>
          </View>
        </Animated.View>

        {/* Scrollable content */}
        <Animated.ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
          style={{ opacity: fade, transform: [{ translateY: slide }] }}
        >
          {/* Hero */}
          <HeroSection imageUri={imageUri} result={result} sev={sev} />

          {/* Cards */}
          <View style={{ paddingHorizontal: 16, marginTop: -4 }}>

            {/* Quick Info */}
            <QuickInfoRow result={result} sev={sev} />

            {/* Confidence + Severity */}
            <View style={ms.confCard}>
              <ConfidenceBar confidence={result.confidence} sev={sev} confAnim={confAnim} />
            </View>

            {/* Cause */}
            <SectionCard icon="🔬" title="કારણ" accentColor="#818CF8">
              <View style={ms.causeWrap}>
                <Text style={ms.causeTxt}>{result.cause}</Text>
              </View>
            </SectionCard>

            {/* Treatment */}
            <SectionCard icon="💊" title="ઉપચાર" accentColor="#FBBF24">
              {result.treatment.map((t, i) => (
                <TreatRow key={i} index={i} text={t} sev={sev} />
              ))}
            </SectionCard>

            {/* Prevention */}
            <SectionCard icon="🛡️" title="નિવારણ" accentColor="#34D399">
              {result.prevention.map((p, i) => (
                <PreventRow key={i} text={p} index={i} />
              ))}
            </SectionCard>

            {/* Action buttons */}
            <View style={ms.actRow}>
              <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.87} style={{ flex: 1 }}>
                <LinearGradient
                  colors={[sev.gradS, sev.gradE]}
                  start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                  style={ms.actPrimary}
                >
                  <Text style={{ fontSize: 20 }}>📷</Text>
                  <Text style={ms.actPrimaryTxt}>ફરી સ્કેન</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => navigation.navigate('AddPostCommunity')}
                style={ms.actSecondary}
                activeOpacity={0.8}
              >
                <Text style={{ fontSize: 20 }}>👨‍🌾</Text>
                <Text style={ms.actSecondaryTxt}>નિષ્ણાત</Text>
              </TouchableOpacity>
            </View>

            {/* Disclaimer */}
            <View style={ms.disclaimer}>
              <Text style={ms.disclaimerTxt}>ℹ️ AI મોડેલ દ્વારા ઓળખ. ચોક્કસ નિદાન માટે કૃષિ નિષ્ણાતની સલાહ લો.</Text>
            </View>
          </View>
        </Animated.ScrollView>
      </View>
    </SafeAreaView>
  );
}

const ms = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#080D09' },
  root: { flex: 1, backgroundColor: '#080D09' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 14 : 10,
    paddingBottom: 14,
    backgroundColor: '#080D09',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#121A14',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#1C2D1E',
  },
  backIcon: { fontSize: 20, color: '#E8F5E9', lineHeight: 24 },
  headerCenter: { alignItems: 'center', flex: 1 },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#F0FDF4', letterSpacing: -0.3 },
  headerSub: { fontSize: 11, color: '#5A7D62', fontWeight: '500', marginTop: 2 },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(0,230,118,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(0,230,118,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
  },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#00E676' },
  liveTxt: { color: '#00E676', fontSize: 11, fontWeight: '900', letterSpacing: 1 },

  confCard: {
    backgroundColor: '#121A14',
    borderWidth: 1,
    borderColor: '#1C2D1E',
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  causeWrap: {
    backgroundColor: '#0D1610',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1A2A1C',
  },
  causeTxt: { fontSize: 14, color: '#A7C4AF', lineHeight: 23, fontWeight: '500' },

  actRow: { flexDirection: 'row', gap: 12, marginTop: 6 },
  actPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    paddingVertical: 18,
    gap: 10,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  actPrimaryTxt: { fontSize: 16, fontWeight: '800', color: '#fff', letterSpacing: -0.2 },
  actSecondary: {
    flex: 0.48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#121A14',
    borderRadius: 20,
    paddingVertical: 18,
    gap: 8,
    borderWidth: 1.5,
    borderColor: '#1C2D1E',
  },
  actSecondaryTxt: { fontSize: 14, fontWeight: '700', color: '#8FAF97' },

  disclaimer: {
    marginTop: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(0,230,118,0.03)',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,230,118,0.06)',
  },
  disclaimerTxt: { fontSize: 11, color: '#5A7D62', lineHeight: 17, textAlign: 'center', fontWeight: '500' },

  fallbackCard: {
    alignItems: 'center',
    backgroundColor: '#121A14',
    borderRadius: 24,
    padding: 36,
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: '#1C2D1E',
  },
  fallbackTitle: { fontSize: 18, color: '#8FAF97', fontWeight: '700', marginBottom: 6 },
  fallbackSub: { fontSize: 13, color: '#5A7D62', fontWeight: '500' },
  fallbackBtn: {
    marginTop: 24,
    backgroundColor: 'rgba(0,230,118,0.08)',
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(0,230,118,0.25)',
  },
  fallbackTxt: { color: '#00E676', fontWeight: '700', fontSize: 15 },
});
