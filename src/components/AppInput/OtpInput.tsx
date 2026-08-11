import React, { useRef } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import COLORS from '../../theme/Colors';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';

interface OtpInputProps {
  otp?: string[];
  setOtp?: (otp: string[]) => void;
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  error?: boolean;
}

const OtpInput = ({ otp, setOtp, value, onChange, length = 6 }: OtpInputProps) => {
  const otpArray = Array.isArray(otp)
    ? otp
    : value?.split('').slice(0, length) ?? Array(length).fill('');
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleOtpChange = (value: string, index: number) => {
    const nextOtp = [...otpArray];
    nextOtp[index] = value;
    const joined = nextOtp.join('');
    if (setOtp) setOtp(nextOtp);
    if (onChange) onChange(joined);
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number,
  ) => {
    if (e.nativeEvent.key === 'Backspace' && !otpArray[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.otpContainer}>
      {otpArray.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
            inputRefs.current[index] = ref;
          }}
          style={styles.otpInput}
          value={digit}
          onChangeText={(value) => handleOtpChange(value, index)}
          onKeyPress={(e) => handleKeyPress(e, index)}
          keyboardType="numeric"
          maxLength={1}
          selectTextOnFocus
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: verticalScale(30),
    width: '100%',
    marginTop: scale(25),
  },
  otpInput: {
    width: scale(45),
    height: scale(45),
    borderRadius: moderateScale(8),
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    fontSize: moderateScale(18),
    marginHorizontal: scale(5),
    backgroundColor: COLORS.white,
    textAlign: 'center',
  },
});

export default OtpInput;
