import React, { useState, useMemo } from "react";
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
import UserTypeDropdown from "../../components/UserTypeDropdown/UserTypeDropdown";
import CustomDropdown from "../../components/CustomDropdown/CustomDropdown";
import COLORS from "../../theme/Colors";
import { moderateScale, scale, verticalScale } from "../../utils/Scalling";
import GradientStatusBar from "../../components/StatusBar/GradientStatusBar";
import { useLanguage } from "../../context/LanguageContext";
import { state } from "../../utils/StateData";

const { height } = Dimensions.get("window");

export default function Register({ navigation }) {
  const [username, setUsername] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const { strings } = useLanguage();

  const citiesData = useMemo(() => {
    const selectedStateData = state.find(s => s.isoCode === selectedState);
    if (selectedStateData) {
      return selectedStateData.cities.map(city => ({
        id: city,
        name: city
      }));
    }
    return [];
  }, [selectedState]);

  const statesData = state.map(s => ({
    id: s.isoCode,
    name: s.name
  }));

  const handleSignUp = () => {
    if (!username.trim()) {
      alert(strings.username_required);
      return;
    }
    if (!mobile.trim()) {
      alert(strings.mobile_required);
      return;
    }
    if (!password.trim()) {
      alert(strings.password_required);
      return;
    }
    if (!selectedState) {
      alert("Please select a state");
      return;
    }
    if (!selectedCity) {
      alert("Please select a city");
      return;
    }
   
    navigation.navigate('BottomTab');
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
          scrollEnabled={height > 800}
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
            <Text style={styles.loginTitle}>{strings.register_title}</Text>

            <AppInput
              title={strings.username}
              placeholder={strings.enter_username}
              value={username}
              onChangeText={setUsername}
              icon="account"
            />

            <AppInput
              title={strings.mobile_number}
              placeholder={strings.enter_mobile}
              value={mobile}
              onChangeText={setMobile}
              keyboardType="number-pad"
              icon="phone"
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

            {/* <CustomDropdown
              title="State"
              placeholder="Select your state"
              data={statesData}
              value={selectedState}
              onSelect={(stateCode) => {
                setSelectedState(stateCode);
                setSelectedCity(null); 
              }}
              displayKey="name"
              valueKey="id"
            /> */}

            {/* <CustomDropdown
              title="City"
              placeholder="Select your city"
              data={citiesData}
              value={selectedCity}
              onSelect={setSelectedCity}
              displayKey="name"
              valueKey="id"
              disabled={!selectedState}
            /> */}

            <AppButton title={strings.register_button} onPress={handleSignUp} />

            <View style={styles.signupWrap}>
              <Text style={styles.signupText}>
                {strings.already_account}
              </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.signupLink}>{strings.login_link}</Text>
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
    height: verticalScale(200),
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: moderateScale(30),
    borderBottomRightRadius: moderateScale(30),
    overflow: "hidden",
  },

  appName: {
    fontSize: scale(34),
    fontWeight: "bold",
    color: "#fff",
  },

  subtitle: {
    fontSize: scale(15),
    color: "#E8F5E9",
    marginTop: verticalScale(6),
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
      width: scale(130),
    height: scale(130),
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
  },

  signupLink: {
    color: COLORS.primary,
    fontSize: scale(14),
    fontWeight: "600",
  },

  spacer: {
    height: verticalScale(20),
  },
});
