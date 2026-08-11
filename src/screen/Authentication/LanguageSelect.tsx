import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, ScrollView, Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GradientStatusBar from '../../components/StatusBar/GradientStatusBar';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import { useLanguage } from '../../context/LanguageContext';

const { height } = Dimensions.get('window');

const LANGUAGES = [
  { id: 1, name: 'English', nativeName: 'English', code: 'en', emoji: '🇬🇧', gradientColors: ['#3E8E2E', '#6FBF44'] },
  { id: 2, name: 'Gujarati', nativeName: 'ગુજરાતી', code: 'gu', emoji: '🇮🇳', gradientColors: ['#FF8F00', '#FFB300'] },
  { id: 3, name: 'Hindi', nativeName: 'हिंदी', code: 'hi', emoji: '🇮🇳', gradientColors: ['#E53935', '#FF7043'] },
];

const LanguageSelect = ({ navigation, route }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<any>(null);
  const { changeLanguage, strings, setLanguageSelected, skipLanguageSelection, language, isLanguageSelected } = useLanguage();
  const isFromSettings = route?.params?.fromSettings || false;

  const actionButtonText = isFromSettings ? strings.update_language || 'Update Language' : strings.continue;

  useEffect(() => {
    if (isFromSettings && language) {
      setSelectedLanguage(language);
    }
  }, [isFromSettings, language]);

  const handleLanguageSelect = (lang) => setSelectedLanguage(lang.code);

  const handleContinue = async () => {
    if (!selectedLanguage) return;
    const success = await changeLanguage(selectedLanguage);
    if (success) {
      if (isFromSettings) {
        navigation.reset({ index: 0, routes: [{ name: 'BottomTab' }] });
      } else {
        await setLanguageSelected(selectedLanguage);
        navigation.replace('Login');
      }
    }
  };

  const handleSkip = async () => {
    const success = await skipLanguageSelection();
    if (success) navigation.replace('Login');
  };

  const showSkipButton = !isLanguageSelected && !isFromSettings;

  return (
    <SafeAreaView style={styles.container}>
      <GradientStatusBar />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        bounces={false}
        showsVerticalScrollIndicator={false}
      >
        {/* Header - Same as Login */}
        <LinearGradient
          colors={['#3E8E2E', '#6FBF44', '#A8D96F']}
          style={styles.header}
        >
          <View style={styles.circleSmall} />
          <View style={styles.circleBig} />
          <View style={styles.circleExtra} />

          {isFromSettings && (
            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
              <Text style={styles.backButtonText}>‹</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.appName}>Smart Khedut</Text>
          <Text style={styles.appSubtitle}>Digital Solution for Farmers</Text>
          {/* <Text style={styles.headerTitle}>{strings.select_language}</Text>
          <Text style={styles.headerSubText}>{strings.choose_language}</Text> */}
        </LinearGradient>

        {/* Card - Same rounded style as Login */}
        <View style={styles.card}>
          <Text style={styles.cardSubtitle}>
            Choose the language you are comfortable with
          </Text>

          {/* Language List */}
          <View style={styles.languagesContainer}>
            {LANGUAGES.map((lang) => {
              const isSelected = selectedLanguage === lang.code;
              return (
                <TouchableOpacity
                  key={lang.id}
                  style={[styles.languageCard, isSelected && styles.languageCardSelected]}
                  onPress={() => handleLanguageSelect(lang)}
                  activeOpacity={0.7}
                >
                  {/* Icon Box */}
                  <LinearGradient
                    colors={lang.gradientColors}
                    style={styles.iconBox}
                  >
                    <Text style={styles.emoji}>{lang.emoji}</Text>
                  </LinearGradient>

                  {/* Text */}
                  <View style={styles.languageText}>
                    <Text style={styles.languageName}>{lang.name}</Text>
                    <Text style={[styles.languageNative, isSelected && styles.languageNativeSelected]}>
                      {lang.nativeName}
                    </Text>
                  </View>

                  {/* Radio Button */}
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.spacer} />

          {/* Skip Button */}
          {showSkipButton && (
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
              <Text style={styles.skipButtonText}>Skip</Text>
            </TouchableOpacity>
          )}

          {/* Continue Button */}
          <TouchableOpacity
            style={[styles.continueButton, !selectedLanguage && styles.continueButtonDisabled]}
            onPress={handleContinue}
            disabled={!selectedLanguage}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={selectedLanguage ? ['#4CAF50', '#66BB6A'] : ['#CCC', '#999']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonGradient}
            >
              <Text style={styles.continueButtonText}>{actionButtonText}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E8',
  },
  scrollContent: {
    flexGrow: 1,
  },

  // Header - exactly like Login
  header: {
    height: verticalScale(240),
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: moderateScale(30),
    borderBottomRightRadius: moderateScale(30),
    overflow: 'hidden',
    paddingHorizontal: scale(20),
  },
  circleSmall: {
    position: 'absolute',
    width: scale(80), height: scale(80),
    borderRadius: moderateScale(45),
    backgroundColor: 'rgba(255,255,255,0.2)',
    top: -20, left: -20,
  },
  circleBig: {
    position: 'absolute',
    width: scale(135), height: scale(135),
    borderRadius: moderateScale(75),
    backgroundColor: 'rgba(255,255,255,0.15)',
    bottom: -40, right: -40,
  },
  circleExtra: {
    position: 'absolute',
    width: scale(60), height: scale(60),
    borderRadius: moderateScale(30),
    backgroundColor: 'rgba(255,255,255,0.12)',
    top: 20, right: 40,
  },
  backButton: {
    position: 'absolute',
    left: scale(20), top: verticalScale(20),
    padding: moderateScale(8), zIndex: 10,
  },
  backButtonText: {
    fontSize: moderateScale(32),
    color: '#fff', fontWeight: '700',
  },
  appName: {
    fontSize: scale(34),
    fontWeight: '700', color: '#fff',
  },
  appSubtitle: {
    fontSize: scale(13),
    color: 'rgba(255,255,255,0.85)',
    marginTop: verticalScale(4),
    marginBottom: verticalScale(16),
  },
  headerTitle: {
    fontSize: moderateScale(22),
    fontWeight: '700', color: '#fff',
    marginBottom: verticalScale(4),
  },
  headerSubText: {
    fontSize: moderateScale(13),
    color: 'rgba(255,255,255,0.9)',
  },

  // Card - exactly like Login
  card: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: verticalScale(-36),
    borderTopLeftRadius: moderateScale(30),
    borderTopRightRadius: moderateScale(30),
    paddingHorizontal: moderateScale(22),
    paddingTop: moderateScale(24),
    paddingBottom: moderateScale(22),
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardSubtitle: {
    fontSize: scale(13),
    color: '#888',
    textAlign: 'center',
    marginBottom: verticalScale(24),
    fontWeight: '500',
  },

  // Language Cards
  languagesContainer: {
    gap: verticalScale(14),
  },
  languageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(16),
    borderRadius: moderateScale(14),
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    backgroundColor: '#fff',
  },
  languageCardSelected: {
    borderWidth: 2,
    borderColor: '#6FBF44',
    backgroundColor: 'rgba(111,191,68,0.07)',
  },
  iconBox: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(14),
  },
  emoji: {
    fontSize: moderateScale(22),
  },
  languageText: {
    flex: 1,
  },
  languageName: {
    fontSize: moderateScale(16),
    fontWeight: '700',
    color: '#222',
  },
  languageNative: {
    fontSize: moderateScale(13),
    color: '#999',
    fontWeight: '500',
    marginTop: verticalScale(2),
  },
  languageNativeSelected: {
    color: '#6FBF44',
  },
  radio: {
    width: moderateScale(24), height: moderateScale(24),
    borderRadius: moderateScale(12),
    borderWidth: 2, borderColor: '#CCC',
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#fff',
  },
  radioSelected: { borderColor: '#6FBF44' },
  radioInner: {
    width: moderateScale(12), height: moderateScale(12),
    borderRadius: moderateScale(6),
    backgroundColor: '#6FBF44',
  },

  spacer: { height: verticalScale(24) },

  // Buttons
  skipButton: {
    borderRadius: moderateScale(14),
    borderWidth: 2, borderColor: '#6FBF44',
    paddingVertical: verticalScale(14),
    alignItems: 'center',
    marginBottom: verticalScale(12),
  },
  skipButtonText: {
    fontSize: moderateScale(15),
    fontWeight: '700', color: '#6FBF44',
  },
  continueButton: {
    borderRadius: moderateScale(14),
    overflow: 'hidden',
  },
  continueButtonDisabled: { opacity: 0.5 },
  buttonGradient: {
    paddingVertical: verticalScale(15),
    alignItems: 'center', justifyContent: 'center',
  },
  continueButtonText: {
    fontSize: moderateScale(15),
    fontWeight: '700', color: '#fff',
    letterSpacing: 0.3,
  },
});

export default LanguageSelect;