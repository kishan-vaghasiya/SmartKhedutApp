import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { FONTS } from "../../theme/Fonts";

export default function AppButton({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity> 
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#006400",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
    elevation: 4,
  },
  text: {
    color: "#fff",
    fontSize: 18,
    fontFamily: FONTS.bold,
  },
});
