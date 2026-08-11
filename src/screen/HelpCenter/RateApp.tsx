import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Linking,
  Platform,
  Alert,
  ScrollView,
  Animated,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { scale, verticalScale, moderateScale } from '../../utils/Scalling';
import { useLanguage } from '../../context/LanguageContext';

const RATING_LABELS = ['', 'ઘણું ખરાબ', 'ઠીક છે', 'સારો', 'ખૂબ સારો', 'બહુ જ સુંદર'];
const RATING_GUJ = ['', 'ઘણું ખરાબ', 'બરાબર', 'મજા આવી', 'શાનદાર', 'જોરદાર'];

const Star = ({ filled, size }) => (
  <Text
    style={{
      fontSize: size,
      color: filled ? '#F7C940' : '#D7DECC',
      lineHeight: size * 1.1,
      textShadowColor: filled ? 'rgba(247,201,64,0.35)' : 'transparent',
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: filled ? 6 : 0,
    }}
  >
    ★
  </Text>
);

const StarPicker = ({ rating, onRate }) => {
  const anims = useRef([...Array(5)].map(() => new Animated.Value(1))).current;

  const handlePress = (value) => {
    onRate(value);
    Animated.sequence([
      Animated.timing(anims[value - 1], {
        toValue: 1.35,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(anims[value - 1], {
        toValue: 1,
        duration: 140,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <View style={styles.starRow}>
      {[1, 2, 3, 4, 5].map((value) => (
        <TouchableOpacity key={value} activeOpacity={0.8} onPress={() => handlePress(value)}>
          <Animated.View style={{ transform: [{ scale: anims[value - 1] }] }}>
            <Star filled={value <= rating} size={moderateScale(38)} />
          </Animated.View>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const ThankYou = ({ strings }: { strings: any }) => (
  <View style={styles.thanksWrap}>
    <View style={styles.thanksBadge}>
      <Text style={styles.thanksBadgeText}>{strings.accepted}</Text>
    </View>
    <Text style={styles.thanksEmoji}>🌿</Text>
    <Text style={styles.thanksTitle}>{strings.thankYou}!</Text>
    <Text style={styles.thanksSub}>
      {strings.feedbackMotivation}
    </Text>
  </View>
);

const RateApp = () => {
  const navigation = useNavigation<any>();
  const { strings } = useLanguage();
  const [rating, setRating] = useState<number>(0);
  const [review, setReview] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [skipped, setSkipped] = useState<boolean>(false);

  const handleSubmit = async () => {
    if (!rating) {
      Alert.alert('કૃપા કરીને રેટ કરો', 'તમારી રેટિંગ પસંદ કરવા માટે એક સ્ટાર પસંદ કરો.');
      return;
    }
    if (rating >= 4) {
      const url = Platform.select({
        ios: 'https://apps.apple.com/app/id000000000',
        android: 'https://play.google.com/store/apps/details?id=com.smartkhedut',
      });
      try {
        if (url && (await Linking.canOpenURL(url))) {
          await Linking.openURL(url);
        }
      } catch {
        Alert.alert('અફસોસ', 'સ્ટોર ખોલવામાં સમસ્યા. પછીથી ફરી પ્રયત્ન કરો.');
      }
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
          <View style={styles.heroBubble1} />
          <View style={styles.heroBubble2} />
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <View style={styles.badgeDot} />
              <Text style={styles.badgeText}>{strings.appFeedback}</Text>
            </View>
          </View>
          <Text style={styles.appName}>{strings.smartKhedut}</Text>
          <Text style={styles.heroTitle}>{strings.rateApp}</Text>
          <Text style={styles.heroSub}>
            {strings.reviewHelpMessage}
          </Text>
        </LinearGradient>

        <View style={styles.content}>
          {submitted ? (
            <ThankYou strings={strings} />
          ) : (
            <>
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{strings.yourWordsMatter}</Text>
                  <Text style={styles.cardSubtitle}>{strings.continuousImprovement}</Text>
                </View>
                <StarPicker rating={rating} onRate={setRating} />
                <View style={styles.ratingMeta}>
                  <Text style={styles.ratingCount}>{rating ? `${rating}/5` : '0/5'}</Text>
                  <Text style={styles.ratingMessage}>{rating ? RATING_LABELS[rating] : strings.selectStar}</Text>
                  {rating > 0 && <Text style={styles.ratingSub}>{RATING_GUJ[rating]}</Text>}
                </View>
                <TextInput
                  style={styles.input}
                  placeholder={strings.reviewPlaceholder}
                  placeholderTextColor="#8B9B78"
                  value={review}
                  onChangeText={setReview}
                  multiline
                  numberOfLines={5}
                  textAlignVertical="top"
                />
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statBlock}>
                  <Text style={styles.statNumber}>4.9</Text>
                  <Text style={styles.statLabel}>{strings.satisfaction}</Text>
                </View>
                <View style={styles.statBlock}>
                  <Text style={styles.statNumber}>15K+</Text>
                  <Text style={styles.statLabel}>{strings.review}</Text>
                </View>
                <View style={styles.statBlock}>
                  <Text style={styles.statNumber}>98%</Text>
                  <Text style={styles.statLabel}>{strings.feedback}</Text>
                </View>
              </View>

              <TouchableOpacity style={styles.primaryButton} activeOpacity={0.86} onPress={handleSubmit}>
                <Text style={styles.primaryButtonText}>{strings.submitNow}</Text>
                <Text style={styles.primaryButtonSub}>{strings.shareStoreReview}</Text>
              </TouchableOpacity>

              {!skipped ? (
                <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.85} onPress={() => setSkipped(true)}>
                  <Text style={styles.secondaryButtonText}>{strings.maybeLater}</Text>
                </TouchableOpacity>
              ) : (
                <Text style={styles.skippedText}>{strings.ratingReminder}</Text>
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F4F7EE',
  },
  scrollContent: {
    paddingBottom: verticalScale(28),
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
    borderColor: '#E1E9D7',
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
    borderBottomLeftRadius: moderateScale(10),
    borderBottomRightRadius: moderateScale(10),
    overflow: 'hidden',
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
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#A8FF6A' },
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
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: verticalScale(3),
    textAlign: 'center',
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: moderateScale(26),
    fontWeight: '800',
    marginBottom: verticalScale(5),
    textAlign: 'center',
  },
  heroSub: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.65)',
    lineHeight: moderateScale(19),
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: scale(18),
    marginTop: verticalScale(14),
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(24),
    padding: scale(20),
    shadowColor: '#1B3311',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
    marginBottom: verticalScale(18),
  },
  cardHeader: {
    marginBottom: verticalScale(16),
  },
  cardTitle: {
    color: '#233D14',
    fontSize: moderateScale(18),
    fontWeight: '800',
    marginBottom: verticalScale(8),
  },
  cardSubtitle: {
    color: '#52654B',
    fontSize: moderateScale(13),
    lineHeight: moderateScale(20),
  },
  starRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: verticalScale(16),
  },
  ratingMeta: {
    alignItems: 'center',
    marginBottom: verticalScale(18),
  },
  ratingCount: {
    fontSize: moderateScale(26),
    fontWeight: '900',
    color: '#2D5914',
  },
  ratingMessage: {
    fontSize: moderateScale(14),
    color: '#5B7552',
    marginTop: verticalScale(4),
    fontWeight: '700',
  },
  ratingSub: {
    fontSize: moderateScale(12),
    color: '#7B8F6D',
    marginTop: verticalScale(4),
  },
  input: {
    backgroundColor: '#F4F8EB',
    borderRadius: moderateScale(18),
    borderWidth: 1,
    borderColor: '#E1E9D7',
    padding: scale(16),
    fontSize: moderateScale(14),
    color: '#2E4121',
    minHeight: verticalScale(108),
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(22),
  },
  statBlock: {
    flex: 1,
    backgroundColor: '#F7FBF1',
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(12),
    marginHorizontal: scale(4),
    alignItems: 'center',
  },
  statNumber: {
    color: '#1D4715',
    fontSize: moderateScale(18),
    fontWeight: '900',
  },
  statLabel: {
    color: '#6F8060',
    fontSize: moderateScale(10),
    marginTop: verticalScale(6),
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  primaryButton: {
    backgroundColor: '#2E6E16',
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(16),
    alignItems: 'center',
    marginBottom: verticalScale(12),
    shadowColor: '#144009',
    shadowOpacity: 0.18,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: moderateScale(15),
    fontWeight: '900',
  },
  primaryButtonSub: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: moderateScale(11),
    marginTop: verticalScale(4),
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#A5B88A',
    borderRadius: moderateScale(20),
    paddingVertical: verticalScale(14),
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#4E6C41',
    fontSize: moderateScale(14),
    fontWeight: '700',
  },
  skippedText: {
    color: '#6B7B61',
    fontSize: moderateScale(12),
    textAlign: 'center',
  },
  thanksWrap: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(24),
    padding: scale(22),
    alignItems: 'center',
    shadowColor: '#223515',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 5,
  },
  thanksBadge: {
    backgroundColor: '#DFECCA',
    borderRadius: moderateScale(16),
    paddingVertical: verticalScale(8),
    paddingHorizontal: scale(14),
    marginBottom: verticalScale(18),
  },
  thanksBadgeText: {
    color: '#2B5C17',
    fontWeight: '800',
    fontSize: moderateScale(11),
  },
  thanksEmoji: {
    fontSize: moderateScale(52),
    marginBottom: verticalScale(14),
  },
  thanksTitle: {
    color: '#1E4313',
    fontSize: moderateScale(24),
    fontWeight: '900',
    marginBottom: verticalScale(10),
  },
  thanksSub: {
    color: '#5A7654',
    fontSize: moderateScale(14),
    textAlign: 'center',
    lineHeight: moderateScale(22),
  },
});

export default RateApp;
