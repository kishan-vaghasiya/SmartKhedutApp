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
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import AppInput from "../../components/AppInput/AppInput";
import AppButton from "../../components/AppButton/AppButton";
import COLORS from "../../theme/Colors";
import { moderateScale, scale, verticalScale } from "../../utils/Scalling";
import GradientStatusBar from "../../components/StatusBar/GradientStatusBar";
import { useLanguage } from "../../context/LanguageContext";
import { FONTS } from "../../theme/Fonts";
import ApiService from '../../api/ApiService';
import { LOGIN } from '../../api/ApiEndpoints';
import ToastHelper from '../../components/Toast/ToastHelper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { height } = Dimensions.get("window");

export default function Login({ navigation, route }: any) {
  const [mobile, setMobile] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const { strings } = useLanguage();

  const [loading, setLoading] = useState<boolean>(false);

  React.useEffect(() => {
    if (route && route.params) {
      const { prefillMobile, prefillPassword, message } = route.params;
      if (prefillMobile) setMobile(prefillMobile);
      if (prefillPassword) setPassword(prefillPassword);
      if (message) {
        ToastHelper.showToast('success', message);
      }
    }
  }, [route]);


  const handleSignIn = () => {
    if (!mobile.trim()) {
      ToastHelper.showToast('error', strings.mobile_required);
      return;
    }
    if (!password.trim()) {
      ToastHelper.showToast('error', strings.password_required);
      return;
    }


    const payload = { mobile: mobile.trim(), password };
    setLoading(true);
    ApiService.post(LOGIN.url, payload)
      .then((response: any) => {
        setLoading(false);
        console.log('Login API response:', JSON.stringify(response, null, 2));
        if (response && response.token) {
          ApiService.setAuthToken(response.token);
          AsyncStorage.setItem('userToken', response.token).catch((e) => {
            console.error('Failed to save user token:', e);
          });
        }
        const successMsg = response?.message || strings.login_success || 'Login successful';
        ToastHelper.showToast('success', successMsg);
        setTimeout(() => {
          navigation.navigate('BottomTab');
        }, 900);
      })
      .catch((err) => {
        setLoading(false);
        console.log('Login API error:', err);
        const msg = err?.response?.message || err?.message || 'Something went wrong';
        ToastHelper.showToast('error', msg);
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <GradientStatusBar />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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

            <Text style={styles.appName}>Smart Khedut</Text>
            <Text style={styles.subtitle}>
              Digital Solution for Farmers
            </Text>
          </LinearGradient> 

          <View style={styles.card}>
            <Text style={styles.loginTitle}>{strings.login_title}</Text>
            <Text style={styles.loginSub}>
              {strings.login_subtitle}
            </Text>

            <AppInput
              title={strings.mobile_number}
              placeholder={strings.enter_mobile}
              value={mobile}
              onChangeText={setMobile}
              keyboardType="number-pad"
              icon="phone"
              maxLength={10}
            />

            <AppInput
              title={strings.password}
              placeholder={strings.enter_password}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              icon="lock"
              isPassword
            />

            <TouchableOpacity style={styles.forgotWrap} onPress={() => navigation.navigate('ForgotPassword')}>
              <Text style={styles.forgotText}>{strings.forgot_password}?</Text>
            </TouchableOpacity>

            <AppButton title={strings.login_button} onPress={handleSignIn} loading={loading} />
            {/* Toasts shown via `react-native-toast-message` helper; no inline popup component needed */}

            <View style={styles.signupWrap}>
              <Text style={styles.signupText}>
                {strings.no_account}
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.signupLink}>{strings.sign_up_link}</Text>
              </TouchableOpacity>
            </View>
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
    justifyContent: 'flex-start',
  },
  header: {
    height: verticalScale(220),
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: moderateScale(30),
    borderBottomRightRadius: moderateScale(30),
    overflow: "hidden",
  },
  appName: {
    fontSize: scale(34),
    // fontFamily: FONTS.extraBold,
    color:COLORS.white,
    fontWeight:'bold'
  },
  subtitle: {
    fontSize: scale(15),
    color: "#E8F5E9",
    marginTop: verticalScale(6),
    // fontFamily: FONTS.semiBold,
    fontWeight:'600'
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
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  loginTitle: {
    fontSize: scale(24),
    // fontFamily: FONTS.bold,
    textAlign: "center",
    marginBottom: verticalScale(4),
    color: COLORS.text,
    fontWeight:'bold'
  },
  loginSub: {
    fontSize: scale(14),
    color: COLORS.grey,
    textAlign: "center",
    marginBottom: verticalScale(28),
    // fontFamily: FONTS.semiBold,
    fontWeight:'600'
  },
  forgotWrap: {
    alignItems: "flex-end",
    marginBottom: verticalScale(12),
  },
  forgotText: {
    color: COLORS.primary,
    fontSize: scale(13),
    // fontFamily: FONTS.medium,
      fontWeight:'500'
  },
  signupWrap: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: verticalScale(24),
    flexWrap: "wrap",
  },
  signupText: {
    color: COLORS.grey,
    fontSize: scale(14),
    // fontFamily: FONTS.regular,
    fontWeight:'400'
  },
  signupLink: {
    color: COLORS.primary,
    fontSize: scale(14),
    // fontFamily: FONTS.bold,
    fontWeight:'bold'
  },
  spacer: {
    height: verticalScale(20),
  },
});
