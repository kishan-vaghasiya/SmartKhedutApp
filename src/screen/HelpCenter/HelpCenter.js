import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
  TextInput,
  Animated,
  Linking,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { scale, verticalScale, moderateScale } from '../../utils/Scalling';

const faqItems = [
  {
    question: 'How do I use the SmartKhedut app?',
    answer:
      'પ્રથમ Profile section માં જઈ તમારી ખેત માહિતી ભરો. ત્યારબાદ Mandi Rates, Hava-Man, અને Khet Sevao explore કરી શકો.',
  },
  {
    question: 'Mandi Rates ક્યાં જોવા મળે?',
    answer:
      "Home Screen પર 'Bhav Mahiti' section માં આજના તાજા mandi rates જોઈ શકો. Rates દરરોજ સવારે update થાય છે.",
  },
  {
    question: 'App ની ભાષા કઈ ભાષામાં બદલાય?',
    answer:
      'Settings > Language માં જઈ ગુજરાતી, Hindi, અથવા English select કરી શકો છો.',
  },
  {
    question: 'Notification ક્યારે આવે?',
    answer:
      'Mandi rate update, hava-man alert, સરકારી yojana ની જાણ, અને ખેતી ટિપ્સ માટે notification Settings માં ON કરો.',
  },
  {
    question: 'Password ભૂલ્યા હોય તો?', 
    answer:
      "Login screen પર 'Forgot Password' ક્લિક કરો. Registered mobile number પર OTP આવશે, ત્યારબાદ નવો password set કરો.",
  },
  {
    question: 'Support team ને contact કેવી રીતે કરવો?',
    answer:
      'Contact Us screen પર message મોકલો, phone call કરો, અથવા WhatsApp chatbot નો ઉપયોગ કરો. સોમ–શનિ ૯ AM–૬ PM ઉપલબ્ધ.',
  },
];

const quickItems = [
  { icon: '🌾', title: 'Mandi Rates', desc: 'તાજા ભાવ જોવા', bg: '#E8F5D6', nav: 'MandiRates' },
  { icon: '☀️', title: 'Hava-Man', desc: 'હવામાન અહેવાલ', bg: '#FFF4D6', nav: 'Weather' },
  { icon: '💊', title: 'Keet Niyantran', desc: 'જીવાત સલાહ', bg: '#DCEEFb', nav: 'Pest' },
  { icon: '📋', title: 'Profile Setup', desc: 'ખાતું ગોઠવો', bg: '#FCE8F1', nav: 'Profile' },
];

const FAQItem = ({ item }) => {
  const [open, setOpen] = useState(false);
  const [anim] = useState(new Animated.Value(0));

  const toggle = () => {
    Animated.timing(anim, {
      toValue: open ? 0 : 1,
      duration: 250,
      useNativeDriver: false,
    }).start(); 
    setOpen(!open);
  };

  const maxHeight = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 160] });
  const rotate = anim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={toggle}
      style={[styles.faqCard, open && styles.faqCardOpen]}
    >
      <View style={styles.faqHead}>
        <Text style={styles.faqQ}>{item.question}</Text>
        <Animated.View style={[styles.faqChevronWrap, open && styles.faqChevronActive, { transform: [{ rotate }] }]}>
          <Text style={[styles.faqChevron, open && styles.faqChevronTextActive]}>▾</Text>
        </Animated.View>
      </View>
      <Animated.View style={{ maxHeight, overflow: 'hidden' }}>
        <View style={styles.faqDivider} />
        <Text style={styles.faqAns}>{item.answer}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
};

