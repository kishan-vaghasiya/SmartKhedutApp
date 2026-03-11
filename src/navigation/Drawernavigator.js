// DrawerNavigator.js
// Install: npm install @react-navigation/drawer react-native-gesture-handler react-native-reanimated

import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
  StatusBar,
  ScrollView,
} from 'react-native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
} from '@react-navigation/drawer';
import LinearGradient from 'react-native-linear-gradient';
import Home from'../screen/Home/Home'
import { moderateScale, scale, verticalScale } from '../utils/Scalling';

// ── Import your screens ──────────────────────────────────────────────────────
// import Weather from '../Weather/Weather';
// import MandiPrices from '../Mandi/MandiPrices';
// import Marketplace from '../Marketplace/Marketplace';
// import CropAdvice from '../CropAdvice/CropAdvice';
// import Community from '../Community/Community';
// import Schemes from '../Schemes/Schemes';
// import Profile from '../Profile/Profile';
// import Settings from '../Settings/Settings';

const Drawer = createDrawerNavigator();
const { width } = Dimensions.get('window');
const DRAWER_WIDTH = width * 0.82;

// ── Menu Items ───────────────────────────────────────────────────────────────
const MENU_ITEMS = [
  {
    label: 'Home',
    gujarati: 'હોમ',
    icon: '🏡',
    screen: 'Home',
    gradient: ['#1A6B0A', '#4CAF30'],
  },
  {
    label: 'Weather',
    gujarati: 'હવામાન',
    icon: '⛅',
    screen: 'Weather',
    gradient: ['#0284C7', '#38BDF8'],
  },
  {
    label: 'Mandi Prices',
    gujarati: 'મંડી ભાવ',
    icon: '📈',
    screen: 'Mandi',
    gradient: ['#059669', '#34D399'],
  },
  {
    label: 'Marketplace',
    gujarati: 'બજાર',
    icon: '🛒',
    screen: 'AllProduct',
    gradient: ['#EA580C', '#FB923C'],
  },
  {
    label: 'Crop Advice',
    gujarati: 'પાક સલાહ',
    icon: '🌱',
    screen: 'CropAdvice',
    gradient: ['#9333EA', '#C084FC'],
  },
  {
    label: 'Community',
    gujarati: 'સમુદાય',
    icon: '👥',
    screen: 'Community',
    gradient: ['#DB2777', '#F472B6'],
  },
  {
    label: 'Govt Schemes',
    gujarati: 'સરકારી યોજના',
    icon: '📋',
    screen: 'Schemes',
    gradient: ['#4F46E5', '#818CF8'],
  },
];

const BOTTOM_ITEMS = [
  { label: 'Profile', gujarati: 'પ્રોફાઇલ', icon: '👤', screen: 'Profile' },
  { label: 'Settings', gujarati: 'સેટિંગ', icon: '⚙️', screen: 'Settings' },
];

