import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  ScrollView,
  Linking,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { scale, verticalScale, moderateScale } from '../../utils/Scalling';
import { useLanguage } from '../../context/LanguageContext';

const TOPICS = ['Mandi Rates', 'App Bug', 'Account', 'Other'];

const SuccessView = () => (
  <View style={styles.successWrap}>
    <Text style={styles.successEmoji}>🌾</Text>
    <Text style={styles.successTitle}>Message Sent!</Text>
    <Text style={styles.successSub}>
      તમારો સંદેશ પ્રાપ્ત થઈ ગયો છે.{'\n'}અમે ૨૪ કલાકમાં સંપર્ક કરીશું. 🙏
    </Text>
  </View>
);

const ContactUs = () => {
  const navigation = useNavigation();
  const { strings } = useLanguage();
  const [name,      setName]      = useState<string>('');
  const [contact,   setContact]   = useState<string>('');
  const [message,   setMessage]   = useState<string>('');
  const [topic,     setTopic]     = useState('Mandi Rates');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = () => {
    if (!name.trim() || !contact.trim() || !message.trim()) {
      Alert.alert('Incomplete', 'Please fill all fields.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <SafeAreaView style={styles.root}>
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.goBack()} style={styles.backButton}>
        <Text style={styles.backIcon}>←</Text>
      </TouchableOpacity>
        <LinearGradient
          colors={['#2D6A10', '#1E4D0A']}
          style={styles.hero}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.bubble1} />
          <View style={styles.bubble2} />
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <View style={styles.badgeDot} />
              <Text style={styles.badgeText}>{strings.weAreOnline}</Text>
            </View>
          </View>

          <View style={styles.heroRow}>
            <View style={styles.heroLeft}>
              <Text style={styles.appName}>{strings.smartKhedut}</Text>
              <Text style={styles.heroTitle}>{strings.contactUs}</Text>
              <Text style={styles.heroSub}>
                {strings.supportMessage}
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.body}>

          <View style={styles.quickRow}>
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.quickCard}
              onPress={() => Linking.openURL('tel:1800XXXXXXX')}
            >
              <View style={[styles.quickIcon, { backgroundColor: '#E8F5D6' }]}>
                <Text style={styles.quickEmoji}>📞</Text>
              </View>
              <View>
                <Text style={styles.quickTitle}>{strings.callUs}</Text>
                <Text style={styles.quickSub}>70968 80152</Text>
              </View>
            </TouchableOpacity> 

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.quickCard}
              onPress={() => Linking.openURL('https://wa.me/91XXXXXXXXXX')}
            >
              <View style={[styles.quickIcon, { backgroundColor: '#DCF5E8' }]}>
                <Text style={styles.quickEmoji}>💬</Text>
              </View>
              <View>
                <Text style={styles.quickTitle}>{strings.whatsApp}</Text>
                <Text style={styles.quickSub}>{strings.chatWithUs}</Text>
              </View>
            </TouchableOpacity>
          </View>
          {submitted ? (
            <SuccessView />
          ) : (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.cardDot} />
                <Text style={styles.cardTitle}>{strings.sendAMessage}</Text>
              </View>
              <Text style={styles.label}>{strings.fullName}</Text>
              <TextInput
                style={styles.input}
                placeholder={strings.namePlaceholder}
                placeholderTextColor="#AAC48A"
                value={name}
                onChangeText={setName}
              />
              <Text style={styles.label}>{strings.mobileOrEmail}</Text>
              <TextInput
                style={styles.input}
                placeholder={strings.mobileOrEmail}
                placeholderTextColor="#AAC48A"
                value={contact}
                onChangeText={setContact}
                keyboardType="email-address"
              />

              <Text style={styles.label}>{strings.topic}</Text>
              <View style={styles.topicRow}>
                {TOPICS.map((t) => (
                  <TouchableOpacity
                    key={t}
                    activeOpacity={0.8}
                    onPress={() => setTopic(t)}
                    style={[styles.topicChip, topic === t && styles.topicChipActive]}
                  >
                    <Text style={[styles.topicText, topic === t && styles.topicTextActive]}>
                      {t}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.label}>{strings.message}</Text>
              <TextInput
                style={[styles.input, styles.textarea]}
                placeholder={strings.messagePlaceholder}
                placeholderTextColor="#AAC48A"
                value={message}
                onChangeText={setMessage}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          )}

          {!submitted && (
            <>
              <TouchableOpacity style={styles.cta} activeOpacity={0.85} onPress={handleSubmit}>
                <Text style={styles.ctaText}>{strings.sendMessage}</Text>
                <Text style={styles.ctaSub}>{strings.replyWithin24Hours}</Text>
              </TouchableOpacity>
              <View style={styles.hoursRow}>
                <View style={styles.hoursDot} />
                <Text style={styles.hoursText}>{strings.supportTiming}</Text>
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root:          { flex: 1, backgroundColor: '#F4F7EE' },
  scrollContent: { flexGrow: 1 },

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

  hero: {
    backgroundColor: '#1F4D0A',
    paddingTop: Platform.OS === 'ios' ? verticalScale(22) : verticalScale(26),
    paddingBottom: verticalScale(34),
    paddingHorizontal: scale(20),
    overflow: 'hidden',
    borderBottomLeftRadius:moderateScale(10),
    borderBottomRightRadius:moderateScale(10),
  },
  bubble1: {
    position: 'absolute', top: -40, right: -40,
    width: scale(140), height: scale(140), borderRadius: scale(70),
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  bubble2: {
    position: 'absolute', bottom: -30, left: -20,
    width: scale(90), height: scale(90), borderRadius: scale(45),
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  badgeRow: { flexDirection: 'row', marginBottom: verticalScale(12), justifyContent: 'center' },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: scale(12), paddingVertical: 4, borderRadius: 20,
  },
  badgeDot:  { width: 6, height: 6, borderRadius: 3, backgroundColor: '#A8FF6A' },
  badgeText: { fontSize: moderateScale(10), fontWeight: '700', color: '#C8F0A0', letterSpacing: 1 },

  heroRow:     { flexDirection: 'column', alignItems: 'center', justifyContent: 'center' },
  heroLeft:    { width: '100%', alignItems: 'center', paddingRight: 0 },
  appName:     { fontSize: moderateScale(11), fontWeight: '700', color: 'rgba(255,255,255,0.5)', letterSpacing: 1.5, marginBottom: verticalScale(3), textAlign: 'center' },
  heroTitle:   { fontSize: moderateScale(26), fontWeight: '800', color: '#fff', marginBottom: verticalScale(5), textAlign: 'center' },
  heroSub:     { fontSize: moderateScale(12), color: 'rgba(255,255,255,0.65)', lineHeight: moderateScale(19), textAlign: 'center' },
  heroIconBox: {
    width: scale(60), height: scale(60),
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: moderateScale(16),
    borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    marginTop: verticalScale(16),
  },
  heroIconEmoji: { fontSize: moderateScale(28) },

  // Body
  body: { padding: scale(14), paddingTop: scale(14) },

  // Quick
  quickRow:  { flexDirection: 'row', gap: scale(10), marginBottom: verticalScale(12) },
  quickCard: {
    flex: 1, flexDirection: 'row', alignItems: 'center', gap: scale(10),
    backgroundColor: '#fff', borderRadius: moderateScale(14),
    padding: scale(12), borderWidth: 1, borderColor: '#E4EDDA',
  },
  quickIcon:  { width: scale(36), height: scale(36), borderRadius: moderateScale(10), alignItems: 'center', justifyContent: 'center' },
  quickEmoji: { fontSize: moderateScale(17) },
  quickTitle: { fontSize: moderateScale(13), fontWeight: '700', color: '#1A3A08' },
  quickSub:   { fontSize: moderateScale(10), color: '#7A9462', marginTop: 1 },

  // Card
  card: {
    backgroundColor: '#fff', borderRadius: moderateScale(20),
    padding: scale(16), borderWidth: 1, borderColor: '#E4EDDA',
    marginBottom: verticalScale(12),
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: verticalScale(14) },
  cardDot:    { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4A9C1F' },
  cardTitle:  { fontSize: moderateScale(10), fontWeight: '700', letterSpacing: 1, color: '#6B8A52' },

  label: {
    fontSize: moderateScale(11), fontWeight: '700', color: '#3B7D24',
    letterSpacing: 0.4, marginBottom: verticalScale(5), marginTop: verticalScale(2),
  },
  input: {
    backgroundColor: '#FAFDF6', borderWidth: 1.5, borderColor: '#E4EDDA',
    borderRadius: moderateScale(12), paddingHorizontal: scale(12),
    paddingVertical: verticalScale(10), fontSize: moderateScale(13),
    color: '#1A3A08', marginBottom: verticalScale(10),
  },
  textarea: { minHeight: verticalScale(90), textAlignVertical: 'top', marginBottom: 0 },

  topicRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: verticalScale(12) },
  topicChip: {
    backgroundColor: '#F4F7EE', borderWidth: 1.5, borderColor: '#E4EDDA',
    borderRadius: 20, paddingHorizontal: scale(14), paddingVertical: verticalScale(5),
  },
  topicChipActive: { backgroundColor: '#4A9C1F', borderColor: '#4A9C1F' },
  topicText:       { fontSize: moderateScale(12), fontWeight: '600', color: '#6B8A52' },
  topicTextActive: { color: '#fff' },

  // CTA
  cta: {
    backgroundColor: '#2D6A10', borderRadius: moderateScale(16),
    paddingVertical: verticalScale(14), alignItems: 'center',
    marginBottom: verticalScale(10),
  },
  ctaText: { color: '#fff', fontSize: moderateScale(15), fontWeight: '800' },
  ctaSub:  { color: 'rgba(255,255,255,0.6)', fontSize: moderateScale(11), marginTop: 2 },

  hoursRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: verticalScale(16) },
  hoursDot:  { width: 7, height: 7, borderRadius: 4, backgroundColor: '#4A9C1F' },
  hoursText: { fontSize: moderateScale(12), color: '#9AB07E' },

  // Success
  successWrap:  { alignItems: 'center', paddingVertical: verticalScale(40), paddingHorizontal: scale(20) },
  successEmoji: { fontSize: moderateScale(50), marginBottom: verticalScale(14) },
  successTitle: { fontSize: moderateScale(22), fontWeight: '800', color: '#1A3A08', marginBottom: verticalScale(8) },
  successSub:   { fontSize: moderateScale(14), color: '#6B8A52', textAlign: 'center', lineHeight: moderateScale(24) },
});

export default ContactUs;
