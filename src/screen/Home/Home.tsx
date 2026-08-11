import React, { useState, useEffect, useRef, use } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import GradientStatusBar from '../../components/StatusBar/GradientStatusBar';
import { LocationDisplay } from '../../components/LocationComponent/LocationComponent';
import { useLanguage } from '../../context/LanguageContext';
import { getWeather } from '../../api/Services';
import COLORS from '../../theme/Colors';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const WEATHER_CODE_TO_ICON = {
  0: '☀️',
  1: '🌤',
  2: '⛅',
  3: '☁️',
  45: '🌫',
  48: '🌫',
  51: '🌦',
  53: '🌦',
  55: '🌧',
  61: '🌧',
  63: '🌧',
  65: '🌧',
  71: '❄️',
  73: '❄️',
  75: '❄️',
  80: '🌧',
  81: '🌧',
  82: '🌧',
  95: '⛈️',
  96: '⛈️',
  99: '⛈️',
};
const WEATHER_HOURS = [
  { time: '9AM', temp: '29°', icon: '🌤' },
  { time: '12PM', temp: '32°', icon: '☀️' },
  { time: '3PM', temp: '34°', icon: '☀️' },
  { time: '6PM', temp: '30°', icon: '🌥' },
  { time: '9PM', temp: '27°', icon: '🌙' },
];
const Home = () => {
  const navigation = useNavigation<any>();
  const { strings } = useLanguage();

  const FEATURED_ITEM = React.useMemo(() => ({
    name: 'Onion',
    nameGujarati: 'ડુંગળી',
    icon: '🧅',
    description: 'High demand this week — steady prices and good yield potential.',
    screen: 'AllProduct',
  }), []);

  const [greeting, setGreeting] = useState<string>('');
  const [greetingEmoji, setGreetingEmoji] = useState<string>('');
  const [locationData, setLocationData] = useState<any>(null);
  const [weatherInfo, setWeatherInfo] = useState<any>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) { setGreeting(strings.goodmorning); setGreetingEmoji('🌅'); }
    else if (hour < 17) { setGreeting(strings.goodafternoon); setGreetingEmoji('☀️'); }
    else { setGreeting(strings.goodevening); setGreetingEmoji('🌙'); }

    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleLocationUpdate = (loc) => setLocationData(loc);

  useEffect(() => {
    if (!locationData || !locationData.latitude || !locationData.longitude) {
      return;
    }

    let cancelled = false;
    const fetch = async () => {
      const res = await getWeather(locationData.latitude, locationData.longitude, {
        hourly: 'temperature_2m,relativehumidity_2m,cloudcover,winddirection_10m,windspeed_10m',
      });
      console.log('weather fetch result', JSON.stringify(res, null, 2));
      if (res.success) {
        console.log('weather data payload', JSON.stringify(res.data, null, 2));
      }
      if (!cancelled) {
        if (res.success) {
          setWeatherInfo(res.data);
        } else {
          setWeatherInfo(null);
          console.warn('weather fetch failed', res.error);
        }
      }
    };
    fetch();
    return () => { cancelled = true; };
  }, [locationData]);
  const hourlyDisplay = React.useMemo(() => {
    if (weatherInfo && weatherInfo.hourly && weatherInfo.hourly.time) {
      return weatherInfo.hourly.time.slice(0, 5).map((t, idx) => {
        const tempArr = weatherInfo.hourly.temperature_2m;
        const cloudArr = weatherInfo.hourly.cloudcover;
        const temp = tempArr ? `${Math.round(tempArr[idx])}°` : '—';
        let icon = '☀️';
        if (cloudArr && cloudArr[idx] > 50) icon = '☁️';
        return { time: t.split('T')[1]?.slice(0, 5) || t, temp, icon };
      });
    }
    return WEATHER_HOURS; 
  }, [weatherInfo]);

  return (
    <View style={styles.root}>
      <GradientStatusBar />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        <LinearGradient
          colors={['#1A6B0A', '#2E8B1A', '#4CAF30']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.header}
        >
          <View style={styles.hDecCircle1} />
          <View style={styles.hDecCircle2} />
          <View style={styles.hDecCircle3} />

          <View style={styles.headerTop}>
            <View>
              <Text style={styles.appName}>SmartKhedut 🌿</Text>
              <Text style={styles.appTagline}>ખેડૂતો નો ડિજિટલ સાથી</Text>
            </View>

            <TouchableOpacity style={styles.bellWrap}>
              <Text style={styles.bellIcon}>🔔</Text>
              <View style={styles.bellBadge}>
                <Text style={styles.bellBadgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.greetCard}>
            <View style={styles.greetRow}>
              <Text style={styles.greetEmoji}>{greetingEmoji}</Text>
              <View>
                <Text style={styles.greetText}>{greeting}, Kishan!</Text>
                <Text style={styles.greetSub}>આજ તમારા ખેતરમાં શું નવું છે?</Text>
              </View>
            </View>

            <View style={styles.locationRow}>
              <LocationDisplay onLocationUpdate={handleLocationUpdate} showRefresh={true} textStyle={{}} />
            </View>
          </View>
        </LinearGradient>

        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>

          <View style={styles.purposeCardOuter}>
            <LinearGradient
              colors={['#ECFDF5', '#D1FAE5']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.purposeCard}
            >
              <View style={styles.purposeRow}>
                <Text style={styles.purposeIcon}>🚜</Text>
                <View style={styles.purposeTextWrap}>
                  <Text style={styles.purposeTitle}>{strings.smartFarmingPartner}</Text>
                  <Text style={styles.purposeDesc}>
                    {strings.appDescription}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.weatherOuter}>
            <LinearGradient
              colors={['#0C4A6E', '#075985', '#0369A1']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.weatherCard}
            >
              <View style={styles.wGlow1} />
              <View style={styles.wGlow2} />

              <View style={styles.wTop}>
                <View style={styles.wLeft}>
                  <Text style={styles.wCity}>
                    📍 {locationData?.city ? `${locationData.city}, ${locationData.state}` : 'Fetching...'}
                  </Text>
                  <Text style={styles.wTemp}>
                    {weatherInfo && weatherInfo.current_weather
                      ? `${Math.round(weatherInfo.current_weather.temperature)}°`
                      : '—'}
                  </Text>
                  <Text style={styles.wCondition}>
                    {weatherInfo && weatherInfo.current_weather
                      ? WEATHER_CODE_TO_ICON[weatherInfo.current_weather.weathercode] || ''
                      : ''}
                  </Text>
                  <Text style={styles.wFarmTip}>Good time for irrigation today</Text>
                </View>

                <View style={styles.wRight}>
                  <Text style={styles.wBigIcon}>☀️</Text>
                  <View style={styles.wBadge}>
                    <Text style={styles.wBadgeText}>Live</Text>
                  </View>
                </View>
              </View>

              <View style={styles.wStats}>
                {[
                  {
                    icon: '💧', label: 'Humidity', val: weatherInfo && weatherInfo.hourly && weatherInfo.hourly.relativehumidity_2m
                      ? `${weatherInfo.hourly.relativehumidity_2m[0]}%`
                      : '—'
                  },
                  {
                    icon: '🌬️', label: 'Wind', val: weatherInfo && weatherInfo.current_weather
                      ? `${weatherInfo.current_weather.windspeed} km/h`
                      : '—'
                  },
                  {
                    icon: '☁️', label: 'Cloud', val: weatherInfo && weatherInfo.hourly && weatherInfo.hourly.cloudcover
                      ? `${weatherInfo.hourly.cloudcover[0]}%`
                      : '—'
                  },
                  {
                    icon: '🌡️', label: 'Feels', val: weatherInfo && weatherInfo.current_weather
                      ? `${Math.round(weatherInfo.current_weather.temperature)}°C`
                      : '—'
                  },
                ].map((s) => (
                  <View key={s.label} style={styles.wStatItem}>
                    <Text style={styles.wStatIcon}>{s.icon}</Text>
                    <Text style={styles.wStatVal}>{s.val}</Text>
                    <Text style={styles.wStatLabel}>{s.label}</Text>
                  </View>
                ))}
              </View>

              <View style={styles.wDivider} />

              <View style={styles.wHourlyRow}>
                {hourlyDisplay.map((h) => (
                  <View key={h.time} style={styles.wHourItem}>
                    <Text style={styles.wHourTime}>{h.time}</Text>
                    <Text style={styles.wHourIcon}>{h.icon}</Text>
                    <Text style={styles.wHourTemp}>{h.temp}</Text>
                  </View>
                ))}
              </View>
            </LinearGradient>
          </View>


          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionAccent} />
              <Text style={styles.sectionTitle}>{strings.featuredPick || 'Featured Pick'}</Text>
            </View>

            <TouchableOpacity activeOpacity={0.9} style={styles.featuredCard} onPress={() => navigation.navigate(FEATURED_ITEM.screen)}>
              <LinearGradient
                colors={['#FFF7ED', '#FEF3C7']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.featuredInner}
              >
                <View style={styles.featuredLeft}>
                  <Text style={styles.featuredIcon}>{FEATURED_ITEM.icon}</Text>
                </View>

                <View style={styles.featuredBody}>
                  <Text style={styles.featuredName}>{FEATURED_ITEM.name}</Text>
                  <Text style={styles.featuredGujarati}>{FEATURED_ITEM.nameGujarati}</Text>
                  <Text numberOfLines={2} style={styles.featuredDesc}>{FEATURED_ITEM.description}</Text>
                </View>

                <View style={styles.featuredAction}>
                  <Text style={styles.featuredActionText}>View →</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
          <View style={{ height: verticalScale(100) }} />
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default Home;

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F3F4F8',
  },
  scrollContent: {
    paddingBottom: verticalScale(10),
  },

  // ── Header
  header: {
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(26),
    borderBottomLeftRadius: moderateScale(32),
    borderBottomRightRadius: moderateScale(32),
    overflow: 'hidden',
  },
  hDecCircle1: {
    position: 'absolute',
    width: scale(200),
    height: scale(200),
    borderRadius: scale(100),
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: -scale(60),
    right: -scale(50),
  },
  hDecCircle2: {
    position: 'absolute',
    width: scale(120),
    height: scale(120),
    borderRadius: scale(60),
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: scale(10),
    right: scale(80),
  },
  hDecCircle3: {
    position: 'absolute',
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: 'rgba(255,255,255,0.04)',
    bottom: scale(10),
    left: scale(10),
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: verticalScale(16),
  },
  appName: {
    fontSize: moderateScale(24),
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  appTagline: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
    marginTop: verticalScale(2),
  },
  bellWrap: {
    position: 'relative',
    width: scale(44),
    height: scale(44),
    borderRadius: scale(22),
    backgroundColor: 'rgba(255,255,255,0.18)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  bellIcon: {
    fontSize: moderateScale(22),
  },
  bellBadge: {
    position: 'absolute',
    top: scale(1),
    right: scale(-4),
    width: scale(16),
    height: scale(16),
    borderRadius: scale(8),
    backgroundColor: '#EF4444',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  bellBadgeText: {
    fontSize: moderateScale(9),
    color: '#FFFFFF',
    fontWeight: '900',
  },
  greetCard: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    borderRadius: moderateScale(20),
    padding: scale(16),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  greetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    marginBottom: verticalScale(10),
  },
  greetEmoji: {
    fontSize: moderateScale(32),
  },
  greetText: {
    fontSize: moderateScale(20),
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  greetSub: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.78)',
    fontWeight: '500',
    marginTop: verticalScale(2),
  },
  locationRow: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: verticalScale(10),
  },

  // ── Purpose Banner
  purposeCardOuter: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(18),
  },
  purposeCard: {
    borderRadius: moderateScale(20),
    padding: scale(16),
    borderWidth: 1,
    borderColor: '#A7F3D0',
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  purposeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(12),
  },
  purposeIcon: {
    fontSize: moderateScale(36),
  },
  purposeTextWrap: {
    flex: 1,
  },
  purposeTitle: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: '#065F46',
    marginBottom: verticalScale(4),
  },
  purposeDesc: {
    fontSize: moderateScale(12),
    color: '#047857',
    fontWeight: '600',
    lineHeight: moderateScale(18),
  },

  // ── Weather Card
  weatherOuter: {
    paddingHorizontal: scale(16),
    paddingTop: verticalScale(18),
  },
  weatherCard: {
    borderRadius: moderateScale(28),
    padding: scale(22),
    overflow: 'hidden',
    shadowColor: '#0369A1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 18,
    elevation: 10,
  },
  wGlow1: {
    position: 'absolute',
    width: scale(180),
    height: scale(180),
    borderRadius: scale(90),
    backgroundColor: 'rgba(56,189,248,0.12)',
    top: -scale(40),
    right: -scale(30),
  },
  wGlow2: {
    position: 'absolute',
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    backgroundColor: 'rgba(250,204,21,0.08)',
    top: scale(10),
    right: scale(60),
  },
  wTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: verticalScale(22),
  },
  wLeft: {
    flex: 1,
  },
  wCity: {
    fontSize: moderateScale(12),
    color: 'rgba(186,230,253,0.9)',
    fontWeight: '600',
    marginBottom: verticalScale(6),
  },
  wTemp: {
    fontSize: moderateScale(64),
    fontWeight: '900',
    color: '#FFFFFF',
    lineHeight: moderateScale(70),
    letterSpacing: -2,
  },
  wCondition: {
    fontSize: moderateScale(16),
    color: '#BAE6FD',
    fontWeight: '700',
    marginTop: verticalScale(4),
  },
  wFarmTip: {
    fontSize: moderateScale(11),
    color: 'rgba(186,230,253,0.75)',
    fontWeight: '500',
    marginTop: verticalScale(4),
    fontStyle: 'italic',
  },
  wRight: {
    alignItems: 'center',
    gap: scale(8),
  },
  wBigIcon: {
    fontSize: moderateScale(72),
    lineHeight: moderateScale(80),
  },
  wBadge: {
    backgroundColor: 'rgba(16,185,129,0.8)',
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(10),
  },
  wBadgeText: {
    fontSize: moderateScale(11),
    color: '#FFFFFF',
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  wStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(18),
  },
  wStatItem: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: moderateScale(14),
    paddingVertical: verticalScale(10),
    marginHorizontal: scale(3),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  wStatIcon: {
    fontSize: moderateScale(18),
    marginBottom: verticalScale(4),
  },
  wStatVal: {
    fontSize: moderateScale(13),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  wStatLabel: {
    fontSize: moderateScale(10),
    color: 'rgba(186,230,253,0.75)',
    fontWeight: '600',
    marginTop: verticalScale(2),
  },
  wDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginBottom: verticalScale(16),
  },
  wHourlyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  wHourItem: {
    alignItems: 'center',
    flex: 1,
  },
  wHourTime: {
    fontSize: moderateScale(11),
    color: 'rgba(186,230,253,0.7)',
    fontWeight: '600',
    marginBottom: verticalScale(5),
  },
  wHourIcon: {
    fontSize: moderateScale(20),
    marginBottom: verticalScale(5),
  },
  wHourTemp: {
    fontSize: moderateScale(13),
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // ── Section
  section: {
    paddingHorizontal: scale(16),
    marginTop: verticalScale(22),
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    marginBottom: verticalScale(14),
  },
  sectionAccent: {
    width: scale(4),
    height: scale(20),
    borderRadius: scale(2),
    backgroundColor: '#4CAF30',
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: '900',
    color: '#111827',
    flex: 1,
  },
  seeAllBtn: {
    backgroundColor: '#F0FDF4',
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(10),
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  seeAllText: {
    fontSize: moderateScale(12),
    color: '#16A34A',
    fontWeight: '700',
  },

  // ── Quick Actions
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scale(12),
  },
  actionBtn: {
    width: (width - scale(32) - scale(12)) / 2,
    borderRadius: moderateScale(22),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },
  actionGrad: {
    padding: scale(18),
    minHeight: verticalScale(120),
    overflow: 'hidden',
    position: 'relative',
  },
  actionDecCircle: {
    position: 'absolute',
    width: scale(80),
    height: scale(80),
    borderRadius: scale(40),
    backgroundColor: 'rgba(255,255,255,0.1)',
    bottom: -scale(20),
    right: -scale(20),
  },
  actionIcon: {
    fontSize: moderateScale(32),
    marginBottom: verticalScale(8),
  },
  actionLabel: {
    fontSize: moderateScale(15),
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
  actionSub: {
    fontSize: moderateScale(11),
    color: 'rgba(255,255,255,0.78)',
    fontWeight: '500',
    marginTop: verticalScale(2),
  },
  actionArrow: {
    position: 'absolute',
    top: scale(12),
    right: scale(12),
    width: scale(26),
    height: scale(26),
    borderRadius: scale(13),
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionArrowText: {
    fontSize: moderateScale(14),
    color: '#FFFFFF',
    fontWeight: '700',
  },

  // ── Featured Pick
  featuredCard: {
    borderRadius: moderateScale(16),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 6,
    backgroundColor: '#FFFFFF',
  },
  featuredInner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: scale(14),
  },
  featuredLeft: {
    width: scale(64),
    height: scale(64),
    borderRadius: moderateScale(12),
    backgroundColor: '#FFF7ED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scale(12),
  },
  featuredIcon: {
    fontSize: moderateScale(30),
  },
  featuredBody: {
    flex: 1,
    justifyContent: 'center',
  },
  featuredName: {
    fontSize: moderateScale(16),
    fontWeight: '900',
    color: '#064E3B',
  },
  featuredGujarati: {
    fontSize: moderateScale(12),
    color: '#6B7280',
    fontWeight: '700',
    marginTop: verticalScale(2),
  },
  featuredDesc: {
    fontSize: moderateScale(12),
    color: '#4B5563',
    marginTop: verticalScale(6),
  },
  featuredAction: {
    marginLeft: scale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredActionText: {
    fontSize: moderateScale(13),
    color: '#065F46',
    fontWeight: '800',
  },

  // ── Mandi Card
  mandiCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: moderateScale(22),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 4,
  },
  mandiHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(10),
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  mandiHeaderText: {
    fontSize: moderateScale(11),
    color: '#9CA3AF',
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  mandiRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(18),
    paddingVertical: verticalScale(12),
  },
  mandiRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  mandiCrop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(10),
    flex: 1,
  },
  mandiCropIcon: {
    fontSize: moderateScale(24),
    width: scale(36),
    height: scale(36),
    textAlign: 'center',
    lineHeight: scale(36),
    backgroundColor: '#F9FAFB',
    borderRadius: scale(10),
    overflow: 'hidden',
  },
  mandiCropName: {
    fontSize: moderateScale(14),
    fontWeight: '800',
    color: '#111827',
  },
  mandiCropGujarati: {
    fontSize: moderateScale(11),
    color: '#9CA3AF',
    fontWeight: '600',
  },
  mandiPrice: {
    fontSize: moderateScale(15),
    fontWeight: '900',
    color: '#111827',
    flex: 1,
    textAlign: 'center',
  },
  mandiChangePill: {
    paddingHorizontal: scale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(10),
    minWidth: scale(75),
    alignItems: 'center',
  },
  mandiChangeText: {
    fontSize: moderateScale(12),
    fontWeight: '800',
  },
  mandiFooter: {
    borderRadius: moderateScale(0),
    overflow: 'hidden',
  },
  mandiFooterGrad: {
    paddingVertical: verticalScale(14),
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  mandiFooterText: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: '#16A34A',
  },

  // ── Bottom Nav
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(24),
    paddingHorizontal: scale(10),
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 12,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    position: 'relative',
    paddingTop: verticalScale(4),
  },
  navActiveDot: {
    position: 'absolute',
    top: 0,
    width: scale(24),
    height: scale(3),
    borderRadius: scale(2),
    backgroundColor: '#2E8B1A',
  },
  navIcon: {
    fontSize: moderateScale(22),
    marginBottom: verticalScale(3),
  },
  navIconActive: {
    transform: [{ scale: 1.1 }],
  },
  navLabel: {
    fontSize: moderateScale(10),
    color: '#9CA3AF',
    fontWeight: '600',
  },
  navLabelActive: {
    color: '#2E8B1A',
    fontWeight: '800',
  },
});
