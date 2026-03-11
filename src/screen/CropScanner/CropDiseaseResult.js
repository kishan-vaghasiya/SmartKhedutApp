import React, { useRef, useEffect } from 'react';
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
  Easing
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

const { height: SH } = Dimensions.get('window');

const SEV_CONFIG = {
  1: { bg: '#ECFDF5', text: '#065F46', bar: '#10B981', emoji: '🟢' },
  2: { bg: '#FFFBEB', text: '#92400E', bar: '#F59E0B', emoji: '🟡' },
  3: { bg: '#FEF2F2', text: '#991B1B', bar: '#EF4444', emoji: '🔴' },
};

function InfoCard({ title, children }) {
  return (
    <View style={rp.card}>
      <Text style={rp.cardTitle}>{title}</Text>
      {children}
    </View>
  );
}

function BulletRow({ index, text, tick }) {
  return (
    <View style={rp.row}>
      <View style={[rp.bullet, tick ? rp.tickBg : rp.numBg]}>
        <Text style={[rp.bulletTxt, tick ? rp.tickColor : rp.numColor]}>
          {tick ? '✓' : index + 1}
        </Text>
      </View>
      <Text style={rp.rowTxt}>{text}</Text>
    </View>
  );
}

export default function CropDiseaseResult({ route, navigation }) {
  const { result, imageUri } = route.params;

  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(22)).current;
  const sev = SEV_CONFIG[result.severityLevel] || SEV_CONFIG[2];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 360, useNativeDriver: true }),
      Animated.timing(slide, { toValue: 0, duration: 360, easing: Easing.out(Easing.quad), useNativeDriver: true }),
    ]).start();
  }, []);

  const onReset = () => {
    navigation.goBack();
  };

  const onExpert = () => {
    navigation.navigate('AddPostCommunity');
  };

  return (
    <SafeAreaView style={ms.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <View style={ms.root}>
        {/* Header */}
        <View style={ms.bar}>
          <TouchableOpacity onPress={onReset} style={ms.backBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={ms.backArrow}>←</Text>
          </TouchableOpacity>
          <View style={ms.barCenter}>
            <Text style={ms.barTitle}>નિદાન પરિણામ</Text>
          </View>
          <View style={ms.aiBadge}>
            <Text style={ms.aiTxt}>AI</Text>
          </View>
        </View>

        {/* Content */}
        <Animated.ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={rp.scroll}
          style={{ opacity: fade, transform: [{ translateY: slide }], flex: 1 }}>

          {/* Hero image */}
          <View style={rp.hero}>
            {imageUri && <Image source={{ uri: imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />}
            <LinearGradient colors={['transparent', 'rgba(0,0,0,0.72)']} style={[StyleSheet.absoluteFill, { borderRadius: 22 }]} />
            <View style={rp.heroInner}>
              <View style={[rp.sevPill, { backgroundColor: sev.bg }]}>
                <Text style={rp.sevEmoji}>{sev.emoji}</Text>
                <Text style={[rp.sevTxt, { color: sev.text }]}>{result.severity} તીવ્રતા</Text>
              </View>
              <Text style={rp.heroDisease}>{result.disease}</Text>
              <Text style={rp.heroCrop}>🌾 {result.crop}</Text>
            </View>
          </View>

          {/* Confidence */}
          <View style={rp.confCard}>
            <View style={rp.confRow}>
              <Text style={rp.confLabel}>AI વિશ્વસનીયતા</Text>
              <Text style={[rp.confPct, { color: sev.bar }]}>{result.confidence}%</Text>
            </View>
            <View style={rp.confTrack}>
              <View style={[rp.confFill, { width: `${result.confidence}%`, backgroundColor: sev.bar }]} />
            </View>
          </View>

          <InfoCard title="🔍 કારણ">
            <Text style={rp.causeTxt}>{result.cause}</Text>
          </InfoCard>

          <InfoCard title="💊 ઉપચાર">
            {result.treatment.map((t, i) => <BulletRow key={i} index={i} text={t} tick={false} />)}
          </InfoCard>

          <InfoCard title="🛡️ નિવારણ">
            {result.prevention.map((p, i) => <BulletRow key={i} index={i} text={p} tick={true} />)}
          </InfoCard>

          {/* Actions */}
          <View style={rp.actRow}>
            <TouchableOpacity onPress={onReset} activeOpacity={0.87} style={{ flex: 1 }}>
              <LinearGradient
                colors={['#16A34A', '#15803D']}
                start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
                style={rp.btnPrimary}>
                <Text style={rp.btnPrimaryTxt}>📷 ફરી સ્કેન કરો</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity onPress={onExpert} style={rp.btnSecondary} activeOpacity={0.8}>
              <Text style={rp.btnSecondaryTxt}>👨‍🌾 નિષ્ણાત</Text>
            </TouchableOpacity>
          </View>

          <View style={{ height: 48 }} />
        </Animated.ScrollView>
      </View>
    </SafeAreaView>
  );
}

const ms = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFF' },
  root: { flex: 1, backgroundColor: '#F9FAFB' },
  bar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 18, paddingVertical: 11,
    backgroundColor: '#FFF',
    borderBottomWidth: 1, borderBottomColor: '#F3F4F6',
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2,
  },
  backBtn: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center' },
  backArrow: { fontSize: 20, color: '#111827' },
  barCenter: { alignItems: 'center' },
  barTitle: { fontSize: 17, fontWeight: '800', color: '#111827' },
  aiBadge: { backgroundColor: '#F0FDF4', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6 },
  aiTxt: { color: '#16A34A', fontSize: 11, fontWeight: '800' },
});

