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
import CustomPopup from "../../components/CustomPopup/CustomPopup";
import COLORS from "../../theme/Colors";
import { moderateScale, scale, verticalScale } from "../../utils/Scalling";
import GradientStatusBar from "../../components/StatusBar/GradientStatusBar";
import { useLanguage } from "../../context/LanguageContext";
import OtpInput from "../../components/AppInput/OtpInput";

const { height } = Dimensions.get("window");

type PopupType = 'error' | 'success' | 'info' | 'warning';

export default function ForgotPassword({ navigation }) {
    const [step, setStep] = useState<number>(0);
    const [mobile, setMobile] = useState<string>("");
    const [otp, setOtp] = useState<string>("");
    const [otpError, setOtpError] = useState<boolean>(false);

    const [password, setPassword] = useState<string>("");
    const [confirmPassword, setConfirmPassword] = useState<string>("");
    const [popup, setPopup] = useState<{ visible: boolean; type: PopupType | undefined; message: string }>({ visible: false, type: undefined, message: '' });
    const { strings } = useLanguage();

    const handleSendOTP = () => {
        if (!mobile.trim() || mobile.length !== 10) {
            setPopup({ visible: true, type: 'error', message: strings.mobile_required });
            return;
        }
        setPopup({ visible: true, type: 'success', message: 'OTP sent to your mobile number' });
        setStep(1);
        setOtp('');
    };

    const handleVerifyOTP = () => {
        if (!otp.trim() || otp.length < 6) {
            setOtpError(true);
            setTimeout(() => setOtpError(false), 600);
            setPopup({ visible: true, type: 'error', message: 'Please enter complete 6-digit OTP' });
            return;
        }
        setOtpError(false);
        setPopup({ visible: true, type: 'success', message: 'OTP verified' });
        setStep(2);
    };

    const handleResetPassword = () => {
        if (!password.trim()) {
            setPopup({ visible: true, type: 'error', message: strings.password_required });
            return;
        }
        if (password !== confirmPassword) {
            setPopup({ visible: true, type: 'error', message: 'Passwords do not match' });
            return;
        }
        setPopup({ visible: true, type: 'success', message: 'Password reset successfully' });
        navigation.navigate('Login');
    };

    const handleResendOTP = () => {
        setOtp('');
        setPopup({ visible: true, type: 'success', message: 'OTP resent to your mobile number' });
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
                        <Text style={styles.loginTitle}>{strings.forgot_password || "Forgot Password"}</Text>
                        <Text style={styles.loginSub}>
                            {strings.forgot_password_subtitle || "Enter your mobile number to reset password"}
                        </Text>

                        {step === 0 && (
                            <>
                                <AppInput
                                 title={strings.mobile_number}
                                 placeholder={strings.enter_mobile}
                                 value={mobile}
                                 onChangeText={setMobile}
                                 keyboardType="number-pad"
                                 icon="phone"
                                 maxLength={10}
                                />
                                <AppButton title={strings.send_otp || "Send OTP"} onPress={handleSendOTP} />
                            </>
                        )}

                        {step === 1 && (
                            <>
                                <Text style={styles.otpLabel}>
                                    {strings.otp_sent_to || "OTP sent to"}{' '}
                                    <Text style={styles.otpMobile}>+91 {mobile}</Text>
                                </Text>
                                <OtpInput
                                    otp={otp.split('').slice(0, 6).concat(Array(Math.max(0, 6 - otp.length)).fill(''))}
                                    setOtp={(nextOtp) => setOtp(nextOtp.join(''))}
                                    length={6}
                                    value={otp}
                                    onChange={setOtp}
                                    error={otpError}
                                />

                                <View style={styles.resendRow}>
                                    <Text style={styles.resendText}>
                                        {strings.didnt_receive || "Didn't receive OTP? "}
                                    </Text>
                                    <TouchableOpacity onPress={handleResendOTP}>
                                        <Text style={styles.resendLink}>
                                            {strings.resend || "Resend"}
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                <AppButton
                                    title={strings.verify_otp || "Verify OTP"}
                                    onPress={handleVerifyOTP}
                                />
                            </>
                        )}

                        {step === 2 && (
                            <>
                                <AppInput
                                    title={strings.new_password || "New Password"}
                                    placeholder={strings.enter_password}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                    icon="lock"
                                    isPassword
                                />

                                <AppInput
                                    title={strings.confirm_password || "Confirm Password"}
                                    placeholder={strings.enter_confirm_password || "Enter Confirm Password"}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry
                                    icon="lock"
                                    isPassword
                                />
                                <AppButton title={strings.reset_password || "Reset Password"} onPress={handleResetPassword} />
                            </>
                        )}

                        <View style={styles.signupWrap}>
                            <Text style={styles.signupText}>
                                {strings.remember_password || "Remember your password?"}
                            </Text>
                            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                <Text style={styles.signupLink}>{strings.login_link}</Text>
                            </TouchableOpacity>
                        </View>

                        <View style={styles.spacer} />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <CustomPopup
                visible={popup.visible}
                type={popup.type}
                message={popup.message}
                onClose={() => setPopup({ visible: false, type: undefined, message: '' })}
            />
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
        color: COLORS.white,
    },
    // Styles mein yeh add karo
    otpLabel: {
        fontSize: scale(13),
        color: COLORS.grey,
        textAlign: 'center',
        marginBottom: verticalScale(6),
    },
    otpMobile: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    otpHint: {
        fontSize: scale(13),
        textAlign: 'center',
        color: COLORS.grey,
        marginBottom: verticalScale(16),
    },
    resendRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: verticalScale(12),
        marginBottom: verticalScale(8),
    },
    resendText: {
        fontSize: scale(13),
        color: COLORS.grey,
    },
    resendLink: {
        fontSize: scale(13),
        color: COLORS.primary,
        fontWeight: '600',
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