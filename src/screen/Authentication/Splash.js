import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { useLanguage } from "../../context/LanguageContext";
import { moderateScale, scale } from "../../utils/Scalling";

const { width, height } = Dimensions.get("window");

const PARTICLE_COUNT = 22;
const RING_COUNT = 4;
const DOT_COUNT = 3;

const Splash = () => {
  const navigation = useNavigation();
  const { isLanguageSelected, isLoading } = useLanguage();

  // ─── Animation Values ────────────────────────────────────────────────────────

  // "Smart" slides in from left
  const smartSlide = useRef(new Animated.Value(-width)).current;

  // "Khedut" slides in from right
  const khedutSlide = useRef(new Animated.Value(width)).current;

  // Top phrase  ("from the soil, with soul")
  const phraseOpacity = useRef(new Animated.Value(0)).current;
  const phraseY = useRef(new Animated.Value(-18)).current;

  // Shimmer divider bar width
  const dividerWidth = useRef(new Animated.Value(0)).current;

  // Ornament + sub-tagline
  const ornamentOpacity = useRef(new Animated.Value(0)).current;
  const subTagOpacity = useRef(new Animated.Value(0)).current;
  const subTagY = useRef(new Animated.Value(16)).current;

  // Bottom progress bar
  const progressWidth = useRef(new Animated.Value(0)).current;
  const progressOpacity = useRef(new Animated.Value(0)).current;

  // Version badge
  const badgeOpacity = useRef(new Animated.Value(0)).current;

  // Corner decorations
  const cornerOpacity = useRef(new Animated.Value(0)).current;

  // Pulse rings
  const rings = useRef(
    Array.from({ length: RING_COUNT }, () => ({
      scale: new Animated.Value(0.5),
      opacity: new Animated.Value(0),
    }))
  ).current;

  // Floating particles
  const particles = useRef(
    Array.from({ length: PARTICLE_COUNT }, () => ({
      opacity: new Animated.Value(0),
      translateY: new Animated.Value(0),
      left: Math.random() * (width - 6),
      top: Math.random() * height,
      size: Math.random() * 2.5 + 0.8,
    }))
  ).current;

  // Loading dots (bottom progress indicator dots)
  const loadingDots = useRef(
    Array.from({ length: DOT_COUNT }, () => new Animated.Value(0))
  ).current;

  // ─── Start Animations ────────────────────────────────────────────────────────

  useEffect(() => {
    // 1. "Smart" — slide in from left  (delay: 0ms)
    Animated.timing(smartSlide, {
      toValue: 0,
      duration: 900,
      delay: 200,
      useNativeDriver: true,
    }).start();

    // 2. "Khedut" — slide in from right (delay: 700ms)
    Animated.timing(khedutSlide, {
      toValue: 0,
      duration: 900,
      delay: 700,
      useNativeDriver: true,
    }).start();

    // 3. Top phrase fade + slide down (delay: 1400ms)
    Animated.parallel([
      Animated.timing(phraseOpacity, {
        toValue: 1,
        duration: 900,
        delay: 1400,
        useNativeDriver: true,
      }),
      Animated.timing(phraseY, {
        toValue: 0,
        duration: 900,
        delay: 1400,
        useNativeDriver: true,
      }),
    ]).start();

    // 4. Shimmer divider bar expand (delay: 1900ms)
    Animated.timing(dividerWidth, {
      toValue: 200,
      duration: 1000,
      delay: 1900,
      useNativeDriver: false,
    }).start();

    // 5. Ornament appear (delay: 2200ms)
    Animated.timing(ornamentOpacity, {
      toValue: 1,
      duration: 900,
      delay: 2200,
      useNativeDriver: true,
    }).start();

    // 6. Sub-tagline fade + slide up (delay: 2600ms)
    Animated.parallel([
      Animated.timing(subTagOpacity, {
        toValue: 1,
        duration: 900,
        delay: 2600,
        useNativeDriver: true,
      }),
      Animated.timing(subTagY, {
        toValue: 0,
        duration: 900,
        delay: 2600,
        useNativeDriver: true,
      }),
    ]).start();

    // 7. Corner decorations (delay: 3000ms)
    Animated.timing(cornerOpacity, {
      toValue: 1,
      duration: 1200,
      delay: 3000,
      useNativeDriver: true,
    }).start();

    // 8. Progress bar fade in then fill (delay: 3200ms fill, 5s duration)
    Animated.timing(progressOpacity, {
      toValue: 1,
      duration: 500,
      delay: 3200,
      useNativeDriver: true,
    }).start();

    Animated.timing(progressWidth, {
      toValue: 140,   // match progress track width in styles
      duration: 5000,
      delay: 3500,
      useNativeDriver: false,
    }).start();

    // 9. Version badge (delay: 3400ms)
    Animated.timing(badgeOpacity, {
      toValue: 1,
      duration: 800,
      delay: 3400,
      useNativeDriver: true,
    }).start();

    // 10. Pulse rings — looping with staggered delays
    rings.forEach(({ scale, opacity }, i) => {
      const baseDelay = 1500 + i * 700;
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.delay(baseDelay),
            Animated.timing(scale, {
              toValue: 2.2,
              duration: 3500,
              useNativeDriver: true,
            }),
            Animated.timing(scale, { toValue: 0.5, duration: 0, useNativeDriver: true }),
          ]),
          Animated.sequence([
            Animated.delay(baseDelay),
            Animated.timing(opacity, { toValue: 0.6, duration: 400, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0, duration: 3100, useNativeDriver: true }),
          ]),
        ])
      ).start();
    });

    // 11. Floating particles — continuous upward drift
    particles.forEach((p, i) => {
      const loopAnim = () => {
        p.translateY.setValue(0);
        p.opacity.setValue(0);
        Animated.parallel([
          Animated.sequence([
            Animated.timing(p.opacity, {
              toValue: 0.25,
              duration: 900,
              useNativeDriver: true,
            }),
            Animated.timing(p.opacity, {
              toValue: 0,
              duration: 1400,
              useNativeDriver: true,
            }),
          ]),
          Animated.timing(p.translateY, {
            toValue: -(90 + Math.random() * 130),
            duration: 2300,
            useNativeDriver: true,
          }),
        ]).start(loopAnim);
      };
      setTimeout(loopAnim, i * 250 + Math.random() * 300);
    });

    // 12. Loading dots bounce loop
    loadingDots.forEach((dot, i) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 160 + 3000),
          Animated.timing(dot, { toValue: -10, duration: 320, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 320, useNativeDriver: true }),
        ])
      ).start();
    });

    const timer = setTimeout(() => {
      if (!isLoading) {
        navigation.replace(isLanguageSelected ? "Login" : "LanguageSelect");
      }
    }, 8500);

    return () => clearTimeout(timer);
  }, [isLanguageSelected, isLoading]);


  return (
    <View style={{ flex: 1 }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <LinearGradient
        colors={["#0f3008", "#1e5c10", "#2d8018", "#46a826", "#62c93e"]}
        style={styles.container}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {particles.map((p, i) => (
          <Animated.View
            key={`particle-${i}`}
            style={{
              position: "absolute",
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              borderRadius: p.size / 2,
              backgroundColor: "rgba(255,255,255,0.95)",
              opacity: p.opacity,
              transform: [{ translateY: p.translateY }],
            }}
          />
        ))}

        <View style={[styles.glowOrb, { top: height * 0.15, left: width * 0.1, width: 220, height: 220, borderRadius: 110 }]} />
        <View style={[styles.glowOrb, { top: height * 0.55, right: width * 0.05, width: 180, height: 180, borderRadius: 90 }]} />

        {rings.map(({ scale, opacity }, i) => {
          const size = 260 + i * 90;
          return (
            <Animated.View
              key={`ring-${i}`}
              style={{
                position: "absolute",
                width: size,
                height: size,
                borderRadius: size / 2,
                borderWidth: 1,
                borderColor: "rgba(255,255,255,0.5)",
                opacity,
                transform: [{ scale }],
              }}
            />
          );
        })}

        <Animated.View style={[styles.cornerTL, { opacity: cornerOpacity }]}>
          <CornerSVG />
        </Animated.View>

        <Animated.View style={[styles.cornerTR, { opacity: cornerOpacity }]}>
          <CornerSVG mirrored />
        </Animated.View>

        <Animated.View style={[styles.cornerBL, { opacity: cornerOpacity }]}>
          <CornerSVG flipped />
        </Animated.View>

        <Animated.View style={[styles.cornerBR, { opacity: cornerOpacity }]}>
          <CornerSVG mirrored flipped />
        </Animated.View>

        <View style={styles.content}>

          <Animated.View
            style={[
              styles.phraseRow,
              {
                opacity: phraseOpacity,
                transform: [{ translateY: phraseY }],
              },
            ]}
          >
            <View style={styles.phraseLine} />
            <Text style={styles.phraseText}>from the soil, with soul</Text>
            <View style={styles.phraseLine} />
          </Animated.View>

          <View style={styles.smartClip}>
            <Animated.Text
              style={[
                styles.wordSmart,
                { transform: [{ translateX: smartSlide }] },
              ]}
            >
              Smart
            </Animated.Text>
          </View>

          <View style={styles.khedutClip}>
            <Animated.Text
              style={[
                styles.wordKhedut,
                { transform: [{ translateX: khedutSlide }] },
              ]}
            >
              Khedut
            </Animated.Text>
          </View>

          <Animated.View style={[styles.shimmerBar, { width: dividerWidth }]} />

          <Animated.View style={[styles.ornamentRow, { opacity: ornamentOpacity }]}>
            <View style={styles.ornDot} />
            <View style={styles.ornLine} />
            <View style={styles.ornDiamond} />
            <View style={styles.ornLine} />
            <View style={styles.ornDot} />
          </Animated.View>

          <Animated.Text
            style={[
              styles.subTagline,
              {
                opacity: subTagOpacity,
                transform: [{ translateY: subTagY }],
              },
            ]}
          >
            Kisan Ki Awaaz
          </Animated.Text>
        </View>

        <View style={styles.bottomSection}>
          <View style={styles.dotsRow}>
            {loadingDots.map((dot, i) => (
              <Animated.View
                key={`dot-${i}`}
                style={[styles.dot, { transform: [{ translateY: dot }] }]}
              />
            ))}
          </View>

          {/* Progress track */}
          <Animated.View style={[styles.progressTrack, { opacity: progressOpacity }]}>
            <Animated.View style={[styles.progressFill, { width: progressWidth }]} />
          </Animated.View>

          {/* Version badge */}
          <Animated.Text style={[styles.versionText, { opacity: badgeOpacity }]}>
            smart khedut · v1.0
          </Animated.Text>
        </View>
      </LinearGradient>
    </View>
  );
};


