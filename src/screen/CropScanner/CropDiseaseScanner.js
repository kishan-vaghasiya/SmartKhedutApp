import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
  Alert,
  Animated,
  Dimensions,
  StatusBar,
  SafeAreaView,
  Platform,
  PermissionsAndroid,
  Easing,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import { scale, verticalScale, moderateScale } from '../../utils/Scalling';

const ANTHROPIC_API_KEY = 'YOUR_ANTHROPIC_API_KEY';

const { width: SW, height: SH } = Dimensions.get('window');
const CAM_H = SH * 0.52;
const BOX_W = SW * 0.70;
const BOX_TOP = (CAM_H - BOX_W) / 2;
const SIDE = (SW - BOX_W) / 2;

const GREEN = '#4ADE80';
const CORNER_LEN = 28;
const CORNER_THICK = 3;

// ─────────────────────────────────────────────────────────────────────────────
// DEMO DATA
// ─────────────────────────────────────────────────────────────────────────────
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
    '7–10 દિવસના અંતરે 2–3 વખત છાંટકાવ કરો',
  ],
  prevention: [
    'રોગ-પ્રતિરોધક જાત વાવો',
    'પાકની ફેરબદલી કરો',
    'ખેતરમાં ભેજ ઓછો રાખો',
    'ચેપી છોડ દૂર કરો',
  ],
};




async function requestCameraPermission() {
  if (Platform.OS !== 'android') return true;
  try {
    const result = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'કેમેરા પરવાનગી',
        message: 'પાક સ્કેન કરવા માટે કેમેરાની જરૂર છે',
        buttonPositive: 'ઠીક છે',
        buttonNegative: 'રદ',
      },
    );
    return result === PermissionsAndroid.RESULTS.GRANTED;
  } catch {
    return false;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// CLAUDE VISION API
// ─────────────────────────────────────────────────────────────────────────────
async function callClaudeVision(base64) {
  const resp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: base64 } },
          {
            type: 'text',
            text: `કૃષિ AI નિષ્ણાત: ફોટો જોઈ ONLY JSON આપો, extra text નહીં:
{
  "disease": "રોગ (ગુજ + Eng)",
  "crop": "પાક",
  "confidence": 85,
  "severity": "ઓછી|મધ્યમ|ઊંચી",
  "severityLevel": 2,
  "cause": "1-2 વાક્ય",
  "treatment": ["ઉ1","ઉ2","ઉ3"],
  "prevention": ["ન1","ન2","ન3"]
}`,
          },
        ],
      }],
    }),
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const data = await resp.json();
  const raw = data.content?.[0]?.text ?? '';
  return JSON.parse(raw.replace(/```json|```/g, '').trim());
}

