import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import { scale, verticalScale, moderateScale } from '../../utils/Scalling';
import { useLanguage } from '../../context/LanguageContext';
import { LinearGradient } from 'react-native-linear-gradient';
import COLORS from '../../theme/Colors';

export default function Privacy({ navigation }) {
  const { strings } = useLanguage();

  return (
    <View style={styles.root}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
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

        <Text style={styles.appName}>SmartKhedut</Text>
        <Text style={styles.title}>{strings.privacy_title}</Text>
        <Text style={styles.subtitle}>{strings.privacy_subtitle}</Text>
      </LinearGradient>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.paragraph}>{strings.privacy_intro}</Text>

        <Text style={styles.sectionTitle}>{strings.privacy_what_title}</Text>
        <Text style={styles.paragraph}>{strings.privacy_what_text}</Text>

        <Text style={styles.sectionTitle}>{strings.privacy_usage_title}</Text>
        <Text style={styles.paragraph}>{strings.privacy_usage_text}</Text>

        <Text style={styles.sectionTitle}>{strings.privacy_thirdparty_title}</Text>
        <Text style={styles.paragraph}>{strings.privacy_thirdparty_text}</Text>

        <Text style={styles.sectionTitle}>{strings.privacy_security_title}</Text>
        <Text style={styles.paragraph}>{strings.privacy_security_text}</Text>

        <Text style={styles.sectionTitle}>{strings.privacy_choices_title}</Text>
        <Text style={styles.paragraph}>{strings.privacy_choices_text}</Text>

        <Text style={styles.sectionTitle}>{strings.privacy_changes_title}</Text>
        <Text style={styles.paragraph}>{strings.privacy_changes_text}</Text>

        <Text style={styles.sectionTitle}>{strings.privacy_contact_title}</Text>
        <Text style={styles.paragraph}>{strings.privacy_contact_text}</Text>

        <Text style={[styles.paragraph, styles.small]}>{strings.privacy_summary}</Text>

        <View style={styles.bottomSpace} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.closeBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.closeText}>{strings.privacy_close}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F7FAF2',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? verticalScale(56) : verticalScale(16),
    left: scale(14),
    width: scale(40),
    height: scale(40),
    borderRadius: moderateScale(10),
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E6EFD9',
    zIndex: 10,
  },
  backIcon: {
    fontSize: moderateScale(20),
    color: '#2D6A10',
    fontWeight: '700',
    bottom: 2,
  },
  headerWrap: {
    paddingTop: Platform.OS === 'ios' ? verticalScale(86) : verticalScale(30),
    paddingBottom: verticalScale(12),
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: moderateScale(22),
    fontWeight: '800',
    color: COLORS.white,
  },
  subtitle: {
    fontSize: moderateScale(12),
    color: COLORS.white,
    marginTop: verticalScale(6),
  },
  hero: {
    paddingTop: Platform.OS === 'ios' ? verticalScale(22) : verticalScale(26),
    paddingBottom: verticalScale(26),
    paddingHorizontal: scale(20),
    overflow: 'hidden',
    borderBottomLeftRadius: moderateScale(10),
    borderBottomRightRadius: moderateScale(10),
    alignItems: 'center',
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
  appName: {
    fontSize: moderateScale(11),
    fontWeight: '700',
    color: 'rgba(255,255,255,0.85)',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: verticalScale(6),
  },
  scroll: { 
    flex: 1 
  },
  content: {
    paddingHorizontal: scale(18),
    paddingTop: verticalScale(18),
    paddingBottom: verticalScale(40),
  },
  sectionTitle: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: '#2B5D12',
    marginTop: verticalScale(12),
    marginBottom: verticalScale(8),
  },
  paragraph: {
    fontSize: moderateScale(13),
    color: '#33482B',
    lineHeight: moderateScale(20),
  },
  small: {
    color: '#556B44',
    marginTop: verticalScale(12),
    fontSize: moderateScale(11),
  },
  footer: {
    padding: scale(14),
    borderTopWidth: 1,
    borderColor: '#E9F1DF',
    backgroundColor: 'transparent',
  },
  closeBtn: {
    backgroundColor: '#2D6A10',
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(10),
    alignItems: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: moderateScale(15),
    fontWeight: '700',
  },
  bottomSpace: { height: verticalScale(8) },
});