// ── Custom Drawer Content ────────────────────────────────────────────────────
const CustomDrawerContent = (props) => {
  const { state, navigation } = props;
  const activeRoute = state.routes[state.index]?.name;

  const scaleAnims = useRef(
    [...MENU_ITEMS, ...BOTTOM_ITEMS].map(() => new Animated.Value(1))
  ).current;

  const handlePress = (screen, index) => {
    Animated.sequence([
      Animated.timing(scaleAnims[index], {
        toValue: 0.94,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnims[index], {
        toValue: 1,
        duration: 80,
        useNativeDriver: true,
      }),
    ]).start(() => {
      navigation.navigate(screen);
    });
  };

  return (
    <View style={drawerStyles.root}>
      {/* ── Background Decorations ── */}
      <LinearGradient
        colors={['#0D3B06', '#1A6B0A', '#1E7A0C']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={drawerStyles.headerBg}
      >
        <View style={drawerStyles.decCircle1} />
        <View style={drawerStyles.decCircle2} />
        <View style={drawerStyles.decLeaf1}>
          <Text style={{ fontSize: moderateScale(80), opacity: 0.08 }}>🌿</Text>
        </View>

        {/* Profile Area */}
        <View style={drawerStyles.profileArea}>
          <View style={drawerStyles.avatarWrap}>
            <LinearGradient
              colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
              style={drawerStyles.avatarGrad}
            >
              <Text style={drawerStyles.avatarEmoji}>👨‍🌾</Text>
            </LinearGradient>
            <View style={drawerStyles.onlineDot} />
          </View>

          <View style={drawerStyles.profileInfo}>
            <Text style={drawerStyles.profileName}>Kishan Patel</Text>
            <Text style={drawerStyles.profileRole}>Smart Farmer • Gujarat</Text>
            <View style={drawerStyles.profileBadge}>
              <Text style={drawerStyles.profileBadgeText}>✅ Verified Farmer</Text>
            </View>
          </View>
        </View>

        {/* Stats Row */}
        <View style={drawerStyles.statsRow}>
          {[
            { label: 'Acres', value: '12' },
            { label: 'Crops', value: '4' },
            { label: 'Orders', value: '28' },
          ].map((s) => (
            <View key={s.label} style={drawerStyles.statItem}>
              <Text style={drawerStyles.statValue}>{s.value}</Text>
              <Text style={drawerStyles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      {/* ── Menu Items ── */}
      <ScrollView
        style={drawerStyles.menuScroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: verticalScale(12) }}
      >
        <Text style={drawerStyles.menuGroupLabel}>MAIN MENU</Text>

        {MENU_ITEMS.map((item, i) => {
          const isActive = activeRoute === item.screen;
          return (
            <Animated.View
              key={item.screen}
              style={{ transform: [{ scale: scaleAnims[i] }] }}
            >
              <TouchableOpacity
                onPress={() => handlePress(item.screen, i)}
                activeOpacity={0.85}
                style={[drawerStyles.menuItem, isActive && drawerStyles.menuItemActive]}
              >
                {isActive ? (
                  <LinearGradient
                    colors={item.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={drawerStyles.menuItemGrad}
                  >
                    <View style={drawerStyles.menuIconWrapActive}>
                      <Text style={drawerStyles.menuIcon}>{item.icon}</Text>
                    </View>
                    <View style={drawerStyles.menuTextWrap}>
                      <Text style={[drawerStyles.menuLabel, { color: '#FFFFFF' }]}>
                        {item.label}
                      </Text>
                      <Text style={[drawerStyles.menuGujarati, { color: 'rgba(255,255,255,0.75)' }]}>
                        {item.gujarati}
                      </Text>
                    </View>
                    <View style={drawerStyles.menuArrowWrap}>
                      <Text style={drawerStyles.menuArrow}>›</Text>
                    </View>
                  </LinearGradient>
                ) : (
                  <View style={drawerStyles.menuItemInner}>
                    <LinearGradient
                      colors={[item.gradient[0] + '22', item.gradient[1] + '22']}
                      style={drawerStyles.menuIconWrap}
                    >
                      <Text style={drawerStyles.menuIcon}>{item.icon}</Text>
                    </LinearGradient>
                    <View style={drawerStyles.menuTextWrap}>
                      <Text style={drawerStyles.menuLabel}>{item.label}</Text>
                      <Text style={drawerStyles.menuGujarati}>{item.gujarati}</Text>
                    </View>
                    <Text style={[drawerStyles.menuArrow, { color: '#D1D5DB' }]}>›</Text>
                  </View>
                )}
              </TouchableOpacity>
            </Animated.View>
          );
        })}

        {/* Divider */}
        <View style={drawerStyles.divider} />
        <Text style={drawerStyles.menuGroupLabel}>ACCOUNT</Text>

        {BOTTOM_ITEMS.map((item, i) => {
          const idx = MENU_ITEMS.length + i;
          const isActive = activeRoute === item.screen;
          return (
            <Animated.View
              key={item.screen}
              style={{ transform: [{ scale: scaleAnims[idx] }] }}
            >
              <TouchableOpacity
                onPress={() => handlePress(item.screen, idx)}
                activeOpacity={0.85}
                style={drawerStyles.menuItem}
              >
                <View style={drawerStyles.menuItemInner}>
                  <View style={[drawerStyles.menuIconWrap, { backgroundColor: '#F3F4F6' }]}>
                    <Text style={drawerStyles.menuIcon}>{item.icon}</Text>
                  </View>
                  <View style={drawerStyles.menuTextWrap}>
                    <Text style={drawerStyles.menuLabel}>{item.label}</Text>
                    <Text style={drawerStyles.menuGujarati}>{item.gujarati}</Text>
                  </View>
                  <Text style={[drawerStyles.menuArrow, { color: '#D1D5DB' }]}>›</Text>
                </View>
              </TouchableOpacity>
            </Animated.View>
          );
        })}
      </ScrollView>

      {/* ── Footer ── */}
      <LinearGradient
        colors={['#F9FAFB', '#F3F4F6']}
        style={drawerStyles.footer}
      >
        <TouchableOpacity style={drawerStyles.logoutBtn}>
          <Text style={drawerStyles.logoutIcon}>🚪</Text>
          <Text style={drawerStyles.logoutText}>Logout  •  લૉગઆઉટ</Text>
        </TouchableOpacity>
        <Text style={drawerStyles.version}>SmartKhedut v1.0.0 🌿</Text>
      </LinearGradient>
    </View>
  );
};

// ── Drawer Navigator ─────────────────────────────────────────────────────────
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: DRAWER_WIDTH,
          backgroundColor: 'transparent',
        },
        overlayColor: 'rgba(0,0,0,0.55)',
        swipeEdgeWidth: 60,
        drawerType: 'slide',
        sceneContainerStyle: {
          backgroundColor: '#F3F4F8',
        },
      }}
    >
      <Drawer.Screen name="Home" component={Home} />
      {/* Add more screens below as you create them */}
      {/* <Drawer.Screen name="Weather" component={Weather} /> */}
      {/* <Drawer.Screen name="Mandi" component={MandiPrices} /> */}
      {/* <Drawer.Screen name="AllProduct" component={Marketplace} /> */}
      {/* <Drawer.Screen name="CropAdvice" component={CropAdvice} /> */}
      {/* <Drawer.Screen name="Community" component={Community} /> */}
      {/* <Drawer.Screen name="Schemes" component={Schemes} /> */}
      {/* <Drawer.Screen name="Profile" component={Profile} /> */}
      {/* <Drawer.Screen name="Settings" component={Settings} /> */}
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

// ── Drawer Styles ────────────────────────────────────────────────────────────
const drawerStyles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // ── Header
  headerBg: {
    paddingTop: verticalScale(52),
    paddingHorizontal: scale(20),
    paddingBottom: verticalScale(20),
    overflow: 'hidden',
  },
  decCircle1: {
    position: 'absolute',
    width: scale(180),
    height: scale(180),
    borderRadius: scale(90),
    backgroundColor: 'rgba(255,255,255,0.05)',
    top: -scale(50),
    right: -scale(40),
  },
  decCircle2: {
    position: 'absolute',
    width: scale(100),
    height: scale(100),
    borderRadius: scale(50),
    backgroundColor: 'rgba(255,255,255,0.04)',
    bottom: scale(10),
    right: scale(30),
  },
  decLeaf1: {
    position: 'absolute',
    bottom: 0,
    left: -scale(10),
  },
  profileArea: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(14),
    marginBottom: verticalScale(18),
  },
  avatarWrap: {
    position: 'relative',
  },
  avatarGrad: {
    width: scale(70),
    height: scale(70),
    borderRadius: scale(35),
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  avatarEmoji: {
    fontSize: moderateScale(38),
  },
  onlineDot: {
    position: 'absolute',
    bottom: scale(3),
    right: scale(3),
    width: scale(14),
    height: scale(14),
    borderRadius: scale(7),
    backgroundColor: '#4ADE80',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: moderateScale(18),
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  profileRole: {
    fontSize: moderateScale(12),
    color: 'rgba(255,255,255,0.72)',
    fontWeight: '500',
    marginTop: verticalScale(2),
  },
  profileBadge: {
    marginTop: verticalScale(6),
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: scale(8),
    paddingVertical: verticalScale(3),
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  profileBadgeText: {
    fontSize: moderateScale(10),
    color: '#FFFFFF',
    fontWeight: '700',
  },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: moderateScale(16),
    paddingVertical: verticalScale(12),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.2)',
  },
  statValue: {
    fontSize: moderateScale(20),
    fontWeight: '900',
    color: '#FFFFFF',
  },
  statLabel: {
    fontSize: moderateScale(10),
    color: 'rgba(255,255,255,0.7)',
    fontWeight: '600',
    marginTop: verticalScale(2),
  },

  // ── Menu
  menuScroll: {
    flex: 1,
    paddingHorizontal: scale(14),
    paddingTop: verticalScale(14),
  },
  menuGroupLabel: {
    fontSize: moderateScale(10),
    fontWeight: '800',
    color: '#9CA3AF',
    letterSpacing: 1.5,
    marginBottom: verticalScale(8),
    marginLeft: scale(4),
    marginTop: verticalScale(4),
  },
  menuItem: {
    marginBottom: verticalScale(6),
    borderRadius: moderateScale(16),
    overflow: 'hidden',
  },
  menuItemActive: {
    shadowColor: '#1A6B0A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  menuItemGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(12),
    paddingHorizontal: scale(14),
    gap: scale(12),
  },
  menuItemInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: verticalScale(10),
    paddingHorizontal: scale(14),
    gap: scale(12),
    backgroundColor: '#FAFAFA',
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  menuIconWrap: {
    width: scale(42),
    height: scale(42),
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIconWrapActive: {
    width: scale(42),
    height: scale(42),
    borderRadius: moderateScale(12),
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: moderateScale(22),
  },
  menuTextWrap: {
    flex: 1,
  },
  menuLabel: {
    fontSize: moderateScale(14),
    fontWeight: '800',
    color: '#111827',
  },
  menuGujarati: {
    fontSize: moderateScale(11),
    color: '#6B7280',
    fontWeight: '500',
    marginTop: verticalScale(1),
  },
  menuArrowWrap: {
    width: scale(26),
    height: scale(26),
    borderRadius: scale(13),
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuArrow: {
    fontSize: moderateScale(20),
    color: '#FFFFFF',
    fontWeight: '700',
    lineHeight: moderateScale(24),
  },

  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginVertical: verticalScale(10),
    marginHorizontal: scale(4),
  },

  // ── Footer
  footer: {
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(20),
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    alignItems: 'center',
    gap: verticalScale(8),
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scale(8),
    backgroundColor: '#FEF2F2',
    paddingHorizontal: scale(20),
    paddingVertical: verticalScale(10),
    borderRadius: moderateScale(12),
    borderWidth: 1,
    borderColor: '#FECACA',
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  logoutIcon: {
    fontSize: moderateScale(16),
  },
  logoutText: {
    fontSize: moderateScale(13),
    fontWeight: '700',
    color: '#DC2626',
  },
  version: {
    fontSize: moderateScale(11),
    color: '#9CA3AF',
    fontWeight: '500',
  },
});