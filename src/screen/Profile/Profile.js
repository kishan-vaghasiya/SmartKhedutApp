// import React from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   SafeAreaView,
//   ScrollView,
//   Image,
//   Dimensions,
// } from "react-native";
// import { useNavigation } from "@react-navigation/native";
// import LinearGradient from "react-native-linear-gradient";
// import GradientStatusBar from "../../components/StatusBar/GradientStatusBar";
// import COLORS from "../../theme/Colors";
// import { moderateScale, scale, verticalScale } from "../../utils/Scalling";
// import { useLanguage } from "../../context/LanguageContext";
// import { Icons } from "../../assets";

// const { width } = Dimensions.get("window");

// const Profile = () => {
//   const navigation = useNavigation();
//   const { strings, language, resetLanguage } = useLanguage();

//   const handleChangeLanguage = () => {
//     // Navigate to LanguageSelect with fromSettings flag
//     // This allows user to change language and return back
//     navigation.navigate("LanguageSelect", { fromSettings: true });
//   };

//   const handleLogout = async () => {
//     // Reset language and navigate back to LanguageSelect for fresh start
//     const success = await resetLanguage();
//     if (success) {
//       navigation.reset({
//         index: 0,
//         routes: [{ name: "LanguageSelect" }],
//       });
//     }
//   };

//   const LANGUAGES = [
//     { code: "en", name: "English" },
//     { code: "gu", name: "ગુજરાતી" },
//     { code: "hi", name: "हिंदी" },
//     { code: "mr", name: "मराठी" },
//     { code: "ta", name: "தમિळ" },
//   ];

//   const currentLanguageName = LANGUAGES.find((lang) => lang.code === language)?.name || "English";

//   return (
//     <SafeAreaView style={styles.container}>
//       <GradientStatusBar />

//       <LinearGradient
//         colors={["#3E8E2E", "#6FBF44", "#A8D96F"]}
//         style={styles.header}
//       >
//         <Image
//           source={Icons.Logo}
//           style={styles.profileImage}
//         />
//         <Text style={styles.profileName}>Smart Khedut</Text>
//         <Text style={styles.profileSubtitle}>Digital Solution for Farmers</Text>
//       </LinearGradient>

//       <ScrollView
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>Settings</Text>

//           {/* Language Section */}
//           <TouchableOpacity
//             style={styles.menuItem}
//             onPress={handleChangeLanguage}
//           >
//             <View style={styles.menuItemLeft}>
//               <View style={styles.iconContainer}>
//                 <Text style={styles.icon}>🌐</Text>
//               </View>
//               <View style={styles.menuContent}>
//                 <Text style={styles.menuTitle}>Language</Text>
//                 <Text style={styles.menuSubtitle}>{currentLanguageName}</Text>
//               </View>
//             </View>
//             <Text style={styles.arrow}>›</Text>
//           </TouchableOpacity>

//           {/* Divider */}
//           <View style={styles.divider} />

//           {/* Account Section */}
//           <Text style={styles.sectionTitle}>Account</Text>

//           <TouchableOpacity style={styles.menuItem}>
//             <View style={styles.menuItemLeft}>
//               <View style={styles.iconContainer}>
//                 <Text style={styles.icon}>👤</Text>
//               </View>
//               <View style={styles.menuContent}>
//                 <Text style={styles.menuTitle}>Profile Info</Text>
//                 <Text style={styles.menuSubtitle}>View your profile</Text>
//               </View>
//             </View>
//             <Text style={styles.arrow}>›</Text>
//           </TouchableOpacity>

//           <View style={styles.divider} />

//           <TouchableOpacity style={styles.menuItem}>
//             <View style={styles.menuItemLeft}>
//               <View style={styles.iconContainer}>
//                 <Text style={styles.icon}>🔐</Text>
//               </View>
//               <View style={styles.menuContent}>
//                 <Text style={styles.menuTitle}>Change Password</Text>
//                 <Text style={styles.menuSubtitle}>Update your password</Text>
//               </View>
//             </View>
//             <Text style={styles.arrow}>›</Text>
//           </TouchableOpacity>

//           <View style={styles.divider} />

//           {/* About Section */}
//           <Text style={styles.sectionTitle}>About</Text>

//           <TouchableOpacity style={styles.menuItem}>
//             <View style={styles.menuItemLeft}>
//               <View style={styles.iconContainer}>
//                 <Text style={styles.icon}>ℹ️</Text>
//               </View>
//               <View style={styles.menuContent}>
//                 <Text style={styles.menuTitle}>About App</Text>
//                 <Text style={styles.menuSubtitle}>Version 1.0.0</Text>
//               </View>
//             </View>
//             <Text style={styles.arrow}>›</Text>
//           </TouchableOpacity>

