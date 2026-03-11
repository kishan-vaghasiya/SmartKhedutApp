import React, { useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Image,
  Animated,
  Dimensions,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { Icons } from "../../assets";
import GradientStatusBar from "../../components/StatusBar/GradientStatusBar";
import { useLanguage } from "../../context/LanguageContext";
import COLORS from "../../theme/Colors";
import { moderateScale, scale } from "../../utils/Scalling";

const TEXT = "Welcome to Smart Khedut";
const { width, height } = Dimensions.get("window");

const Splash = () => {
  const navigation = useNavigation();
  const { isLanguageSelected, isLoading } = useLanguage();

  const logoScale = useRef(new Animated.Value(0)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;

  const animatedValues = useRef(
    TEXT.split("").map(() => new Animated.Value(0))
  ).current;

  const circleOpacity = useRef(
    Array.from({ length: 12 }, () => new Animated.Value(0))
  ).current;

  const circleTranslateY = useRef(
    Array.from({ length: 12 }, () => new Animated.Value(0))
  ).current;

  const loadingDots = useRef(
    Array.from({ length: 3 }, () => new Animated.Value(0))
  ).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(logoRotate, {
          toValue: 360,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(logoScale, {
        toValue: 1.05,
        speed: 8,
        bounciness: 12,
        useNativeDriver: true,
      }),
    ]).start();

    const textAnimations = animatedValues.map((anim, index) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 600,
        delay: 800 + index * 60,
        useNativeDriver: true,
      })
    );

    Animated.stagger(60, textAnimations).start();

    circleOpacity.forEach((opacity, index) => {
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.delay(index * 200),
            Animated.timing(opacity, {
              toValue: 0.6,
              duration: 1500,
              useNativeDriver: true,
            }),
            Animated.timing(opacity, {
              toValue: 0,
              duration: 1500,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.delay(index * 200),
            Animated.timing(circleTranslateY[index], {
              toValue: -100,
              duration: 3000,
              useNativeDriver: true,
            }),
            Animated.timing(circleTranslateY[index], {
              toValue: 0,
              duration: 0,
              useNativeDriver: true,
            }),
          ]),
        ])
      ).start();
    });

    loadingDots.forEach((dot, index) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * 150),
          Animated.timing(dot, {
            toValue: -8,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });

    const timer = setTimeout(() => {
      if (isLanguageSelected && !isLoading) {
        navigation.replace("Login");
      } else if (!isLoading) {
        navigation.replace("LanguageSelect");
      }
    }, 4500);

    return () => clearTimeout(timer);
  }, [isLanguageSelected, isLoading]);

  const circles = circleOpacity.map((anim, index) => {
    const size = Math.random() * 80 + 40;
    const randomLeft = Math.random() * (width - size);
    const randomTop = Math.random() * (height * 0.5);
    
    return (
      <Animated.View
        key={index}
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: "rgba(255,255,255,0.15)",
          left: randomLeft,
          top: randomTop,
          opacity: anim,
          transform: [{ translateY: circleTranslateY[index] }],
          shadowColor: "#fff",
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.3,
          shadowRadius: 10,
          elevation: 5,
        }}
      />
    );
  });

  const dots = loadingDots.map((dot, index) => (
    <Animated.View
      key={`dot-${index}`}
      style={{
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: "#FFFFFF",
        marginHorizontal: 4,
        transform: [{ translateY: dot }],
      }}
    />
  ));

  const logoRotateZ = logoRotate.interpolate({
    inputRange: [0, 360],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <View style={{ flex: 1 }}>
      <GradientStatusBar />
      <LinearGradient
        colors={["#2D6E1F", "#3E8E2E", "#6FBF44"]}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {circles}

        <Animated.Image
          source={Icons.Logo}
          style={[
            styles.logo,
            {
              transform: [
                { scale: logoScale },
                { rotateZ: logoRotateZ },
              ],
            },
          ]}
        />

        <View style={styles.textRow}>
          {TEXT.split("").map((char, index) => (
            <Animated.Text
              key={index}
              style={[
                styles.text,
                {
                  opacity: animatedValues[index],
                  transform: [
                    {
                      translateY: animatedValues[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [30, 0],
                      }),
                    },
                    {
                      scale: animatedValues[index].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.8, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              {char === " " ? " " : char}
            </Animated.Text>
          ))}
        </View>

        <View style={styles.loadingContainer}>
          <View style={styles.dotsContainer}>
            {dots}
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: scale(180),
    height: scale(180),
    marginBottom: scale(40),
    resizeMode: "contain",
  },
  textRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginHorizontal: scale(20),
  },
  text: {
    fontSize: moderateScale(25),
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 1,
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  loadingContainer: {
    position: "absolute",
    bottom: scale(60),
    width: "100%",
    alignItems: "center",
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
});