const CornerSVG = ({ mirrored = false, flipped = false }) => {
  const scaleX = mirrored ? -1 : 1;
  const scaleY = flipped ? -1 : 1;

  return (
    <View
      style={{
        width: 44,
        height: 44,
        transform: [{ scaleX }, { scaleY }],
      }}
    >
      {/* Outer bracket */}
      <View
        style={{
          position: "absolute",
          top: 4,
          left: 4,
          width: 36,
          height: 2,
          backgroundColor: "rgba(255,255,255,0.28)",
          borderRadius: 1,
        }}
      />
      <View
        style={{
          position: "absolute",
          top: 4,
          left: 4,
          width: 2,
          height: 36,
          backgroundColor: "rgba(255,255,255,0.28)",
          borderRadius: 1,
        }}
      />
      {/* Inner bracket */}
      <View
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          width: 22,
          height: 1.5,
          backgroundColor: "rgba(255,255,255,0.14)",
          borderRadius: 1,
        }}
      />
      <View
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          width: 1.5,
          height: 22,
          backgroundColor: "rgba(255,255,255,0.14)",
          borderRadius: 1,
        }}
      />
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  glowOrb: {
    position: "absolute",
    backgroundColor: "rgba(80,200,40,0.07)",
  },

  cornerTL: { position: "absolute", top: 52, left: 28 },
  cornerTR: { position: "absolute", top: 52, right: 28 },
  cornerBL: { position: "absolute", bottom: 110, left: 28 },
  cornerBR: { position: "absolute", bottom: 110, right: 28 },

  content: {
    alignItems: "center",
    zIndex: 10,
  },

  phraseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: scale(28),
  },
  phraseLine: {
    width: 32,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.35)",
  },
  phraseText: {
    fontFamily: "Poppins-LightItalic",
    fontSize: moderateScale(13),
    letterSpacing: 3,
    color: "rgba(255,255,255,0.55)",
    fontStyle: "italic",
  },
  smartClip: {
    overflow: "hidden",
    height: scale(90),
    justifyContent: "center",
    alignItems: "flex-start",
  },
  wordSmart: {
    fontFamily: "Poppins-Black",
    fontSize: moderateScale(82),
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: -3,
    lineHeight: scale(90),
    textShadowColor: "rgba(0,0,0,0.25)",
    textShadowOffset: { width: 0, height: 6 },
    textShadowRadius: 20,
  },
  khedutClip: {
    overflow: "hidden",
    height: scale(100),
    justifyContent: "center",
    alignItems: "flex-end",
  },
  wordKhedut: {
    fontFamily: "YatraOne-Regular",
    fontSize: moderateScale(88),
    color: "#b8f06a",
    lineHeight: scale(100),
    textShadowColor: "rgba(150,255,80,0.4)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 24,
  },
  shimmerBar: {
    height: 2,
    backgroundColor: "rgba(255,255,255,0.65)",
    borderRadius: 2,
    marginTop: scale(22),
    alignSelf: "center",
  },
  ornamentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: scale(18),
  },
  ornLine: {
    flex: 1,
    width: 65,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  ornDiamond: {
    width: 6,
    height: 6,
    backgroundColor: "rgba(255,255,255,0.7)",
    transform: [{ rotate: "45deg" }],
  },
  ornDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  subTagline: {
    fontFamily: "Poppins-Light",
    fontSize: moderateScale(15),
    letterSpacing: 4,
    color: "rgba(255,255,255,0.72)",
    textTransform: "uppercase",
    marginTop: scale(16),
  },
  bottomSection: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: scale(50),
    alignItems: "center",
    gap: scale(14),
    zIndex: 10,
  },

  dotsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "rgba(255,255,255,0.85)",
    marginHorizontal: 3,
  },
  progressTrack: {
    width: 140,
    height: 2,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "rgba(255,255,255,0.8)",
    borderRadius: 2,
  },
  versionText: {
    fontFamily: "Poppins-Light",
    fontSize: moderateScale(10),
    letterSpacing: 3.5,
    color: "rgba(255,255,255,0.28)",
    textTransform: "lowercase",
  },
});

export default Splash;