//           <View style={styles.divider} />

//           <TouchableOpacity style={styles.menuItem}>
//             <View style={styles.menuItemLeft}>
//               <View style={styles.iconContainer}>
//                 <Text style={styles.icon}>📋</Text>
//               </View>
//               <View style={styles.menuContent}>
//                 <Text style={styles.menuTitle}>Terms & Conditions</Text>
//                 <Text style={styles.menuSubtitle}>Read our terms</Text>
//               </View>
//             </View>
//             <Text style={styles.arrow}>›</Text>
//           </TouchableOpacity>
//         </View>

//         {/* Logout Button */}
//         <View style={styles.logoutContainer}>
//           <TouchableOpacity
//             style={styles.logoutButton}
//             onPress={handleLogout}
//           >
//             <LinearGradient
//               colors={["#FF6B6B", "#EE5A5A"]}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               style={styles.logoutGradient}
//             >
//               <Text style={styles.logoutText}>Logout</Text>
//             </LinearGradient>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default Profile;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   header: {
//     paddingVertical: verticalScale(30),
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   profileImage: {
//     width: moderateScale(80),
//     height: moderateScale(80),
//     borderRadius: moderateScale(40),
//     marginBottom: verticalScale(15),
//     resizeMode: "contain",
//   },
//   profileName: {
//     fontSize: moderateScale(24),
//     fontWeight: "700",
//     color: "#FFFFFF",
//     marginBottom: verticalScale(4),
//   },
//   profileSubtitle: {
//     fontSize: moderateScale(13),
//     color: "rgba(255, 255, 255, 0.9)",
//   },
//   scrollContent: {
//     paddingHorizontal: scale(20),
//     paddingVertical: verticalScale(20),
//     paddingBottom: verticalScale(40),
//   },
//   card: {
//     backgroundColor: "#FFFFFF",
//     borderRadius: moderateScale(16),
//     paddingHorizontal: moderateScale(16),
//     paddingVertical: moderateScale(16),
//     elevation: 3,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//   },
//   cardTitle: {
//     fontSize: moderateScale(18),
//     fontWeight: "700",
//     color: "#000000",
//     marginBottom: verticalScale(16),
//     marginLeft: moderateScale(8),
//   },
//   sectionTitle: {
//     fontSize: moderateScale(14),
//     fontWeight: "600",
//     color: "#666666",
//     marginTop: verticalScale(16),
//     marginBottom: verticalScale(12),
//     marginLeft: moderateScale(8),
//     textTransform: "uppercase",
//     letterSpacing: 0.5,
//   },
//   menuItem: {
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     paddingVertical: verticalScale(12),
//     paddingHorizontal: moderateScale(8),
//   },
//   menuItemLeft: {
//     flexDirection: "row",
//     alignItems: "center",
//     flex: 1,
//   },
//   iconContainer: {
//     width: moderateScale(44),
//     height: moderateScale(44),
//     borderRadius: moderateScale(12),
//     backgroundColor: "#F0F0F0",
//     justifyContent: "center",
//     alignItems: "center",
//     marginRight: moderateScale(12),
//   },
//   icon: {
//     fontSize: moderateScale(22),
//   },
//   menuContent: {
//     flex: 1,
//   },
//   menuTitle: {
//     fontSize: moderateScale(15),
//     fontWeight: "600",
//     color: "#000000",
//     marginBottom: verticalScale(2),
//   },
//   menuSubtitle: {
//     fontSize: moderateScale(12),
//     color: "#999999",
//   },
//   arrow: {
//     fontSize: moderateScale(24),
//     color: "#CCCCCC",
//     marginLeft: moderateScale(8),
//   },
//   divider: {
//     height: 1,
//     backgroundColor: "#E8E8E8",
//     marginVertical: verticalScale(4),
//     marginHorizontal: moderateScale(8),
//   },
//   logoutContainer: {
//     marginTop: verticalScale(20),
//     marginBottom: verticalScale(20),
//   },
//   logoutButton: {
//     borderRadius: moderateScale(12),
//     overflow: "hidden",
//   },
//   logoutGradient: {
//     paddingVertical: verticalScale(14),
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   logoutText: {
//     fontSize: moderateScale(16),
//     fontWeight: "700",
//     color: "#FFFFFF",
//   },
// });



// ═══════════════════════════════════════════════════════════════════════════
//  ProfileScreen.jsx
//  ખેડૂત Profile — Earthy Organic Premium UI
//  Warm earth tones • Wheat field aesthetic • Rich typography
// ═══════════════════════════════════════════════════════════════════════════

import React, { useState, useRef } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  Dimensions, Animated, Platform, StatusBar,
  Image, Switch, Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { scale } from '../../utils/Scalling';

const { width, height } = Dimensions.get('window');

// ─── Mock User Data ───────────────────────────────────────────────────────
const USER = {
  name: 'રમેશભાઈ પટેલ',
  subtitle: 'ખેડૂત • ગુજરાત',
  avatar: '👨‍🌾',
  location: 'અમદાવાદ, ગુજરાત',
  phone: '+91 98765 43210',
  memberSince: 'જાન્યુ 2023',
  verified: true,
  rating: 4.8,
  totalRatings: 124,
  bio: 'ગત 15 વર્ષથી ખેતી. મગફળી, ઘઉં, કપાસ. ઓર્ગેનિક ખેતી તરફ આગળ વધી રહ્યો છું.',
  land: '12 વીઘા',
  crops: ['મગફળી', 'ઘઉં', 'કપાસ', 'બટેટા'],
  district: 'અમદાવાદ',
  taluka: 'ધોળકા',
};

// ─── Stats ────────────────────────────────────────────────────────────────
const STATS = [
  { icon: '📢', label: 'જાહેરાત', value: '8', color: '#E67E22' },
  { icon: '💬', label: 'Community', value: '34', color: '#2980B9' },
  { icon: '❤️', label: 'Saved', value: '21', color: '#E74C3C' },
  { icon: '🌾', label: 'પાક', value: '4', color: '#27AE60' },
];

// ─── My Listings preview ─────────────────────────────────────────────────
const MY_LISTINGS = [
  { id: '1', title: 'Mahindra 575 DI Tractor', price: '₹4,50,000', status: 'active', views: 234, category: '🚜' },
  { id: '2', title: 'ઘઉં - 50 ક્વિ.', price: '₹2,400/ક્વિ.', status: 'active', views: 89, category: '🌾' },
  { id: '3', title: 'Steel Trolley 5 Ton', price: '₹95,000', status: 'sold', views: 345, category: '🚛' },
];

// ─── My Posts preview ────────────────────────────────────────────────────
const MY_POSTS = [
  { id: '1', title: 'મગફળીમાં આ રોગ શું છે?', likes: 15, comments: 8, timeAgo: '2 દિ.' },
  { id: '2', title: 'ઘઉં માટે શ્રેષ્ઠ ખાતર', likes: 23, comments: 12, timeAgo: '5 દિ.' },
];

// ─── Menu items ───────────────────────────────────────────────────────────
const MENU_SECTIONS = [
  {
    title: 'ખેત સેવાઓ',
    items: [
      { icon: '🌦️', label: 'હવામાન', sub: 'Live forecast', screen: 'Weather', color: '#3B82F6' },
      { icon: '🤖', label: 'AI ખેત સલાહ', sub: 'Smart farming', screen: 'AIAdvice', color: '#8B5CF6' },
      { icon: '📊', label: 'ભાવ માહિતી', sub: 'Mandi rates', screen: 'Prices', color: '#F59E0B' },
      { icon: '💊', label: 'રોગ-કીટક', sub: 'Scan & detect', screen: 'Disease', color: '#EF4444' },
    ],
  },
  {
    title: 'Account',
    items: [
      { icon: '✏️', label: 'Profile Edit', sub: 'Update info', screen: 'EditProfile', color: '#10B981' },
      { icon: '🔔', label: 'Notification', sub: 'Alerts & updates', screen: 'Notifications', color: '#F97316' },
      { icon: '🔒', label: 'Privacy', sub: 'Security settings', screen: 'Privacy', color: '#6366F1' },
      { icon: '🌐', label: 'ભાષા', sub: 'Language / ભાષા', screen: 'Language', color: '#14B8A6' },
    ],
  },
  {
    title: 'Help & Support',
    items: [
      { icon: '❓', label: 'Help Center', sub: 'FAQ & guides', screen: 'Help', color: '#64748B' },
      { icon: '📞', label: 'Contact Us', sub: 'Helpline 24/7', screen: 'Contact', color: '#22C55E' },
      { icon: '⭐', label: 'Rate App', sub: 'Feedback', screen: 'Rate', color: '#EAB308' },
      { icon: '📤', label: 'Share App', sub: 'Invite friends', screen: 'Share', color: '#EC4899' },
    ],
  },
];

// ═══════════════════════════════════════════════════════════════════════════
//  MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════════════
const Profile = () => {
  const navigation = useNavigation();
  const scrollY = useRef(new Animated.Value(0)).current;
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState('listings'); // 'listings' | 'posts'

  // Header parallax
  const headerTranslate = scrollY.interpolate({
    inputRange: [0, 160],
    outputRange: [0, -60],
    extrapolate: 'clamp',
  });
  const avatarScale = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [1, 0.6],
    extrapolate: 'clamp',
  });
  const avatarY = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [0, -20],
    extrapolate: 'clamp',
  });
  const headerOpacity = scrollY.interpolate({
    inputRange: [80, 160],
    outputRange: [1, 0.85],
    extrapolate: 'clamp',
  });

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'શું તમે logout કરવા માંગો છો?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => {} },
      ]
    );
  };

  return (
    <View style={S.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      {/* ══════════════════════════════════════════
          HERO HEADER — parallax
      ══════════════════════════════════════════ */}
      <Animated.View style={[S.heroWrap, { transform: [{ translateY: headerTranslate }], opacity: headerOpacity }]}>
        {/* Rich earthy gradient */}
        <LinearGradient
          colors={['#1a3a1a', '#2d5a1b', '#4a7c2a', '#5d8f34']}
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />

        {/* Wheat field texture circles */}
        <View style={S.heroOrb1} />
        <View style={S.heroOrb2} />
        <View style={S.heroOrb3} />

        {/* Decorative wheat stalks */}
        <Text style={S.heroBgEmoji1}>🌾</Text>
        <Text style={S.heroBgEmoji2}>🌿</Text>
        <Text style={S.heroBgEmoji3}>🌱</Text>

        {/* Settings button top-right */}
        <TouchableOpacity style={S.settingsBtn}>
          <View style={S.settingsBtnGlass}>
            <Text style={S.settingsBtnIcon}>⚙️</Text>
          </View>
        </TouchableOpacity>

        {/* ─ Avatar Section ─ */}
        <Animated.View style={[S.avatarSection, { transform: [{ scale: avatarScale }, { translateY: avatarY }] }]}>
          {/* Avatar ring */}
          <View style={S.avatarRing}>
            <LinearGradient
              colors={['#f7971e', '#ffd200', '#f7971e']}
              style={S.avatarRingGrad}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            >
              <View style={S.avatarInner}>
                <Text style={S.avatarEmoji}>{USER.avatar}</Text>
              </View>
            </LinearGradient>
          </View>

          {/* Verified badge */}
          {USER.verified && (
            <View style={S.verifiedBadge}>
              <Text style={S.verifiedBadgeText}>✓</Text>
            </View>
          )}
        </Animated.View>

        {/* ─ Name & Info ─ */}
        <Text style={S.heroName}>{USER.name}</Text>
        <Text style={S.heroSub}>{USER.subtitle}</Text>

        {/* Rating */}
        <View style={S.ratingRow}>
          <Text style={S.ratingStar}>⭐</Text>
          <Text style={S.ratingNum}>{USER.rating}</Text>
          <Text style={S.ratingTotal}>({USER.totalRatings} ratings)</Text>
          <View style={S.ratingDot} />
          <Text style={S.memberSince}>Since {USER.memberSince}</Text>
        </View>

        {/* Location chips */}
        <View style={S.chipRow}>
          <View style={S.infoChip}>
            <Text style={S.infoChipIcon}>📍</Text>
            <Text style={S.infoChipText}>{USER.location}</Text>
          </View>
          <View style={S.infoChip}>
            <Text style={S.infoChipIcon}>📱</Text>
            <Text style={S.infoChipText}>{USER.phone}</Text>
          </View>
        </View>

        {/* Bottom wave */}
        <View style={S.heroWave} />
      </Animated.View>

      {/* ══════════════════════════════════════════
          SCROLLABLE CONTENT
      ══════════════════════════════════════════ */}
      <Animated.ScrollView
        style={S.scrollView}
        contentContainerStyle={S.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        {/* Spacer for hero */}
        <View style={{ height: 340 }} />

        {/* ── STATS ROW ── */}
        <View style={S.statsCard}>
          {STATS.map((stat, i) => (
            <React.Fragment key={stat.label}>
              <View style={S.statItem}>
                <Text style={S.statIcon}>{stat.icon}</Text>
                <Text style={[S.statValue, { color: stat.color }]}>{stat.value}</Text>
                <Text style={S.statLabel}>{stat.label}</Text>
              </View>
              {i < STATS.length - 1 && <View style={S.statDivider} />}
            </React.Fragment>
          ))}
        </View>

        {/* ── BIO & FARM INFO ── */}
        <View style={S.section}>
          <View style={S.sectionHeader}>
            <Text style={S.sectionHeaderIcon}>🌱</Text>
            <Text style={S.sectionTitle}>ખેત વિગત</Text>
          </View>

          {/* Bio */}
          <View style={S.bioBox}>
            <Text style={S.bioText}>{USER.bio}</Text>
          </View>

          {/* Farm chips */}
          <View style={S.farmGrid}>
            <View style={S.farmItem}>
              <LinearGradient colors={['#2d5a1b','#4a7c2a']} style={S.farmItemGrad}>
                <Text style={S.farmItemIcon}>🗺️</Text>
                <Text style={S.farmItemValue}>{USER.land}</Text>
                <Text style={S.farmItemLabel}>જમીન</Text>
              </LinearGradient>
            </View>
            <View style={S.farmItem}>
              <LinearGradient colors={['#7a3b00','#b85c00']} style={S.farmItemGrad}>
                <Text style={S.farmItemIcon}>📍</Text>
                <Text style={S.farmItemValue}>{USER.taluka}</Text>
                <Text style={S.farmItemLabel}>તાલુકો</Text>
              </LinearGradient>
            </View>
            <View style={S.farmItem}>
              <LinearGradient colors={['#1a4a6b','#2980B9']} style={S.farmItemGrad}>
                <Text style={S.farmItemIcon}>🏛️</Text>
                <Text style={S.farmItemValue}>{USER.district}</Text>
                <Text style={S.farmItemLabel}>જિલ્લો</Text>
              </LinearGradient>
            </View>
          </View>

          {/* Crop tags */}
          <Text style={S.cropTagsTitle}>🌾 મારા પાક</Text>
          <View style={S.cropTagsRow}>
            {USER.crops.map(crop => (
              <View key={crop} style={S.cropTag}>
                <Text style={S.cropTagText}>{crop}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ── MY ACTIVITY TABS ── */}
        <View style={S.section}>
          <View style={S.tabBar}>
            <TouchableOpacity
              style={[S.tab, activeTab === 'listings' && S.tabActive]}
              onPress={() => setActiveTab('listings')}
            >
              <Text style={[S.tabText, activeTab === 'listings' && S.tabTextActive]}>
                📢 મારી જાહેરાત
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[S.tab, activeTab === 'posts' && S.tabActive]}
              onPress={() => setActiveTab('posts')}
            >
              <Text style={[S.tabText, activeTab === 'posts' && S.tabTextActive]}>
                💬 Posts
              </Text>
            </TouchableOpacity>
          </View>

          {activeTab === 'listings' && (
            <View style={S.tabContent}>
              {MY_LISTINGS.map(item => (
                <TouchableOpacity key={item.id} style={S.listingRow} activeOpacity={0.85}>
                  <View style={S.listingIconBox}>
                    <Text style={S.listingCatIcon}>{item.category}</Text>
                  </View>
                  <View style={S.listingInfo}>
                    <Text style={S.listingTitle} numberOfLines={1}>{item.title}</Text>
                    <View style={S.listingMeta}>
                      <Text style={S.listingPrice}>{item.price}</Text>
                      <Text style={S.listingViews}>👁 {item.views}</Text>
                    </View>
                  </View>
                  <View style={[S.listingStatus, { backgroundColor: item.status === 'active' ? '#DCFCE7' : '#FEE2E2' }]}>
                    <Text style={[S.listingStatusText, { color: item.status === 'active' ? '#16A34A' : '#DC2626' }]}>
                      {item.status === 'active' ? '● Active' : '✓ Sold'}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={S.seeAllBtn}>
                <Text style={S.seeAllText}>બધી જાહેરાત જુઓ →</Text>
              </TouchableOpacity>
            </View>
          )}

          {activeTab === 'posts' && (
            <View style={S.tabContent}>
              {MY_POSTS.map(item => (
                <TouchableOpacity key={item.id} style={S.postRow} activeOpacity={0.85}>
                  <View style={S.postDot} />
                  <View style={S.postInfo}>
                    <Text style={S.postTitle}>{item.title}</Text>
                    <View style={S.postMeta}>
                      <Text style={S.postStat}>❤️ {item.likes}</Text>
                      <Text style={S.postStat}>💬 {item.comments}</Text>
                      <Text style={S.postTime}>{item.timeAgo} પહેલાં</Text>
                    </View>
                  </View>
                  <Text style={S.postArrow}>›</Text>
                </TouchableOpacity>
              ))}
              <TouchableOpacity style={S.seeAllBtn}>
                <Text style={S.seeAllText}>બધા Posts જુઓ →</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* ── QUICK NOTIFICATION TOGGLE ── */}
        <View style={S.notifCard}>
          <View style={S.notifLeft}>
            <View style={S.notifIconBox}>
              <Text style={S.notifIconText}>🔔</Text>
            </View>
            <View>
              <Text style={S.notifTitle}>Notification</Text>
              <Text style={S.notifSub}>ભાવ, હવામાન, alerts</Text>
            </View>
          </View>
          <Switch
            value={notifEnabled}
            onValueChange={setNotifEnabled}
            trackColor={{ false: '#CBD5E1', true: '#4a7c2a' }}
            thumbColor={notifEnabled ? '#ffd200' : '#94A3B8'}
          />
        </View>

        {/* ── MENU SECTIONS ── */}
        {MENU_SECTIONS.map((section) => (
          <View key={section.title} style={S.section}>
            <Text style={S.menuSectionTitle}>{section.title}</Text>
            <View style={S.menuCard}>
              {section.items.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <TouchableOpacity
                    style={S.menuRow}
                    activeOpacity={0.75}
                    onPress={() => navigation.navigate(item.screen)}
                  >
                    <View style={[S.menuIconBox, { backgroundColor: item.color + '18' }]}>
                      <Text style={S.menuIcon}>{item.icon}</Text>
                    </View>
                    <View style={S.menuText}>
                      <Text style={S.menuLabel}>{item.label}</Text>
                      <Text style={S.menuSub}>{item.sub}</Text>
                    </View>
                    <Text style={[S.menuArrow, { color: item.color }]}>›</Text>
                  </TouchableOpacity>
                  {idx < section.items.length - 1 && <View style={S.menuDivider} />}
                </React.Fragment>
              ))}
            </View>
          </View>
        ))}

        {/* ── APP VERSION + LOGOUT ── */}
        <View style={S.bottomSection}>
          <View style={S.appInfoRow}>
            <Text style={S.appLogo}>🌾</Text>
            <View>
              <Text style={S.appName}>ખેડૂત મિત્ર</Text>
              <Text style={S.appVersion}>Version 2.1.0 • Made for farmers 🇮🇳</Text>
            </View>
          </View>

          <TouchableOpacity style={S.logoutBtn} onPress={handleLogout} activeOpacity={0.85}>
            <LinearGradient
              colors={['#7f1d1d', '#dc2626']}
              style={S.logoutGrad}
              start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
            >
              <Text style={S.logoutIcon}>🚪</Text>
              <Text style={S.logoutText}>Logout</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={{ height: 110 }} />
      </Animated.ScrollView>
    </View>
  );
};

// ═══════════════════════════════════════════════════════════════════════════
//  STYLES
// ═══════════════════════════════════════════════════════════════════════════
const S = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F5F3EE' },

  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 20 },

  // ── HERO ──────────────────────────────────────────────────────────────────
  heroWrap: {
    position: 'absolute', top: 0, left: 0, right: 0,
    height: 360,
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 54 : 40,
    zIndex: 10,
    overflow: 'hidden',
  },
  heroOrb1: { position: 'absolute', width: 220, height: 220, borderRadius: 110, backgroundColor: 'rgba(255,255,255,0.06)', top: -60, right: -50 },
  heroOrb2: { position: 'absolute', width: 140, height: 140, borderRadius: 70, backgroundColor: 'rgba(255,210,0,0.1)', bottom: 40, left: -30 },
  heroOrb3: { position: 'absolute', width: 90, height: 90, borderRadius: 45, backgroundColor: 'rgba(255,255,255,0.05)', top: 80, left: width * 0.3 },

  heroBgEmoji1: { position: 'absolute', fontSize: 80, opacity: 0.07, top: 20, left: -10, transform: [{ rotate: '-15deg' }] },
  heroBgEmoji2: { position: 'absolute', fontSize: 60, opacity: 0.07, bottom: 60, right: 10, transform: [{ rotate: '20deg' }] },
  heroBgEmoji3: { position: 'absolute', fontSize: 50, opacity: 0.07, top: 100, right: width * 0.25, transform: [{ rotate: '10deg' }] },

  settingsBtn: { position: 'absolute', top: Platform.OS === 'ios' ? 54 : 40, right: 20 },
  settingsBtnGlass: { width: 42, height: 42, borderRadius: 21, backgroundColor: 'rgba(255,255,255,0.15)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  settingsBtnIcon: { fontSize: 20 },

  avatarSection: { position: 'relative', marginTop: 4, marginBottom: 12 },
  avatarRing: { width: 106, height: 106, borderRadius: 53, padding: 3, shadowColor: '#ffd200', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.6, shadowRadius: 12, elevation: 10 },
  avatarRingGrad: { width: '100%', height: '100%', borderRadius: 50, padding: 3 },
  avatarInner: { flex: 1, borderRadius: 48, backgroundColor: '#1a3a1a', justifyContent: 'center', alignItems: 'center' },
  avatarEmoji: { fontSize: 52 },

  verifiedBadge: { position: 'absolute', bottom: 4, right: 0, width: 26, height: 26, borderRadius: 13, backgroundColor: '#22C55E', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#FFF' },
  verifiedBadgeText: { fontSize: 13, color: '#FFF', fontWeight: '900' },

  heroName: { fontSize: 26, fontWeight: '900', color: '#FFF', letterSpacing: 0.3, textShadowColor: 'rgba(0,0,0,0.4)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8 },
  heroSub: { fontSize: 14, color: 'rgba(255,255,255,0.75)', fontWeight: '600', marginTop: 3, marginBottom: 8 },

  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 10 },
  ratingStar: { fontSize: 14 },
  ratingNum: { fontSize: 15, fontWeight: '800', color: '#ffd200' },
  ratingTotal: { fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: '600' },
  ratingDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.35)' },
  memberSince: { fontSize: 12, color: 'rgba(255,255,255,0.6)', fontWeight: '600' },

  chipRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', justifyContent: 'center', paddingHorizontal: 16 },
  infoChip: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: 'rgba(255,255,255,0.13)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  infoChipIcon: { fontSize: 13 },
  infoChipText: { fontSize: 12, color: 'rgba(255,255,255,0.9)', fontWeight: '600' },

  heroWave: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 28, backgroundColor: '#F5F3EE', borderTopLeftRadius: 28, borderTopRightRadius: 28 },

  // ── STATS CARD ────────────────────────────────────────────────────────────
  statsCard: {
    flexDirection: 'row',
     alignItems: 'center',
     top:scale(15),
     marginVertical: scale(10),
    backgroundColor: '#FFF',
    marginHorizontal: 16, borderRadius: 20,
    paddingVertical: 16, paddingHorizontal: 8,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 4,
    borderWidth: 1, borderColor: 'rgba(0,0,0,0.04)',
  },
  statItem: { flex: 1, alignItems: 'center' },
  statIcon: { fontSize: 22, marginBottom: 4 },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 11, color: '#94A3B8', fontWeight: '600', marginTop: 1 },
  statDivider: { width: 1, height: 40, backgroundColor: '#F1F5F9' },

  // ── SECTION ───────────────────────────────────────────────────────────────
  section: { marginHorizontal: 16, marginTop: 20 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  sectionHeaderIcon: { fontSize: 20 },
  sectionTitle: { fontSize: 17, fontWeight: '800', color: '#1E293B' },

  // ── BIO BOX ───────────────────────────────────────────────────────────────
  bioBox: {
    backgroundColor: '#FFF',
    borderRadius: 16, padding: 14, marginBottom: 12,
    borderLeftWidth: 4, borderLeftColor: '#4a7c2a',
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2,
  },
  bioText: { fontSize: 14, color: '#475569', lineHeight: 22, fontStyle: 'italic' },

  // ── FARM GRID ─────────────────────────────────────────────────────────────
  farmGrid: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  farmItem: { flex: 1, borderRadius: 16, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.15, shadowRadius: 8, elevation: 4 },
  farmItemGrad: { paddingVertical: 14, paddingHorizontal: 10, alignItems: 'center' },
  farmItemIcon: { fontSize: 22, marginBottom: 4 },
  farmItemValue: { fontSize: 14, fontWeight: '900', color: '#FFF' },
  farmItemLabel: { fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: '700', marginTop: 2 },

  // ── CROP TAGS ─────────────────────────────────────────────────────────────
  cropTagsTitle: { fontSize: 14, fontWeight: '700', color: '#475569', marginBottom: 8 },
  cropTagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cropTag: { backgroundColor: '#ECFDF5', borderWidth: 1.5, borderColor: '#4a7c2a', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  cropTagText: { fontSize: 13, color: '#166534', fontWeight: '700' },

  // ── TABS ──────────────────────────────────────────────────────────────────
  tabBar: { flexDirection: 'row', backgroundColor: '#F1F5F9', borderRadius: 14, padding: 4, marginBottom: 12 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  tabActive: { backgroundColor: '#FFF', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  tabText: { fontSize: 13, color: '#94A3B8', fontWeight: '700' },
  tabTextActive: { color: '#1E293B' },

  tabContent: { backgroundColor: '#FFF', borderRadius: 16, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },

  // Listing row
  listingRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  listingIconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  listingCatIcon: { fontSize: 22 },
  listingInfo: { flex: 1 },
  listingTitle: { fontSize: 14, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
  listingMeta: { flexDirection: 'row', gap: 10 },
  listingPrice: { fontSize: 13, fontWeight: '800', color: '#2d5a1b' },
  listingViews: { fontSize: 12, color: '#94A3B8', fontWeight: '600' },
  listingStatus: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  listingStatusText: { fontSize: 11, fontWeight: '800' },

  // Post row
  postRow: { flexDirection: 'row', alignItems: 'center', padding: 14, gap: 12 },
  postDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#4a7c2a' },
  postInfo: { flex: 1 },
  postTitle: { fontSize: 14, fontWeight: '700', color: '#1E293B', marginBottom: 5 },
  postMeta: { flexDirection: 'row', gap: 10 },
  postStat: { fontSize: 12, color: '#64748B', fontWeight: '600' },
  postTime: { fontSize: 12, color: '#94A3B8', fontWeight: '600', marginLeft: 'auto' },
  postArrow: { fontSize: 24, color: '#CBD5E1', fontWeight: '300' },

  seeAllBtn: { padding: 12, alignItems: 'center', borderTopWidth: 1, borderTopColor: '#F1F5F9' },
  seeAllText: { fontSize: 14, color: '#4a7c2a', fontWeight: '700' },

  // ── NOTIFICATION CARD ─────────────────────────────────────────────────────
  notifCard: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#FFF', marginHorizontal: 16, marginTop: 16,
    borderRadius: 18, paddingVertical: 14, paddingHorizontal: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  notifLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  notifIconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#FEF9EE', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#FDE68A' },
  notifIconText: { fontSize: 22 },
  notifTitle: { fontSize: 15, fontWeight: '700', color: '#1E293B' },
  notifSub: { fontSize: 12, color: '#94A3B8', fontWeight: '600', marginTop: 1 },

  // ── MENU ──────────────────────────────────────────────────────────────────
  menuSectionTitle: { fontSize: 12, fontWeight: '800', color: '#94A3B8', letterSpacing: 1.2, marginBottom: 8, marginLeft: 4 },
  menuCard: { backgroundColor: '#FFF', borderRadius: 18, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2 },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 13, gap: 14 },
  menuIconBox: { width: 42, height: 42, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  menuIcon: { fontSize: 22 },
  menuText: { flex: 1 },
  menuLabel: { fontSize: 15, fontWeight: '700', color: '#1E293B' },
  menuSub: { fontSize: 12, color: '#94A3B8', fontWeight: '600', marginTop: 1 },
  menuArrow: { fontSize: 22, fontWeight: '300' },
  menuDivider: { height: 1, backgroundColor: '#F8FAFC', marginLeft: 72 },

  // ── BOTTOM ────────────────────────────────────────────────────────────────
  bottomSection: { marginHorizontal: 16, marginTop: 20, gap: 16 },
  appInfoRow: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: '#FFF', borderRadius: 18, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  appLogo: { fontSize: 40 },
  appName: { fontSize: 16, fontWeight: '900', color: '#1E293B' },
  appVersion: { fontSize: 12, color: '#94A3B8', fontWeight: '600', marginTop: 2 },

  logoutBtn: { borderRadius: 18, overflow: 'hidden', shadowColor: '#dc2626', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10, elevation: 6 },
  logoutGrad: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 16, gap: 10 },
  logoutIcon: { fontSize: 20 },
  logoutText: { fontSize: 16, fontWeight: '800', color: '#FFF', letterSpacing: 0.5 },
});

export default Profile;
