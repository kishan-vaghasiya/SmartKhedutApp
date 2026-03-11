import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GradientStatusBar from '../../components/StatusBar/GradientStatusBar';
import { Icons } from '../../assets';
import COLORS from '../../theme/Colors';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import { useLanguage } from '../../context/LanguageContext';

const { width, height } = Dimensions.get('window');

const LANGUAGES = [
  {
    id: 1,
    name: 'English',
    nativeName: 'English',
    code: 'en',
  },
  {
    id: 2,
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    code: 'gu',
  },
  {
    id: 3,
    name: 'Hindi',
    nativeName: 'हिंदी',
    code: 'hi',
  },
  {
    id: 4,
    name: 'Marathi',
    nativeName: 'मराठी',
    code: 'mr',
  },
  {
    id: 5,
    name: 'Tamil',
    nativeName: 'தமிழ்',
    code: 'ta',
  },
];


const LanguageSelect = ({ navigation, route }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const { changeLanguage, strings, setLanguageSelected, skipLanguageSelection, language, isLanguageSelected } = useLanguage();
  const isFromSettings = route?.params?.fromSettings || false;

  useEffect(() => {
    if (isFromSettings && language) {
      setSelectedLanguage(language);
    }
  }, [isFromSettings, language]);

  const handleLanguageSelect = (selectedLang) => {
    setSelectedLanguage(selectedLang.code);
  };

  const  handleContinue = async () => {
    if (!selectedLanguage) return;

    const success = await changeLanguage(selectedLanguage);
    
    if (success) {
      if (isFromSettings) {
        navigation.goBack();
      } else {
        await setLanguageSelected(selectedLanguage);
        navigation.replace('Login');
      }
    }
  };

  const handleSkip = async () => {
    const success = await skipLanguageSelection();
    if (success) {
      navigation.replace('Login');
    }
  };

  const showSkipButton = !isLanguageSelected && !isFromSettings;

  return (
    <SafeAreaView style={styles.container}>
      <GradientStatusBar />

      <LinearGradient
        colors={['#3E8E2E', '#6FBF44', '#A8D96F']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          {isFromSettings && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backButtonText}>‹</Text>
            </TouchableOpacity>
          )}
          <Image source={Icons.Logo} style={styles.logo} />
          <Text style={styles.headerText}>{strings.select_language}</Text>
          <Text style={styles.headerSubText}>{strings.choose_language}</Text>
        </View>
      </LinearGradient>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.languagesContainer}>
          {LANGUAGES.map((language) => (
            <TouchableOpacity
              key={language.id}
              style={[
                styles.languageCard,
                selectedLanguage === language.code && styles.languageCardSelected,
              ]}
              onPress={() => handleLanguageSelect(language)}
            >
              <View style={styles.languageContent}>
                <Text style={styles.languageName}>{language.name}</Text>
                <Text style={styles.languageNative}>{language.nativeName}</Text>
              </View>
              <View
                style={[
                  styles.radioButton,
                  selectedLanguage === language.code && styles.radioButtonSelected,
                ]}
              >
                {selectedLanguage === language.code && (
                  <View style={styles.radioButtonInner} />
                )}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {showSkipButton && (
          <TouchableOpacity
            style={styles.skipButton}
            onPress={handleSkip}
          >
            <Text style={styles.skipButtonText}>Skip</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedLanguage && styles.continueButtonDisabled,
            showSkipButton && styles.continueButtonWithSkip,
          ]}
          onPress={handleContinue}
          disabled={!selectedLanguage}
        >
          <LinearGradient
            colors={
              selectedLanguage
                ? ['#3E8E2E', '#6FBF44']
                : ['#CCCCCC', '#999999']
            }
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.continueButtonText}>{strings.continue}</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(30),
    paddingHorizontal: scale(20),
    alignItems: 'center',
  },
  headerContent: {
    alignItems: 'center',
    width: '100%',
  },
  backButton: {
    position: 'absolute',
    left: scale(20),
    top: verticalScale(20),
    padding: moderateScale(8),
    zIndex: 10,
  },
  backButtonText: {
    fontSize: moderateScale(32),
    color: '#FFFFFF',
    fontWeight: '700',
  },
  logo: {
    width: moderateScale(80),
    height: moderateScale(80),
    marginBottom: verticalScale(15),
    resizeMode: 'contain',
  },
  headerText: {
    fontSize: moderateScale(24),
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: verticalScale(8),
  },
  headerSubText: {
    fontSize: moderateScale(14),
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  scrollContent: {
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(20),
    paddingBottom: verticalScale(100),
  },
  languagesContainer: {
    gap: verticalScale(12),
  },
  languageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(16),
    borderRadius: moderateScale(12),
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA',
  },
  languageCardSelected: {
    borderColor: '#3E8E2E',
    backgroundColor: 'rgba(62, 142, 46, 0.05)',
  },
  languageContent: {
    flex: 1,
  },
  languageName: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#000000',
    marginBottom: verticalScale(4),
  },
  languageNative: {
    fontSize: moderateScale(14),
    color: '#666666',
    fontWeight: '500',
  },
  radioButton: {
    width: moderateScale(24),
    height: moderateScale(24),
    borderRadius: moderateScale(12),
    borderWidth: 2,
    borderColor: '#CCCCCC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: '#3E8E2E',
  },
  radioButtonInner: {
    width: moderateScale(12),
    height: moderateScale(12),
    borderRadius: moderateScale(6),
    backgroundColor: '#3E8E2E',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(20),
    backgroundColor: '#FFFFFF',
    gap: verticalScale(12),
  },
  skipButton: {
    borderRadius: moderateScale(12),
    borderWidth: 2,
    borderColor: '#3E8E2E',
    paddingVertical: verticalScale(14),
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButtonText: {
    fontSize: moderateScale(16),
    fontWeight: '700',
    color: '#3E8E2E',
  },
  continueButton: {
    borderRadius: moderateScale(12),
    overflow: 'hidden',
  },
  continueButtonWithSkip: {
    marginTop: verticalScale(4),
  },
  continueButtonDisabled: {
    opacity: 0.5,
  },
  buttonGradient: {
    paddingVertical: verticalScale(14),
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonText: {
    fontSize: moderateScale(16),
    fontWeight: '700',
    color: '#FFFFFF',
  },
});

export default LanguageSelect;
