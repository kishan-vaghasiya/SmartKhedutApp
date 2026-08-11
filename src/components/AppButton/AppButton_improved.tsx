import React, { useState } from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { moderateScale, scale, verticalScale } from "../../utils/Scalling";
import COLORS from "../../theme/Colors";

export default function AppButton({
  title,
  onPress,
  loading = false,
  disabled = false,
}) {
  const [pressed, setPressed] = useState<boolean>(false);

  const handlePressIn = () => {
    setPressed(true);
  };

  const handlePressOut = () => {
    setPressed(false);
  };

  return (
    <TouchableOpacity
      style={[
        styles.button,
        disabled && styles.buttonDisabled,
        pressed && styles.buttonPressed,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.85}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#fff" />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: verticalScale(16),
    paddingHorizontal: scale(20),
    borderRadius: moderateScale(12),
    alignItems: "center",
    justifyContent: "center",
    marginTop: verticalScale(24),
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    minHeight: verticalScale(50),
  },

  buttonPressed: {
    backgroundColor: "#1e5a1a",
    elevation: 2,
    shadowOpacity: 0.15,
  },

  buttonDisabled: {
    backgroundColor: COLORS.lightGrey,
    opacity: 0.6,
  },

  text: {
    color: "#fff",
    fontSize: moderateScale(16),
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
