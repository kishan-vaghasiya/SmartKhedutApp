import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
  Dimensions,
  Platform,
  Easing,
  StatusBar,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  Camera,
  useCameraDevices,
  useCameraPermission,
} from 'react-native-vision-camera';
import { launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';

const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY_HERE';

const { width: SW, height: SH } = Dimensions.get('window');

const FRAME_SIZE   = Math.min(SW * 0.75, 290);
const FRAME_GAP    = 20;
const CAPTURE_ROW_H = 108;
const CAMERA_ZONE_H = FRAME_GAP + FRAME_SIZE + FRAME_GAP + CAPTURE_ROW_H;
const SIDE_W        = (SW - FRAME_SIZE) / 2;

const STATUS_H = Platform.OS === 'android'
  ? (StatusBar.currentHeight ?? 24)
  : 44;

const C = {
  green:      '#00E676',
  green2:     '#00C853',
  green3:     '#009E42',
  bg:         '#070C08',
  bg2:        '#0B1410',
  bg3:        '#101A12',
  bg4:        '#141D16',
  card:       '#111A13',
  border:     'rgba(0,230,118,0.12)',
  border2:    'rgba(0,230,118,0.22)',
  txt:        '#F0FDF4',
  txt2:       '#7EA88C',
  txt3:       '#4A7A58',
  txt4:       '#2E4E36',
  mask:       'rgba(4,8,5,0.88)',
  maskCapture:'rgba(4,10,5,0.72)',
  blue:       '#3B82F6',
};

const DEMO = {
  disease: 'અર્લી બ્લાઈટ (Early Blight)',
  crop: 'ટામેટા / બટેટા',
  confidence: 92,
  severity: 'મધ્યમ',
  severityLevel: 2,
  cause: 'Alternaria solani ફૂગ દ્વારા થાય છે. ભીની અને ગરમ આબોહવામાં ઝડપથી ફેલાય છે.',
  treatment: [
    'Mancozeb 75% WP @ 2.5 ગ્રામ/લીટર પાણી છાંટો',
    'Copper Oxychloride @ 3 ગ્રામ/લીટર વાપરો',
    '7–10 દિવસ અંતરે 2–3 વખત છાંટકાવ',
  ],
  prevention: [
    'રોગ-પ્રતિરોધક જાત વાવો',
    'પાકની ફેરબદલી કરો',
    'ખેતરમાં ભેજ ઓછો રાખો',
  ],
};

async function callGeminiVision(base64) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
  const resp = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [
          { inline_data: { mime_type: 'image/jpeg', data: base64 } },
          {
            text: `You are an expert agricultural AI. Analyze this crop/plant image carefully.
Reply with ONLY a valid JSON object, no extra text, no markdown:
{
  "disease": "disease name in Gujarati + English",
  "crop": "crop name in Gujarati",
  "confidence": 87,
  "severity": "ઓછી or મધ્યમ or ઊંચી",
  "severityLevel": 1,
  "cause": "1-2 sentences in Gujarati",
  "treatment": ["treatment 1", "treatment 2", "treatment 3"],
  "prevention": ["prevention 1", "prevention 2", "prevention 3"]
}
severityLevel: 1=low, 2=medium, 3=high.`,
          },
        ],
      }],
      generationConfig: { temperature: 0.1, maxOutputTokens: 1024 },
    }),
  });
  if (!resp.ok) throw new Error(`Gemini HTTP ${resp.status}`);
  const data = await resp.json();
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
  if (!raw) throw new Error('Empty response');
  return JSON.parse(raw.replace(/```json|```/g, '').trim());
}

function GridDots() {
  const spacing = 32;
  const cols = Math.floor(FRAME_SIZE / spacing);
  const rows = Math.floor(FRAME_SIZE / spacing);
  const dots: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push(
        <View key={`${r}-${c}`} style={{
          position: 'absolute',
          top:  r * spacing + spacing / 2,
          left: c * spacing + spacing / 2,
          width: 2.5, height: 2.5, borderRadius: 1.25,
          backgroundColor: 'rgba(0,230,118,0.28)',
        }} />,
      );
    }
  }
  return (
    <View pointerEvents="none" style={{ position: 'absolute', width: FRAME_SIZE, height: FRAME_SIZE }}>
      {dots}
    </View>
  );
}

