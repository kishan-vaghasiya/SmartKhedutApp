import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  KeyboardTypeOptions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import COLORS from '../../theme/Colors';
import { FONTS } from '../../theme/Fonts';

interface AppInputProps {
  title?: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  icon?: string;
  isPassword?: boolean;
  editable?: boolean;
  maxLength?: number;
}

export default function AppInput({
  title,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  icon,
  isPassword,
  editable = true,
  maxLength,
}: AppInputProps) {
  const [focused, setFocused] = useState<boolean>(false);
  const [isSecure, setIsSecure] = useState(secureTextEntry);

  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}

      <View
        style={[
          styles.inputWrapper,
          {
            borderColor: focused ? COLORS.primary : COLORS.border,
            backgroundColor: focused ? '#fafafa' : '#fff',
          },
        ]}
      >
        {icon && (
          <Icon
            name={icon}
            size={moderateScale(20)}
            color={focused ? COLORS.primary : COLORS.grey}
            style={styles.icon}
          />
        )}

        <TextInput
          placeholder={placeholder}
          placeholderTextColor={COLORS.placeholderColor}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={isPassword ? isSecure : secureTextEntry}
          keyboardType={keyboardType}
          style={styles.input}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          editable={editable}
          returnKeyType="next"
          selectionColor={COLORS.primary}
          maxLength={maxLength}
        />

        {isPassword && (
          <TouchableOpacity
            onPress={() => setIsSecure(!isSecure)}
            style={styles.eyeIcon}
          >
            <Icon
              name={isSecure ? 'eye-off' : 'eye'}
              size={moderateScale(20)}
              color={focused ? COLORS.primary : COLORS.grey}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: verticalScale(18),
  },

  title: {
    fontSize: moderateScale(15),
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: verticalScale(8),
    marginLeft: scale(2),
  },

  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: moderateScale(12),
    borderWidth: 1.5,
    paddingHorizontal: scale(14),
    height: verticalScale(48),
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },

  icon: {
    marginRight: scale(10),
  },

  eyeIcon: {
    padding: scale(6),
    marginLeft: scale(4),
  },

  input: {
    flex: 1,
    fontSize: moderateScale(15),
    color: COLORS.text,
    fontFamily: FONTS.regular,
    fontWeight: '400',
    paddingVertical: 0,
  },
});
