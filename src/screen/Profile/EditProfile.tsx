import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Dimensions,
  Alert,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import AppInput from "../../components/AppInput/AppInput";
import AppButton from "../../components/AppButton/AppButton";
import COLORS from "../../theme/Colors";
import { moderateScale, scale, verticalScale } from "../../utils/Scalling";
import GradientStatusBar from "../../components/StatusBar/GradientStatusBar";
import { useLanguage } from "../../context/LanguageContext";

const { height } = Dimensions.get("window");

export default function EditProfile({ navigation }) {
  const [mobile, setMobile] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const { strings } = useLanguage();

  const handleUpdate = () => {
  navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <GradientStatusBar />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          bounces={false}
          showsVerticalScrollIndicator={false}
          scrollEnabled={height > 670}
        >
          <LinearGradient
            colors={["#3E8E2E", "#6FBF44", "#A8D96F"]}
            style={styles.header}
          >
            <View style={styles.circleSmall} />
            <View style={styles.circleBig} />

            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation?.goBack()}
              activeOpacity={0.8}
            >
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>

            <View style={styles.avatarWrapper}>
              <View style={styles.avatarRing}>
                <View style={styles.avatarInner}>
                  <Text style={styles.avatarEmoji}>👨‍🌾</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.editBadge}
                activeOpacity={0.85}
                onPress={() =>
                  Alert.alert(
                    "Change Photo",
                    "Choose an option",
                    [
                      { text: "Camera", onPress: () => {} },
                      { text: "Gallery", onPress: () => {} },
                      { text: "Cancel", style: "cancel" },
                    ]
                  )
                }
              >
                <Text style={styles.editBadgeIcon}>✏️</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.profileName}>Kishan Patel</Text>
            <Text style={styles.profileTag}>{strings.memberTag}</Text>
          </LinearGradient>

          <View style={styles.card}>
            <Text style={styles.loginTitle}>{strings.editProfile}</Text>
            <Text style={styles.loginSub}>{strings.updateAccountInfo}</Text>

            <AppInput
              title={strings.username}
              placeholder={strings.enterUsername}
              value={username}
              onChangeText={setUsername}
              icon="account"
            />

            <AppInput
              title={strings.mobileNumber}
              placeholder={strings.enterMobileNumber}
              value={mobile}
              onChangeText={setMobile}
              keyboardType="number-pad"
              icon="phone"
            />

            <AppInput
              title={strings.email}
              placeholder={strings.enterEmail}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              icon="email"
            />

            <AppButton title={strings.updateProfile} onPress={handleUpdate} />

            <View style={styles.spacer} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "flex-start",
  },

  // ── Header ──
  header: {
    height: verticalScale(240),
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: moderateScale(30),
    borderBottomRightRadius: moderateScale(30),
    overflow: "hidden",
    paddingBottom: verticalScale(10),
  },

  circleSmall: {
    position: "absolute",
    width: scale(80),
    height: scale(80),
    borderRadius: moderateScale(45),
    backgroundColor: "rgba(255,255,255,0.25)",
    top: -20,
    left: -20,
  },

  circleBig: {
    position: "absolute",
    width: scale(135),
    height: scale(135),
    borderRadius: moderateScale(75),
    backgroundColor: "rgba(255,255,255,0.18)",
    bottom: -40,
    right: -40,
  },

  // ── Back button ──
  backBtn: {
    position: "absolute",
    top: Platform.OS === "ios" ? verticalScale(12) : verticalScale(14),
    left: moderateScale(16),
    backgroundColor: "rgba(255,255,255,0.28)",
    width: scale(38),
    height: scale(38),
    borderRadius: moderateScale(19),
    justifyContent: "center",
    alignItems: "center",
  },

  backArrow: {
    color: COLORS.white,
    fontSize: scale(20),
    fontWeight: "bold",
    marginTop: -2,
  },

  // ── Avatar ──
  avatarWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(10),
  },

  avatarRing: {
    width: scale(96),
    height: scale(96),
    borderRadius: scale(48),
    backgroundColor: "rgba(255,255,255,0.35)",
    justifyContent: "center",
    alignItems: "center",
    padding: 3,
  },

  avatarInner: {
    width: scale(88),
    height: scale(88),
    borderRadius: scale(44),
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  avatarEmoji: {
    fontSize: scale(44),
  },

  // ── Edit badge ──
  editBadge: {
    position: "absolute",
    bottom: 8,
    right: -2,
    backgroundColor: COLORS.primary,
    width: scale(28),
    height: scale(28),
    borderRadius: scale(14),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2.5,
    borderColor: COLORS.white,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  editBadgeIcon: {
    fontSize: scale(12),
  },

  profileName: {
    fontSize: scale(18),
    fontWeight: "700",
    color: COLORS.white,
    letterSpacing: 0.3,
  },

  profileTag: {
    fontSize: scale(12),
    color: "#E8F5E9",
    marginTop: verticalScale(3),
    fontWeight: "400",
  },

  // ── Card (same as Login) ──
  card: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop: verticalScale(-45),
    borderTopLeftRadius: moderateScale(30),
    borderTopRightRadius: moderateScale(30),
    paddingHorizontal: moderateScale(22),
    paddingTop: moderateScale(24),
    paddingBottom: moderateScale(22),
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },

  loginTitle: {
    fontSize: scale(24),
    fontWeight: "700",
    textAlign: "center",
    marginBottom: verticalScale(4),
    color: COLORS.text,
  },

  loginSub: {
    fontSize: scale(14),
    color: COLORS.grey,
    textAlign: "center",
    marginBottom: verticalScale(28),
  },

  spacer: {
    height: verticalScale(20),
  },
});