const rp = StyleSheet.create({
  scroll: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 20 },

  hero: { height: SH * 0.29, borderRadius: 22, overflow: 'hidden', marginBottom: 12, backgroundColor: '#E5E7EB', justifyContent: 'flex-end' },
  heroInner: { padding: 14, gap: 4 },
  sevPill: { flexDirection: 'row', alignItems: 'center', gap: 5, alignSelf: 'flex-start', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4, marginBottom: 3 },
  sevEmoji: { fontSize: 13 },
  sevTxt: { fontSize: 12, fontWeight: '700' },
  heroDisease: { fontSize: 18, fontWeight: '800', color: '#FFF', lineHeight: 24 },
  heroCrop: { fontSize: 13, color: 'rgba(255,255,255,0.78)', fontWeight: '500' },

  confCard: { backgroundColor: '#FFF', borderRadius: 18, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 3 },
  confRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  confLabel: { fontSize: 14, fontWeight: '700', color: '#111827' },
  confPct: { fontSize: 18, fontWeight: '900' },
  confTrack: { height: 10, backgroundColor: '#F3F4F6', borderRadius: 5, overflow: 'hidden' },
  confFill: { height: '100%', borderRadius: 5 },

  card: { backgroundColor: '#FFF', borderRadius: 20, padding: 18, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 3 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 12 },
  causeTxt: { fontSize: 14, color: '#374151', lineHeight: 22 },

  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  bullet: { width: 24, height: 24, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 10, marginTop: 1, flexShrink: 0 },
  numBg: { backgroundColor: '#FEF3C7' },
  tickBg: { backgroundColor: '#D1FAE5' },
  bulletTxt: { fontSize: 11, fontWeight: '800' },
  numColor: { color: '#92400E' },
  tickColor: { color: '#065F46' },
  rowTxt: { flex: 1, fontSize: 14, color: '#374151', lineHeight: 22 },

  actRow: { flexDirection: 'row', gap: 10, marginTop: 4 },
  btnPrimary: { borderRadius: 16, paddingVertical: 15, alignItems: 'center', shadowColor: '#16A34A', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.28, shadowRadius: 10, elevation: 5 },
  btnPrimaryTxt: { fontSize: 15, fontWeight: '800', color: '#FFF' },
  btnSecondary: { flex: 0.52, backgroundColor: '#FFF', borderRadius: 16, paddingVertical: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#E5E7EB', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  btnSecondaryTxt: { fontSize: 14, fontWeight: '700', color: '#374151' },
});