const HelpCenter = () => {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  
  const filtered = search.trim()
    ? faqItems.filter(
        f =>
          f.question.toLowerCase().includes(search.toLowerCase()) ||
          f.answer.toLowerCase().includes(search.toLowerCase()),
      )
    : faqItems;

  return (
    <View style={styles.root}>
      <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>
      <LinearGradient
        colors={['#2D6A10', '#1E4D0A']}
        style={styles.hero}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.heroBubble1} />
        <View style={styles.heroBubble2} />

        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>ONLINE SUPPORT</Text>
          </View>
        </View>

        <Text style={styles.appName}>SmartKhedut</Text>
        <Text style={styles.heroTitle}>Help Center</Text>
        <Text style={styles.heroSub}>
          તમારા ખેતી સંબંધિત પ્રશ્નોના ઉત્તર{'\n'}અહીં મળી જશે
        </Text>
      </LinearGradient>

      {/* <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="શોધો... (search your question)"
            placeholderTextColor="#A0B48A"
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Text style={styles.searchClear}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View> */}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>Quick Help</Text>
        <View style={styles.quickGrid}>
          {quickItems.map((item, i) => (
            <TouchableOpacity
              key={i}
              activeOpacity={0.8}
              style={styles.quickCard}
              onPress={() => navigation.navigate(item.nav)}
            >
              <View style={[styles.quickIcon, { backgroundColor: item.bg }]}>
                <Text style={styles.quickIconEmoji}>{item.icon}</Text>
              </View>
              <Text style={styles.quickTitle}>{item.title}</Text>
              <Text style={styles.quickDesc}>{item.desc}</Text>
            </TouchableOpacity>
          ))} 
        </View>

        <Text style={styles.sectionLabel}>વારંવાર પૂછાતા પ્રશ્નો (FAQ)</Text>
        {filtered.length === 0 ? (
          <Text style={styles.noResult}>કોઈ પ્રશ્ન મળ્યો નહીં</Text>
        ) : (
          filtered.map((item, i) => <FAQItem key={i} item={item} />)
        )}

        <Text style={styles.sectionLabel}>Support</Text>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.contactBanner}
          onPress={() => navigation.navigate('Contact')}
        >
          <View>
            <Text style={styles.contactTitle}>Contact Us</Text>
            <Text style={styles.contactSub}>સોમ–શનિ, સવારે ૯ – સાંજે ૬</Text>
          </View>
          <View style={styles.contactArrow}>
            <Text style={styles.contactArrowText}>→</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.actionRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.actionBtn}
            onPress={() => navigation.navigate('Rate')}
          >
            <View style={[styles.actionIcon, { backgroundColor: '#FFF9E6' }]}>
              <Text style={styles.actionEmoji}>⭐</Text>
            </View>
            <View>
              <Text style={styles.actionTitle}>Rate App</Text>
              <Text style={styles.actionSub}>App ને rating આપો</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.actionBtn}
            onPress={() => Linking.openURL('https://smartkhedut.app/share')}
          >
            <View style={[styles.actionIcon, { backgroundColor: '#E8F5D6' }]}>
              <Text style={styles.actionEmoji}>📢</Text>
            </View>
            <View>
              <Text style={styles.actionTitle}>Share App</Text>
              <Text style={styles.actionSub}>મિત્રોને જણાવો</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>SmartKhedut — ખેડૂત માટે, ખેડૂત સાથે 🌱</Text>
          <Text style={styles.version}>Version 2.4.1 • Made with ❤️ in Gujarat</Text>
        </View>
      </ScrollView>
    </View>
  );
};


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F4F7EE',
  },

  // Back button
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? verticalScale(58) : verticalScale(16),
    left: scale(16),
    width: scale(40),
    height: scale(40),
    borderRadius: moderateScale(10),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E4EDDA',
    zIndex: 10,
  },
 backIcon: {
    fontSize: moderateScale(20),
    color: '#1F4D0A',
    fontWeight: '800',
    bottom: 3,
  },

  // Hero
  hero: {
    backgroundColor: '#1F4D0A',
    paddingTop: Platform.OS === 'ios' ? verticalScale(22) : verticalScale(26),
    paddingBottom: verticalScale(34),
    paddingHorizontal: scale(20),
    overflow: 'hidden',
    borderBottomLeftRadius: moderateScale(10),
    borderBottomRightRadius: moderateScale(10),
  },
  heroBubble1: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: scale(140),
    height: scale(140),
    borderRadius: scale(70),
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  heroBubble2: {
    position: 'absolute',
    bottom: -30,
    left: -20,
    width: scale(90),
    height: scale(90),
    borderRadius: scale(45),
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  badgeRow: { flexDirection: 'row', marginBottom: verticalScale(12), justifyContent: 'center' },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: scale(12),
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#A8FF6A',
  },
  badgeText: {
    fontSize: moderateScale(10),
    fontWeight: '700',
    color: '#C8F0A0',
    letterSpacing: 1,
  },
  appName: {
    fontSize: moderateScale(11),
    fontWeight: '700',
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: verticalScale(3),
    textAlign: 'center',
  },
  heroTitle: {
    fontSize: moderateScale(26),
    fontWeight: '800',
    color: '#fff',
    marginBottom: verticalScale(5),
    textAlign: 'center',
  },
  heroSub: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.65)',
    lineHeight: moderateScale(19),
    textAlign: 'center',
  },

  // Search
  searchWrap: {
    marginTop: -verticalScale(25),
    marginHorizontal: scale(16),
    zIndex: 10,
    marginBottom: verticalScale(4),
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    paddingHorizontal: scale(14),
    paddingVertical: verticalScale(12),
    shadowColor: '#2D6A10',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
    gap: 8,
  },
  searchIcon: { fontSize: moderateScale(16) },
  searchInput: {
    flex: 1,
    fontSize: moderateScale(14),
    color: '#1A3A08',
  },
  searchClear: {
    fontSize: moderateScale(13),
    color: '#A0B48A',
    paddingLeft: 4,
  },

  // Scroll
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(32),
  },

  // Section label
  sectionLabel: {
    fontSize: moderateScale(10),
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: '#6B8A52',
    marginBottom: verticalScale(12),
    paddingLeft: 2,
  },

  // Quick Grid
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(10),
    marginBottom: verticalScale(28),
  },
  quickCard: {
    width: '47.5%',
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    padding: scale(14),
    borderWidth: 1,
    borderColor: '#E4EDDA',
  },
  quickIcon: {
    width: scale(40),
    height: scale(40),
    borderRadius: moderateScale(12),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: verticalScale(8),
  },
  quickIconEmoji: { fontSize: moderateScale(20) },
  quickTitle: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: '#1A3A08',
    marginBottom: verticalScale(2),
  },
  quickDesc: {
    fontSize: moderateScale(11),
    color: '#7A9462',
    lineHeight: moderateScale(16),
  },

  // FAQ
  noResult: {
    textAlign: 'center',
    fontSize: moderateScale(13),
    color: '#9AB07E',
    paddingVertical: verticalScale(20),
    marginBottom: verticalScale(28),
  },
  faqCard: {
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: '#E4EDDA',
    marginBottom: verticalScale(10),
    overflow: 'hidden',
  },
  faqCardOpen: { borderColor: '#4A9C1F' },
  faqHead: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: scale(16),
    gap: scale(10),
  },
  faqQ: {
    flex: 1,
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: '#1A3A08',
    lineHeight: moderateScale(20),
  },
  faqChevronWrap: {
    width: scale(24),
    height: scale(24),
    borderRadius: moderateScale(8),
    backgroundColor: '#F0F7E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  faqChevronActive: { backgroundColor: '#4A9C1F' },
  faqChevron: {
    fontSize: moderateScale(14),
    color: '#4A9C1F',
    lineHeight: moderateScale(16),
  },
  faqChevronTextActive: { color: '#fff' },
  faqDivider: {
    height: 1,
    backgroundColor: '#F0F7E8',
    marginHorizontal: scale(16),
    marginBottom: verticalScale(12),
  },
  faqAns: {
    fontSize: moderateScale(13),
    color: '#4A6A35',
    lineHeight: moderateScale(22),
    paddingHorizontal: scale(16),
    paddingBottom: verticalScale(16),
  },
  contactBanner: {
    backgroundColor: '#2D6A10',
    borderRadius: moderateScale(20),
    padding: scale(20),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(12),
  },
  contactTitle: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: '#fff',
    marginBottom: verticalScale(3),
  },
  contactSub: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.7)',
  },
  contactArrow: {
    width: scale(42),
    height: scale(42),
    borderRadius: scale(21),
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactArrowText: {
    fontSize: moderateScale(18),
    color: '#fff',
  },
  actionRow: {
    flexDirection: 'row',
    gap: scale(10),
    marginBottom: verticalScale(28),
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    backgroundColor: '#fff',
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: '#E4EDDA',
    padding: scale(14),
  },
  actionIcon: {
    width: scale(38),
    height: scale(38),
    borderRadius: moderateScale(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionEmoji: { fontSize: moderateScale(20) },
  actionTitle: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: '#1A3A08',
  },
  actionSub: {
    fontSize: moderateScale(11),
    color: '#7A9462',
  },

  // Footer
  footer: { alignItems: 'center', paddingHorizontal: scale(20) },
  footerText: {
    fontSize: moderateScale(12),
    color: '#9AB07E',
    textAlign: 'center',
  },
  version: {
    fontSize: moderateScale(11),
    color: '#BDD1A8',
    marginTop: verticalScale(4),
  },
});

export default HelpCenter;