// ─────────────────────────────────────────────────────────────────────────────
// SCAN BOX — laser line ONLY inside the box, dark overlay outside
// ─────────────────────────────────────────────────────────────────────────────
function ScanBox() {
  const laserY = useRef(new Animated.Value(0)).current;
  const cornerOp = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Laser sweeps top→bottom→top inside box
    Animated.loop(
      Animated.sequence([
        Animated.timing(laserY, {
          toValue: BOX_W - 4,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(laserY, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Corner brackets pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(cornerOp, { toValue: 0.4, duration: 950, useNativeDriver: true }),
        Animated.timing(cornerOp, { toValue: 1, duration: 950, useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  return (
    // Fills the entire camera area
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>

      {/* ── 4 dark strips around scan box ── */}
      {/* Top */}
      <View style={[styles.scn_strip, { top: 0, left: 0, right: 0, height: BOX_TOP }]} />
      {/* Bottom */}
      <View style={[styles.scn_strip, { bottom: 0, left: 0, right: 0, height: BOX_TOP }]} />
      {/* Left */}
      <View style={[styles.scn_strip, { top: BOX_TOP, left: 0, width: SIDE, height: BOX_W }]} />
      {/* Right */}
      <View style={[styles.scn_strip, { top: BOX_TOP, right: 0, width: SIDE, height: BOX_W }]} />

      {/* ── Scan box (overflow:hidden clips the laser) ── */}
      <View
        style={{
          position: 'absolute',
          top: BOX_TOP,
          left: SIDE,
          width: BOX_W,
          height: BOX_W,
          overflow: 'hidden',   // ← KEY: laser stays inside
        }}>

        {/* Corner brackets */}
        <Animated.View style={[styles.scn_cTL, { opacity: cornerOp }]} />
        <Animated.View style={[styles.scn_cTR, { opacity: cornerOp }]} />
        <Animated.View style={[styles.scn_cBL, { opacity: cornerOp }]} />
        <Animated.View style={[styles.scn_cBR, { opacity: cornerOp }]} />

        {/* Laser group */}
        <Animated.View style={[styles.scn_laserGroup, { transform: [{ translateY: laserY }] }]}>
          <View style={styles.scn_glowTop} />
          <View style={styles.scn_laserLine} />
          <View style={styles.scn_glowBottom} />
        </Animated.View>
      </View>

      {/* ── Hint label below box ── */}
      <View style={[styles.scn_hintRow, { top: BOX_TOP + BOX_W + 16 }]}>
        <View style={styles.scn_hintDot} />
        <Text style={styles.scn_hintTxt}>પાક / પાનને frame ની અંદર રાખો</Text>
      </View>
    </View>
  );
}



// ─────────────────────────────────────────────────────────────────────────────
// HOME PHASE
// ─────────────────────────────────────────────────────────────────────────────
function HomePhase({ onScan, onGallery }) {
  const fade = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 400, useNativeDriver: true }).start();
  }, []);

  return (
    <Animated.View style={{ flex: 1, opacity: fade }}>

      {/* Dark camera preview area */}
      <View style={{ height: CAM_H, overflow: 'hidden' }}>
        <LinearGradient
          colors={['#071A0D', '#0C2614', '#071A0D']}
          style={StyleSheet.absoluteFill}
        />
        <ScanBox />
      </View>

      {/* Bottom sheet — slides up over camera area */}
      <View style={styles.hp_sheet}>
        <View style={styles.hp_handle} />

        <Text style={styles.hp_title}>પાક સ્કેનર</Text>
        <Text style={styles.hp_sub}>ફોટો લો — AI 2 સેકન્ડમાં{'\n'}રોગ ઓળખી ઉપચાર બતાવશે</Text>

        {/* Tips */}
        <View style={styles.hp_tips}>
          {[['☀️', 'સારો પ્રકાશ'], ['🔍', 'નજીકથી'], ['🍃', 'પાન/ફળ']].map(([ic, lb]) => (
            <View key={lb} style={styles.hp_tip}>
              <Text style={styles.hp_tipIcon}>{ic}</Text>
              <Text style={styles.hp_tipLbl}>{lb}</Text>
            </View>
          ))}
        </View>

        {/* Camera button */}
        <TouchableOpacity onPress={onScan} activeOpacity={0.87}>
          <LinearGradient
            colors={['#16A34A', '#15803D']}
            start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            style={styles.hp_camBtn}>
            <View style={styles.hp_camIconBox}>
              <Text style={styles.hp_camEmoji}>📸</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.hp_camTitle}>કેમેરાથી સ્કેન કરો</Text>
              <Text style={styles.hp_camSub}>ખેતરમાં ઊભા ઊભા જ ઓળખો</Text>
            </View>
            <Text style={styles.hp_camArrow}>→</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Gallery button */}
        <TouchableOpacity onPress={onGallery} style={styles.hp_galBtn} activeOpacity={0.8}>
          <Text style={styles.hp_galEmoji}>🖼️</Text>
          <Text style={styles.hp_galLbl}>ગેલેરીમાંથી ફોટો</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}



// ─────────────────────────────────────────────────────────────────────────────
// ANALYZING PHASE
// ─────────────────────────────────────────────────────────────────────────────
function AnalyzingPhase({ imageUri, progress }) {
  const IMG_H = SH * 0.38;
  const fade = useRef(new Animated.Value(0)).current;
  const laserY = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, { toValue: 1, duration: 300, useNativeDriver: true }).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(laserY, { toValue: IMG_H - 4, duration: 1900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(laserY, { toValue: 0, duration: 1900, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    ).start();
  }, []);

  const pct = Math.round(Math.min(progress, 100));
  const steps = [
    { lbl: 'ફોટો પ્રોસેસ', done: progress > 22 },
    { lbl: 'AI સ્કેન', done: progress > 55 },
    { lbl: 'નિદાન', done: progress > 88 },
  ];

  return (
    <Animated.View style={[{ flex: 1, paddingHorizontal: 18, paddingTop: 10 }, { opacity: fade }]}>

      <View style={[styles.ana_imgBox, { height: IMG_H }]}>
        {imageUri
          ? <Image source={{ uri: imageUri }} style={StyleSheet.absoluteFill} resizeMode="cover" />
          : <View style={[StyleSheet.absoluteFill, { backgroundColor: '#0C2614' }]} />
        }
        <View style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(0,0,0,0.25)' }]} />

        <Animated.View style={[styles.ana_laserGroup, { transform: [{ translateY: laserY }] }]}>
          <View style={styles.ana_glowTop} />
          <View style={styles.ana_laserLine} />
          <View style={styles.ana_glowBottom} />
        </Animated.View>

        <View style={[styles.ana_c, styles.ana_cTL]} /><View style={[styles.ana_c, styles.ana_cTR]} />
        <View style={[styles.ana_c, styles.ana_cBL]} /><View style={[styles.ana_c, styles.ana_cBR]} />
      </View>

      <View style={styles.ana_card}>
        <View style={styles.ana_topRow}>
          <View style={styles.ana_iconBox}>
            <Text style={styles.ana_iconEmoji}>🔬</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.ana_cardTitle}>AI વિશ્લેષણ ચાલી રહ્યું છે...</Text>
            <Text style={styles.ana_cardSub}>સ્વાસ્થ્ય સ્થિતિ ચકાસાઈ રહી છે</Text>
          </View>
          <Text style={styles.ana_pct}>{pct}%</Text>
        </View>

        <View style={styles.ana_track}>
          <View style={[styles.ana_fill, { width: `${pct}%` }]} />
        </View>

        <View style={styles.ana_steps}>
          {steps.map((s, i) => (
            <View key={s.lbl} style={styles.ana_step}>
              <View style={[styles.ana_dot, s.done && styles.ana_dotOn]}>
                <Text style={[styles.ana_dotTxt, s.done && styles.ana_dotTxtOn]}>{s.done ? '✓' : i + 1}</Text>
              </View>
              <Text style={[styles.ana_stepLbl, s.done && styles.ana_stepLblOn]}>{s.lbl}</Text>
            </View>
          ))}
        </View>
      </View>
    </Animated.View>
  );
}

export default function CropDiseaseScanner() {
  const navigation = useNavigation();
  const [phase, setPhase] = useState('home');
  const [result, setResult] = useState(null);
  const [imageUri, setImageUri] = useState(null);
  const [progress, setProgress] = useState(0);

  const handleImage = useCallback(async (uri, base64) => {
    setImageUri(uri);
    setPhase('analyzing');
    setProgress(0);

    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 13 + 3;
      setProgress(Math.min(p, 90));
      if (p >= 90) clearInterval(iv);
    }, 220);

    try {
      let diagnosis;
      if (base64 && ANTHROPIC_API_KEY !== 'YOUR_ANTHROPIC_API_KEY') {
        diagnosis = await callClaudeVision(base64);
      } else {
        await new Promise(r => setTimeout(r, 3200));
        diagnosis = DEMO;
      }
      clearInterval(iv);
      setProgress(100);
      setTimeout(() => {
        setPhase('home');
        setProgress(0);
        setImageUri(null);
        setResult(null);
        navigation.navigate('CropDiseaseResult', { result: diagnosis, imageUri: uri });
      }, 480);
    } catch (err) {
      clearInterval(iv);
      console.error('Claude error:', err);
      Alert.alert('ભૂલ', 'AI વિશ્લેષણ ન થઈ શક્યું. ફરી પ્રયાસ કરો.');
      setPhase('home');
    }
  }, []);

  const openCamera = useCallback(async () => {
    const ok = await requestCameraPermission();
    if (!ok) {
      Alert.alert(
        'કેમેરા પરવાનગી જોઈએ',
        'Settings → Apps → [App] → Permissions → Camera ચાલુ કરો',
        [{ text: 'ઠીક છે' }],
      );
      return;
    }

    // Step 2: Launch camera directly
    launchCamera(
      {
        mediaType: 'photo',
        quality: 0.85,
        includeBase64: true,
        saveToPhotos: false,
        cameraType: 'back',
      },
      response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Camera Error', `${response.errorCode}: ${response.errorMessage}`);
          return;
        }
        const asset = response.assets?.[0];
        if (asset?.uri) handleImage(asset.uri, asset.base64);
      },
    );
  }, [handleImage]);

  // ── Gallery ───────────────────────────────────────────────────────────────
  const openGallery = useCallback(() => {
    launchImageLibrary(
      { mediaType: 'photo', quality: 0.85, includeBase64: true },
      response => {
        if (response.didCancel) return;
        if (response.errorCode) {
          Alert.alert('Gallery Error', response.errorMessage);
          return;
        }
        const asset = response.assets?.[0];
        if (asset?.uri) handleImage(asset.uri, asset.base64);
      },
    );
  }, [handleImage]);

  // ── Reset ─────────────────────────────────────────────────────────────────
  const reset = useCallback(() => {
    setPhase('home');
    setResult(null);
    setImageUri(null);
    setProgress(0);
  }, []);

  const isHome = phase === 'home';

  return (
    <SafeAreaView style={[styles.ms_safe, isHome && styles.ms_safeDark]}>

      <View style={[styles.ms_root, isHome && styles.ms_rootDark]}>

        <View style={[styles.ms_bar, isHome && styles.ms_barDark]}>
          {!isHome ? (
            <TouchableOpacity onPress={reset} style={styles.ms_backBtn} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Text style={styles.ms_backArrow}>←</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.ms_leafBadge}>
              <Text style={styles.ms_leafEmoji}>🌿</Text>
            </View>
          )}

          <View style={styles.ms_barCenter}>
            <Text style={[styles.ms_barTitle, isHome && { color: '#FFF' }]}>
              {isHome ? 'પાક સ્કેનર' : 'AI સ્કેનિંગ...'}
            </Text>
            {isHome && <Text style={styles.ms_barSub}>AI-Powered · Gujarati</Text>}
          </View>

          <View style={[styles.ms_aiBadge, isHome && styles.ms_aiBadgeDark]}>
            <Text style={[styles.ms_aiTxt, isHome && { color: '#4ADE80' }]}>AI</Text>
          </View>
        </View>

        <View style={{ flex: 1 }}>
          {isHome && <HomePhase onScan={openCamera} onGallery={openGallery} />}
          {phase === 'analyzing' && <AnalyzingPhase imageUri={imageUri} progress={progress} />}
        </View>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

  // ─── SCN ───────────────────────────────────────────────────────────────────

  scn_strip: {
    position: 'absolute',
    backgroundColor: 'rgba(0,0,0,0.60)'
  },

  scn_cTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: moderateScale(28),
    height: moderateScale(28),
    borderTopWidth: moderateScale(3),
    borderLeftWidth: moderateScale(3),
    borderColor: '#4ADE80',
    borderTopLeftRadius: moderateScale(5)
  },

  scn_cTR: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: moderateScale(28),
    height: moderateScale(28),
    borderTopWidth: moderateScale(3),
    borderRightWidth: moderateScale(3),
    borderColor: '#4ADE80',
    borderTopRightRadius: moderateScale(5)
  },

  scn_cBL: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: moderateScale(28),
    height: moderateScale(28),
    borderBottomWidth: moderateScale(3),
    borderLeftWidth: moderateScale(3),
    borderColor: '#4ADE80',
    borderBottomLeftRadius: moderateScale(5)
  },

  scn_cBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: moderateScale(28),
    height: moderateScale(28),
    borderBottomWidth: moderateScale(3),
    borderRightWidth: moderateScale(3),
    borderColor: '#4ADE80',
    borderBottomRightRadius: moderateScale(5)
  },

  scn_laserGroup: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0
  },

  scn_glowTop: {
    height: verticalScale(14),
    backgroundColor: 'rgba(74,222,128,0.18)'
  },

  scn_laserLine: {
    height: verticalScale(2),
    backgroundColor: '#4ADE80',
    shadowColor: '#4ADE80',
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 1,
    shadowRadius: moderateScale(7),
    elevation: 4
  },

  scn_glowBottom: {
    height: verticalScale(14),
    backgroundColor: 'rgba(74,222,128,0.09)'
  },

  scn_hintRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(7)
  },

  scn_hintDot: {
    width: moderateScale(7),
    height: moderateScale(7),
    borderRadius: moderateScale(4),
    backgroundColor: '#4ADE80'
  },

  scn_hintTxt: {
    color: '#D1FAE5',
    fontSize: moderateScale(13),
    fontWeight: '600'
  },

  // ─── HP ────────────────────────────────────────────────────────────────────

  hp_sheet: {
    flex: 1,
    backgroundColor: '#FFF',
    borderTopLeftRadius: moderateScale(26),
    borderTopRightRadius: moderateScale(26),
    marginTop: verticalScale(-22),
    paddingHorizontal: scale(22),
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(24),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: verticalScale(-3)
    },
    shadowOpacity: 0.07,
    shadowRadius: moderateScale(12),
    elevation: 14
  },

  hp_handle: {
    width: scale(38),
    height: verticalScale(4),
    borderRadius: moderateScale(2),
    backgroundColor: '#E5E7EB',
    alignSelf: 'center',
    marginBottom: verticalScale(14)
  },

  hp_title: {
    fontSize: moderateScale(22),
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center'
  },

  hp_sub: {
    fontSize: moderateScale(14),
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: verticalScale(22),
    marginTop: verticalScale(5),
    marginBottom: verticalScale(16)
  },

  hp_tips: {
    flexDirection: 'row',
    gap: scale(8),
    marginBottom: verticalScale(16)
  },

  hp_tip: {
    flex: 1,
    backgroundColor: '#F0FDF4',
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(10),
    alignItems: 'center',
    gap: verticalScale(3),
    borderWidth: 1,
    borderColor: '#BBF7D0'
  },

  hp_tipIcon: {
    fontSize: moderateScale(16)
  },

  hp_tipLbl: {
    fontSize: moderateScale(11),
    fontWeight: '600',
    color: '#166534'
  },

  hp_camBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: moderateScale(18),
    paddingVertical: verticalScale(14),
    paddingHorizontal: scale(16),
    marginBottom: verticalScale(10),
    shadowColor: '#16A34A',
    shadowOffset: {
      width: 0,
      height: verticalScale(5)
    },
    shadowOpacity: 0.32,
    shadowRadius: moderateScale(12),
    elevation: 6
  },

  hp_camIconBox: {
    width: moderateScale(46),
    height: moderateScale(46),
    borderRadius: moderateScale(13),
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scale(14)
  },

  hp_camEmoji: {
    fontSize: moderateScale(24)
  },

  hp_camTitle: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: '#FFF'
  },

  hp_camSub: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.75)',
    marginTop: verticalScale(2)
  },

  hp_camArrow: {
    fontSize: moderateScale(20),
    color: 'rgba(255,255,255,0.55)',
    marginLeft: scale(6)
  },

  hp_galBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(8),
    backgroundColor: '#F9FAFB',
    borderRadius: moderateScale(16),
    paddingVertical: verticalScale(13),
    borderWidth: 1.5,
    borderColor: '#E5E7EB'
  },

  hp_galEmoji: {
    fontSize: moderateScale(18)
  },

  hp_galLbl: {
    fontSize: moderateScale(15),
    fontWeight: '700',
    color: '#374151'
  },

  // ─── ANA ───────────────────────────────────────────────────────────────────

  ana_imgBox: {
    borderRadius: moderateScale(22),
    overflow: 'hidden',
    marginBottom: verticalScale(16),
    backgroundColor: '#0C2614'
  },

  ana_laserGroup: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0
  },

  ana_glowTop: {
    height: verticalScale(14),
    backgroundColor: 'rgba(74,222,128,0.16)'
  },

  ana_laserLine: {
    height: verticalScale(2),
    backgroundColor: '#4ADE80',
    shadowColor: '#4ADE80',
    shadowOffset: {
      width: 0,
      height: 0
    },
    shadowOpacity: 1,
    shadowRadius: moderateScale(7),
    elevation: 4
  },

  ana_glowBottom: {
    height: verticalScale(14),
    backgroundColor: 'rgba(74,222,128,0.09)'
  },

  ana_c: {
    position: 'absolute',
    width: moderateScale(24),
    height: moderateScale(24),
    borderColor: '#4ADE80'
  },

  ana_cTL: {
    top: verticalScale(12),
    left: scale(12),
    borderTopWidth: moderateScale(2),
    borderLeftWidth: moderateScale(2),
    borderTopLeftRadius: moderateScale(4)
  },

  ana_cTR: {
    top: verticalScale(12),
    right: scale(12),
    borderTopWidth: moderateScale(2),
    borderRightWidth: moderateScale(2),
    borderTopRightRadius: moderateScale(4)
  },

  ana_cBL: {
    bottom: verticalScale(12),
    left: scale(12),
    borderBottomWidth: moderateScale(2),
    borderLeftWidth: moderateScale(2),
    borderBottomLeftRadius: moderateScale(4)
  },

  ana_cBR: {
    bottom: verticalScale(12),
    right: scale(12),
    borderBottomWidth: moderateScale(2),
    borderRightWidth: moderateScale(2),
    borderBottomRightRadius: moderateScale(4)
  },

  ana_card: {
    backgroundColor: '#FFF',
    borderRadius: moderateScale(22),
    padding: moderateScale(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: verticalScale(4)
    },
    shadowOpacity: 0.07,
    shadowRadius: moderateScale(14),
    elevation: 5
  },

  ana_topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
    marginBottom: verticalScale(16)
  },

  ana_iconBox: {
    width: moderateScale(46),
    height: moderateScale(46),
    borderRadius: moderateScale(14),
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center'
  },

  ana_iconEmoji: {
    fontSize: moderateScale(24)
  },

  ana_cardTitle: {
    fontSize: moderateScale(15),
    fontWeight: '800',
    color: '#111827'
  },

  ana_cardSub: {
    fontSize: moderateScale(12),
    color: '#6B7280',
    marginTop: verticalScale(2)
  },

  ana_pct: {
    fontSize: moderateScale(22),
    fontWeight: '900',
    color: '#16A34A'
  },

  ana_track: {
    height: verticalScale(8),
    backgroundColor: '#F3F4F6',
    borderRadius: moderateScale(4),
    overflow: 'hidden',
    marginBottom: verticalScale(16)
  },

  ana_fill: {
    height: '100%',
    backgroundColor: '#16A34A',
    borderRadius: moderateScale(4)
  },

  ana_steps: {
    flexDirection: 'row',
    justifyContent: 'space-around'
  },

  ana_step: {
    alignItems: 'center',
    gap: verticalScale(6)
  },

  ana_dot: {
    width: moderateScale(30),
    height: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center'
  },

  ana_dotOn: {
    backgroundColor: '#16A34A'
  },

  ana_dotTxt: {
    fontSize: moderateScale(12),
    fontWeight: '800',
    color: '#9CA3AF'
  },

  ana_dotTxtOn: {
    color: '#FFF'
  },

  ana_stepLbl: {
    fontSize: moderateScale(11),
    fontWeight: '600',
    color: '#9CA3AF'
  },

  ana_stepLblOn: {
    color: '#16A34A'
  },

  // ─── MS ────────────────────────────────────────────────────────────────────

  ms_safe: {
    flex: 1,
    backgroundColor: '#FFF'
  },

  ms_safeDark: {
    backgroundColor: '#071A0D'
  },

  ms_root: {
    flex: 1,
    backgroundColor: '#F9FAFB'
  },

  ms_rootDark: {
    backgroundColor: '#071A0D'
  },

  ms_bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(11),
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: verticalScale(1)
    },
    shadowOpacity: 0.04,
    shadowRadius: moderateScale(4),
    elevation: 2
  },

  ms_barDark: {
    backgroundColor: '#071A0D',
    borderBottomColor: 'rgba(255,255,255,0.07)'
  },

  ms_backBtn: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(12),
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center'
  },

  ms_backArrow: {
    fontSize: moderateScale(20),
    color: '#111827'
  },

  ms_leafBadge: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(255,255,255,0.10)',
    alignItems: 'center',
    justifyContent: 'center'
  },

  ms_leafEmoji: {
    fontSize: moderateScale(20)
  },

  ms_barCenter: {
    alignItems: 'center'
  },

  ms_barTitle: {
    fontSize: moderateScale(17),
    fontWeight: '800',
    color: '#111827'
  },

  ms_barSub: {
    fontSize: moderateScale(11),
    color: '#9CA3AF',
    marginTop: verticalScale(1)
  },

  ms_aiBadge: {
    backgroundColor: '#ECFDF5',
    borderRadius: moderateScale(10),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(6),
    borderWidth: 1,
    borderColor: '#BBF7D0'
  },

  ms_aiBadgeDark: {
    backgroundColor: 'rgba(74,222,128,0.12)',
    borderColor: 'rgba(74,222,128,0.25)'
  },

  ms_aiTxt: {
    color: '#16A34A',
    fontWeight: '800',
    fontSize: moderateScale(12),
    letterSpacing: 1.5
  },

});