function ScanOverlay() {
  const laserY   = useRef(new Animated.Value(0)).current;
  const cornerOp = useRef(new Animated.Value(1)).current;
  const scale    = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(laserY, { toValue: FRAME_SIZE - 4, duration: 2400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(laserY, { toValue: 0,              duration: 2400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])).start();

    Animated.loop(Animated.sequence([
      Animated.timing(cornerOp, { toValue: 0.35, duration: 1100, useNativeDriver: true }),
      Animated.timing(cornerOp, { toValue: 1,    duration: 1100, useNativeDriver: true }),
    ])).start();

    Animated.loop(Animated.sequence([
      Animated.timing(scale, { toValue: 1.016, duration: 1600, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1,     duration: 1600, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
    ])).start();
  }, []);

  return (
    <Animated.View pointerEvents="none" style={[ov.wrap, { transform: [{ scale }] }]}>
      <View style={ov.innerBorder} />

      <Animated.View style={[ov.corner, ov.cTL, { opacity: cornerOp }]} />
      <Animated.View style={[ov.corner, ov.cTR, { opacity: cornerOp }]} />
      <Animated.View style={[ov.corner, ov.cBL, { opacity: cornerOp }]} />
      <Animated.View style={[ov.corner, ov.cBR, { opacity: cornerOp }]} />

      <View style={[ov.tick, { top: 0,   left: '50%', marginLeft: -12, width: 24, height: 2 }]} />
      <View style={[ov.tick, { bottom: 0,left: '50%', marginLeft: -12, width: 24, height: 2 }]} />
      <View style={[ov.tick, { left: 0,  top: '50%',  marginTop: -12,  width: 2, height: 24 }]} />
      <View style={[ov.tick, { right: 0, top: '50%',  marginTop: -12,  width: 2, height: 24 }]} />

      <Animated.View style={[ov.laserWrap, { transform: [{ translateY: laserY }] }]}>
        <View style={ov.laserGlowTop} />
        <View style={ov.laserLine} />
        <View style={ov.laserGlowBot} />
      </Animated.View>
    </Animated.View>
  );
}

const ov = StyleSheet.create({
  wrap:         { position: 'absolute', width: FRAME_SIZE, height: FRAME_SIZE, overflow: 'hidden' },
  innerBorder:  { ...StyleSheet.absoluteFillObject, borderWidth: 1, borderColor: 'rgba(0,230,118,0.10)', borderRadius: 5 },
  corner:       { position: 'absolute', width: 40, height: 40 },
  cTL:          { top: -1, left: -1,     borderTopWidth: 3.5,    borderLeftWidth: 3.5,  borderColor: C.green, borderTopLeftRadius: 11 },
  cTR:          { top: -1, right: -1,    borderTopWidth: 3.5,    borderRightWidth: 3.5, borderColor: C.green, borderTopRightRadius: 11 },
  cBL:          { bottom: -1, left: -1,  borderBottomWidth: 3.5, borderLeftWidth: 3.5,  borderColor: C.green, borderBottomLeftRadius: 11 },
  cBR:          { bottom: -1, right: -1, borderBottomWidth: 3.5, borderRightWidth: 3.5, borderColor: C.green, borderBottomRightRadius: 11 },
  tick:         { position: 'absolute', backgroundColor: 'rgba(0,230,118,0.45)', borderRadius: 1 },
  laserWrap:    { position: 'absolute', left: 0, right: 0, top: 0 },
  laserGlowTop: { height: 28, backgroundColor: 'rgba(0,230,118,0.10)' },
  laserLine:    { height: 2.5, backgroundColor: C.green, shadowColor: C.green, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 18, elevation: 10 },
  laserGlowBot: { height: 28, backgroundColor: 'rgba(0,230,118,0.06)' },
});

function CaptureButton({ onPress, hasPermission, onRequestPermission }) {
  const ring1  = useRef(new Animated.Value(1)).current;
  const ring2  = useRef(new Animated.Value(0)).current;
  const rOp    = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(Animated.sequence([
      Animated.timing(ring1, { toValue: 1.13, duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      Animated.timing(ring1, { toValue: 1,    duration: 900, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
    ])).start();

    const runRipple = () => {
      ring2.setValue(0);
      rOp.setValue(0.5);
      Animated.parallel([
        Animated.timing(ring2, { toValue: 1, duration: 1600, easing: Easing.out(Easing.ease), useNativeDriver: true }),
        Animated.timing(rOp,   { toValue: 0, duration: 1600, useNativeDriver: true }),
      ]).start(() => setTimeout(() => runRipple(), 400));
    };
    const t = setTimeout(runRipple, 300);
    return () => clearTimeout(t);
  }, []);

  const rippleScale = ring2.interpolate({ inputRange: [0, 1], outputRange: [1, 2.6] });

  return (
    <View style={cb.wrapper}>
      <Animated.View pointerEvents="none" style={[cb.ripple, { opacity: rOp, transform: [{ scale: rippleScale }] }]} />
      <Animated.View pointerEvents="none" style={[cb.outerRing, { transform: [{ scale: ring1 }] }]} />

      <TouchableOpacity
        onPress={hasPermission ? onPress : onRequestPermission}
        activeOpacity={0.78}
        style={cb.touch}>
        <LinearGradient
          colors={hasPermission ? [C.green, C.green2, C.green3] : ['#546E7A', '#455A64', '#37474F']}
          style={cb.gradient}>
          <View style={cb.innerRing} />
          <Text style={cb.icon}>{hasPermission ? '📷' : '🔒'}</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={cb.labelPill}>
        <Text style={cb.labelTxt}>{hasPermission ? 'ફોટો પાડો' : 'Permission'}</Text>
      </View>
    </View>
  );
}

const cb = StyleSheet.create({
  wrapper:   { alignItems: 'center', justifyContent: 'center' },
  ripple:    { position: 'absolute', width: 74, height: 74, borderRadius: 37, backgroundColor: 'rgba(0,230,118,0.18)' },
  outerRing: { position: 'absolute', width: 88, height: 88, borderRadius: 44, borderWidth: 1.5, borderColor: 'rgba(0,230,118,0.52)' },
  touch:     { width: 74, height: 74, borderRadius: 37, shadowColor: C.green, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.85, shadowRadius: 22, elevation: 18 },
  gradient:  { width: 74, height: 74, borderRadius: 37, alignItems: 'center', justifyContent: 'center' },
  innerRing: { position: 'absolute', width: 64, height: 64, borderRadius: 32, borderWidth: 2.5, borderColor: 'rgba(255,255,255,0.28)' },
  icon:      { fontSize: 26, position: 'relative' },
  labelPill: { marginTop: 10, backgroundColor: 'rgba(0,0,0,0.60)', paddingHorizontal: 14, paddingVertical: 5, borderRadius: 20, borderWidth: 1, borderColor: C.border2 },
  labelTxt:  { color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
});

function AnalyzingPhase({ progress }) {
  const fade         = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const laserY       = useRef(new Animated.Value(0)).current;
  const IMG_H        = SH * 0.22;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 380, useNativeDriver: true }).start();
    Animated.loop(Animated.sequence([
      Animated.timing(laserY, { toValue: IMG_H - 4, duration: 1900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      Animated.timing(laserY, { toValue: 0,          duration: 1900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
    ])).start();
  }, []);

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: progress, duration: 380,
      easing: Easing.out(Easing.cubic), useNativeDriver: false,
    }).start();
  }, [progress]);

  const pct      = Math.round(Math.min(progress, 100));
  const animWidth = progressAnim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'], extrapolate: 'clamp' });

  const msg =
    pct < 25 ? { title: 'ફોટો અપલોડ...',   sub: 'Gemini AI ને મોકલી રહ્યા', emoji: '📤' } :
    pct < 55 ? { title: 'AI સ્કેનિંગ...',   sub: 'Google Gemini વિશ્લેષણ',   emoji: '🔬' } :
    pct < 85 ? { title: 'રોગ ઓળખ...',       sub: 'ડેટાબેઝ સરખામણી',           emoji: '🧬' } :
               { title: 'પૂર્ણ!',            sub: 'અહેવાલ તૈયાર',              emoji: '✅' };

  const steps = [
    { label: 'ફોટો',   done: progress > 22 },
    { label: 'Gemini', done: progress > 55 },
    { label: 'નિદાન',  done: progress > 88 },
  ];

  return (
    <Animated.View style={{ flex: 1, opacity: fade, paddingHorizontal: 18, paddingTop: 18 }}>
      {/* AI image box */}
      <View style={[an.imgBox, { height: IMG_H }]}>
        <LinearGradient colors={['#0D1F12', '#081510', '#050E08']} style={StyleSheet.absoluteFill} />
        <Animated.View style={[an.laserGroup, { transform: [{ translateY: laserY }] }]}>
          <View style={an.glowTop} />
          <View style={an.laserLine} />
          <View style={an.glowBot} />
        </Animated.View>
        {[['TL','top','left'],['TR','top','right'],['BL','bottom','left'],['BR','bottom','right']].map(([pos, v, h]) => (
          <View key={pos} style={[an.corner, { [v]: 14, [h]: 14 },
            v === 'top'    && h === 'left'  ? { borderTopWidth: 2.5, borderLeftWidth: 2.5,  borderTopLeftRadius: 6 } :
            v === 'top'    && h === 'right' ? { borderTopWidth: 2.5, borderRightWidth: 2.5, borderTopRightRadius: 6 } :
            v === 'bottom' && h === 'left'  ? { borderBottomWidth: 2.5, borderLeftWidth: 2.5,  borderBottomLeftRadius: 6 } :
                             { borderBottomWidth: 2.5, borderRightWidth: 2.5, borderBottomRightRadius: 6 }
          ]} />
        ))}
        <Text style={{ fontSize: 50, opacity: 0.08 }}>🌿</Text>
        <Text style={an.scanLbl}>AI વિશ્લેષણ ચાલુ...</Text>
      </View>

      <View style={an.card}>
        <View style={an.topRow}>
          <View style={an.iconBox}>
            <Text style={{ fontSize: 22 }}>{msg.emoji}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={an.cardTitle}>{msg.title}</Text>
            <Text style={an.cardSub}>{msg.sub}</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
            <Text style={an.pct}>{pct}</Text>
            <Text style={an.pctSign}>%</Text>
          </View>
        </View>

        <View style={an.track}>
          <Animated.View style={[an.fill, { width: animWidth }]}>
            <LinearGradient colors={[C.green, C.green2, '#00A844']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={StyleSheet.absoluteFill} />
          </Animated.View>
        </View>

        <View style={an.stepsRow}>
          {steps.map((step, i) => (
            <React.Fragment key={step.label}>
              <View style={an.step}>
                <View style={[an.dot, step.done && an.dotDone]}>
                  <Text style={step.done ? an.dotTxtDone : an.dotTxt}>{step.done ? '✓' : i + 1}</Text>
                </View>
                <Text style={[an.stepLbl, step.done && an.stepLblDone]}>{step.label}</Text>
              </View>
              {i < 2 && <View style={[an.stepLine, step.done && an.stepLineDone]} />}
            </React.Fragment>
          ))}
        </View>

        <View style={an.poweredRow}>
          <Text style={an.poweredTxt}>⚡ Powered by Google Gemini 1.5 Flash</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const an = StyleSheet.create({
  imgBox:     { borderRadius: 18, overflow: 'hidden', marginBottom: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.border },
  laserGroup: { position: 'absolute', left: 0, right: 0, top: 0 },
  glowTop:    { height: 20, backgroundColor: 'rgba(0,230,118,0.10)' },
  laserLine:  { height: 2.5, backgroundColor: C.green, shadowColor: C.green, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 1, shadowRadius: 14, elevation: 6 },
  glowBot:    { height: 20, backgroundColor: 'rgba(0,230,118,0.06)' },
  corner:     { position: 'absolute', width: 22, height: 22, borderColor: C.green },
  scanLbl:    { fontSize: 11, color: 'rgba(0,230,118,0.4)', fontWeight: '700', marginTop: 8, letterSpacing: 1 },

  card:       { backgroundColor: C.bg4, borderWidth: 1, borderColor: '#1C2D1E', borderRadius: 20, padding: 18 },
  topRow:     { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  iconBox:    { width: 46, height: 46, borderRadius: 13, backgroundColor: 'rgba(0,230,118,0.12)', borderWidth: 1, borderColor: 'rgba(0,230,118,0.16)', alignItems: 'center', justifyContent: 'center' },
  cardTitle:  { fontSize: 15, fontWeight: '800', color: C.txt, letterSpacing: -0.2 },
  cardSub:    { fontSize: 12, color: C.txt3, marginTop: 2, fontWeight: '500' },
  pct:        { fontSize: 28, fontWeight: '900', color: C.green, lineHeight: 32 },
  pctSign:    { fontSize: 13, fontWeight: '800', color: C.green, marginBottom: 3, marginLeft: 1 },

  track:      { height: 9, backgroundColor: '#1A2A1C', borderRadius: 5, overflow: 'hidden', marginBottom: 18 },
  fill:       { height: '100%', borderRadius: 5, overflow: 'hidden' },

  stepsRow:   { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginBottom: 14, paddingHorizontal: 8 },
  step:       { alignItems: 'center', gap: 5 },
  stepLine:   { flex: 1, height: 2, backgroundColor: '#1A2A1C', marginHorizontal: 6, marginBottom: 18, borderRadius: 1 },
  stepLineDone:{ backgroundColor: C.green2 },
  dot:        { width: 30, height: 30, borderRadius: 15, backgroundColor: '#1A2A1C', alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: '#243826' },
  dotDone:    { backgroundColor: C.green2, borderColor: C.green, shadowColor: C.green, shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 4 },
  dotTxt:     { fontSize: 12, fontWeight: '800', color: C.txt3 },
  dotTxtDone: { fontSize: 13, fontWeight: '900', color: '#fff' },
  stepLbl:    { fontSize: 11, fontWeight: '700', color: C.txt3 },
  stepLblDone:{ color: C.green },

  poweredRow: { alignItems: 'center', paddingTop: 12, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.04)' },
  poweredTxt: { fontSize: 11, color: C.blue, fontWeight: '600', letterSpacing: 0.3 },
});

export default function CropDiseaseScanner() {
  const navigation = useNavigation<any>();
  const { hasPermission, requestPermission } = useCameraPermission();
  const devices = useCameraDevices();
  const device = (devices as any)?.back ?? (devices as any)?.find?.((d: any) => d.position === 'back');
  const cameraRef = useRef<any>(null);

  const [phase, setPhase]       = useState('home');
  const [progress, setProgress] = useState<number>(0);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const mountedRef  = useRef(true);
  const isHome = phase === 'home';

  useEffect(() => {
    mountedRef.current = true;
    if (!hasPermission) requestPermission();
    return () => {
      mountedRef.current = false;
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [hasPermission]);

  const capturePhoto = useCallback(async () => {
    if (!cameraRef.current) return;
    try {
      const photo  = await cameraRef.current.takePhoto({ qualityPrioritization: 'balanced', flash: 'off' });
      const RNFS   = require('react-native-fs');
      const base64 = await RNFS.readFile(photo.path, 'base64');
      handleImage(`file://${photo.path}`, base64);
    } catch {
      Alert.alert('ભૂલ', 'ફોટો ન લઈ શકાયો. ફરી પ્રયાસ.');
    }
  }, []);

  const handleImage = useCallback(async (uri: string, base64?: string) => {
    if (!mountedRef.current) return;
    setPhase('analyzing');
    setProgress(0);

    let p = 0;
    progressRef.current = setInterval(() => {
      if (!mountedRef.current) {
        if (progressRef.current !== null) clearInterval(progressRef.current);
        progressRef.current = null;
        return;
      }
      const step = Math.random() * 6 * (1 - p / 100) + 1.5;
      p = Math.min(p + step, 82);
      setProgress(p);
      if (p >= 82) {
        if (progressRef.current !== null) clearInterval(progressRef.current);
        progressRef.current = null;
      }
    }, 250);

    try {
      let diagnosis: any;
      if (base64 && GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY_HERE') {
        diagnosis = await callGeminiVision(base64);
      } else {
        await new Promise<void>((resolve) => setTimeout(resolve, 3000));
        diagnosis = DEMO;
      }
      if (progressRef.current) {
        const timerId = progressRef.current;
        if (timerId !== null) clearInterval(timerId);
        progressRef.current = null;
      }
      if (!mountedRef.current) return;
      setProgress(100);
      setTimeout(() => {
        if (!mountedRef.current) return;
        setPhase('home');
        setProgress(0);
        navigation.navigate('CropDiseaseResult', { result: diagnosis, imageUri: uri, scanTime: String(Date.now()) });
      }, 500);
    } catch (err: unknown) {
      if (progressRef.current) {
        const timerId = progressRef.current;
        if (timerId !== null) clearInterval(timerId);
        progressRef.current = null;
      }
      if (!mountedRef.current) return;
      const message = err instanceof Error ? err.message : String(err);
      let msg = 'AI વિશ્લેષણ ન થઈ શક્યું.';
      if (message.includes('403'))     msg = 'API Key ખોટી છે.';
      if (message.includes('429'))     msg = 'ઘણા requests. 1 મિનિટ રાહ.';
      if (message.includes('Network')) msg = 'Internet ચેક કરો.';
      Alert.alert('ભૂલ', msg);
      setPhase('home');
      setProgress(0);
    }
  }, [navigation]);

  const openGallery = useCallback(() => {
    launchImageLibrary({ mediaType: 'photo', quality: 0.85 as any, includeBase64: true }, (res: any) => {
      if (res.didCancel) return;
      if (res.errorCode) { Alert.alert('Error', res.errorMessage); return; }
      const a = res.assets?.[0];
      if (a?.uri) handleImage(a.uri, a.base64);
    });
  }, [handleImage]);

  const reset = useCallback(() => {
    if (progressRef.current) { clearInterval(progressRef.current); progressRef.current = null; }
    setPhase('home');
    setProgress(0);
  }, []);

  return (
    <View style={s.root}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <View style={[s.header, { paddingTop: STATUS_H }]}>
        <LinearGradient colors={['#0C1A0E', '#08100A', '#070C08']} style={StyleSheet.absoluteFill} />
        <View style={s.headerBorder} />
        <View style={s.headerRow}>
          <TouchableOpacity
            onPress={isHome ? () => navigation.goBack() : reset}
            style={s.backBtn}
            hitSlop={{ top: 14, bottom: 14, left: 14, right: 14 }}
            activeOpacity={0.75}>
            <Text style={s.backArrow}>←</Text>
          </TouchableOpacity>

          <View style={s.headerCenter}>
            <View style={s.titleRow}>
              <View style={s.leafBadge}>
                <Text style={{ fontSize: 12 }}>🌿</Text>
              </View>
              <Text style={s.headerTitle}>
                {isHome ? 'ફાર્મ AI સ્કેનર' : 'AI સ્કેનિંગ...'}
              </Text>
            </View>
            <Text style={s.headerSub}>
              {isHome ? 'Gemini Vision · રોગ ઓળખ' : 'કૃપા કરી રાહ જુઓ...'}
            </Text>
          </View>

          <View style={s.freeBadge}>
            <View style={s.badgeDot} />
            <Text style={s.badgeTxt}>FREE</Text>
          </View>
        </View>
      </View>

      {isHome ? (
        <View style={s.body}>

          <View style={s.cameraZone}>

            {hasPermission && device ? (
              <Camera
                ref={cameraRef}
                style={StyleSheet.absoluteFill}
                device={device}
                isActive={isHome}
                photo={true}
              />
            ) : (
              <View style={[StyleSheet.absoluteFill, { backgroundColor: '#040804' }]} />
            )}

            <View style={[s.mask, { top: 0, left: 0, right: 0, height: FRAME_GAP }]} />
            <View style={[s.mask, { top: FRAME_GAP, bottom: CAPTURE_ROW_H, left: 0, width: SIDE_W }]} />
            <View style={[s.mask, { top: FRAME_GAP, bottom: CAPTURE_ROW_H, right: 0, width: SIDE_W }]} />
            <View style={[s.maskCapture, { bottom: 0, left: 0, right: 0, height: CAPTURE_ROW_H }]} />

            <View
              style={[s.frameArea, { top: FRAME_GAP, left: SIDE_W, width: FRAME_SIZE, height: FRAME_SIZE }]}
              pointerEvents="none">
              <GridDots />
              <ScanOverlay />
            </View>

            <View style={s.statusPill}>
              <View style={[s.statusDot, !hasPermission && { backgroundColor: '#FF5252' }]} />
              <Text style={s.statusTxt}>
                {hasPermission ? 'સ્કેન રેડી' : 'Camera Permission જોઈએ'}
              </Text>
            </View>

            {/* Hint pill */}
            <View style={[s.hintPill, { bottom: CAPTURE_ROW_H + 10 }]}>
              <Text style={{ fontSize: 11 }}>🌿</Text>
              <Text style={s.hintTxt}>પાન / ફળ frame ની અંદર રાખો</Text>
            </View>

            {/* Capture row */}
            <View style={s.captureRow}>
              <TouchableOpacity onPress={openGallery} style={s.galleryBtn} activeOpacity={0.75}>
                <View style={s.galleryIcon}>
                  <Text style={{ fontSize: 20 }}>🖼️</Text>
                </View>
                <Text style={s.galleryTxt}>ગેલેરી</Text>
              </TouchableOpacity>

              <CaptureButton
                onPress={capturePhoto}
                hasPermission={hasPermission}
                onRequestPermission={requestPermission}
              />

              <View style={{ width: 56 }} />
            </View>
          </View>

          <View style={s.sheet}>
            <View style={s.handle} />
            <Text style={s.sheetTitle}>સારા result માટે ધ્યાન રાખો</Text>
            <View style={s.tipsRow}>
              {[
                { icon: '☀️', label: 'સારો પ્રકાશ', sub: 'Natural light best' },
                { icon: '🔍', label: 'નજીકથી',       sub: '20–30 cm dur' },
                { icon: '🍃', label: 'Symptom',      sub: 'Infected part focus' },
              ].map(t => (
                <View key={t.label} style={s.tip}>
                  <View style={s.tipIcon}>
                    <Text style={{ fontSize: 18 }}>{t.icon}</Text>
                  </View>
                  <Text style={s.tipLabel}>{t.label}</Text>
                  <Text style={s.tipSub}>{t.sub}</Text>
                </View>
              ))}
            </View>
            <View style={s.poweredRow}>
              <Text style={s.poweredTxt}>⚡ Google Gemini 1.5 Flash · AI Crop Disease Detection</Text>
            </View>
          </View>
        </View>
      ) : (
        <View style={s.body}>
          <AnalyzingPhase progress={progress} />
        </View>
      )}
    </View>
  );
}

// ─── Styles ────────────────────────────────────────────────
const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.bg },

  // Header
  header: {
    zIndex: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5, shadowRadius: 12, elevation: 12,
  },
  headerBorder: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: 1, backgroundColor: C.border,
  },
  headerRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },

  backBtn: {
    width: 40, height: 40, borderRadius: 12,
    backgroundColor: C.card,
    borderWidth: 1, borderColor: '#1D2F1F',
    alignItems: 'center', justifyContent: 'center',
  },
  backArrow: { fontSize: 20, color: '#D4F5DC', lineHeight: 24 },

  headerCenter: { flex: 1, alignItems: 'center', paddingHorizontal: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginBottom: 3 },
  leafBadge: {
    width: 22, height: 22, borderRadius: 7,
    backgroundColor: 'rgba(0,230,118,0.10)',
    borderWidth: 1, borderColor: 'rgba(0,230,118,0.16)',
    alignItems: 'center', justifyContent: 'center',
  },
  headerTitle: { fontSize: 16, fontWeight: '800', color: C.txt, letterSpacing: -0.3 },
  headerSub:   { fontSize: 11, color: C.txt3, fontWeight: '600' },

  freeBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: 'rgba(0,230,118,0.09)',
    borderRadius: 11, paddingHorizontal: 10, paddingVertical: 7,
    borderWidth: 1, borderColor: C.border2, minWidth: 54, justifyContent: 'center',
  },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: C.green },
  badgeTxt: { color: C.green, fontWeight: '900', fontSize: 10, letterSpacing: 1.2 },

  // Body
  body: { flex: 1 },

  // Camera zone
  cameraZone: { height: CAMERA_ZONE_H, backgroundColor: '#040804', overflow: 'hidden' },

  // Masks
  mask:        { position: 'absolute', backgroundColor: C.mask },
  maskCapture: { position: 'absolute', backgroundColor: C.maskCapture },

  // Frame area
  frameArea: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },

  // Status pill
  statusPill: {
    position: 'absolute', top: 10, alignSelf: 'center',
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(0,0,0,0.65)',
    paddingHorizontal: 14, paddingVertical: 6,
    borderRadius: 20, borderWidth: 1, borderColor: 'rgba(0,230,118,0.28)',
  },
  statusDot: { width: 7, height: 7, borderRadius: 3.5, backgroundColor: C.green },
  statusTxt: { color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 0.4 },

  // Hint pill
  hintPill: {
    position: 'absolute', alignSelf: 'center',
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 14, paddingVertical: 5,
    borderRadius: 20, borderWidth: 1, borderColor: 'rgba(0,230,118,0.16)',
  },
  hintTxt: { color: '#A7F3D0', fontSize: 11, fontWeight: '600', letterSpacing: 0.2 },

  // Capture row
  captureRow: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    height: CAPTURE_ROW_H,
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', paddingHorizontal: 36,
  },
  galleryBtn:  { width: 56, alignItems: 'center', gap: 5 },
  galleryIcon: {
    width: 48, height: 48, borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.11)',
  },
  galleryTxt: { fontSize: 10, fontWeight: '700', color: C.txt2, letterSpacing: 0.2 },

  // Bottom sheet
  sheet: {
    flex: 1,
    backgroundColor: C.bg2,
    borderTopLeftRadius: 24, borderTopRightRadius: 24,
    marginTop: -20,
    paddingHorizontal: 18, paddingTop: 10, paddingBottom: 24,
    borderTopWidth: 1, borderColor: 'rgba(0,230,118,0.07)',
  },
  handle:     { width: 34, height: 4, borderRadius: 2, backgroundColor: '#1C2E1E', alignSelf: 'center', marginBottom: 14 },
  sheetTitle: { fontSize: 12, fontWeight: '700', color: C.txt3, marginBottom: 10, letterSpacing: 0.4 },

  tipsRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  tip:     { flex: 1, backgroundColor: C.bg3, borderRadius: 14, paddingVertical: 12, alignItems: 'center', gap: 4, borderWidth: 1, borderColor: '#172018' },
  tipIcon: { width: 36, height: 36, borderRadius: 11, backgroundColor: 'rgba(0,230,118,0.07)', alignItems: 'center', justifyContent: 'center' },
  tipLabel:{ fontSize: 12, fontWeight: '700', color: C.txt2 },
  tipSub:  { fontSize: 10, color: C.txt4, fontWeight: '500' },

  poweredRow: { alignItems: 'center', paddingTop: 14, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.04)' },
  poweredTxt: { fontSize: 10, color: C.blue, fontWeight: '600', letterSpacing: 0.3 },
});
