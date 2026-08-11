import React from 'react';
import { View, StatusBar, StyleSheet, StatusBarStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface GradientStatusBarProps {
  colors?: string[];
  barStyle?: StatusBarStyle;
}

export default function GradientStatusBar({
  colors = ['#3E8E2E', '#6FBF44', '#A8D96F'],
  barStyle = 'light-content',
}: GradientStatusBarProps) {
  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={barStyle}
      />
      <LinearGradient colors={colors} style={styles.gradient} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {},
  gradient: {
    flex: 1,
  },
});
