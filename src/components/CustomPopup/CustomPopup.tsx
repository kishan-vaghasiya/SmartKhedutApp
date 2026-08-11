import React, { useEffect, useRef } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const CONFIG = {
  success: {
    colors: ['#2E7D32', '#43A047'],
    icon: '✓',
    label: 'Success',
  },
  error: {
    colors: ['#C62828', '#E53935'],
    icon: '✕',
    label: 'Error',
  },
  warning: {
    colors: ['#E65100', '#FB8C00'],
    icon: '!',
    label: 'Warning',
  },
  info: {
    colors: ['#1565C0', '#1E88E5'],
    icon: 'i',
    label: 'Info',
  },
};

const CustomPopup = ({ visible, type = 'success', message, duration = 3000, onClose }: { visible: boolean; type?: keyof typeof CONFIG; message?: string; duration?: number; onClose?: () => void; }) => {
  const translateY = useRef(new Animated.Value(-160)).current;
  const progressAnim = useRef(new Animated.Value(1)).current;
  const insets = useSafeAreaInsets();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const config = CONFIG[type] || CONFIG.success;

  const animateIn = () => {
    progressAnim.setValue(1);
    Animated.spring(translateY, {
      toValue: 12,
      damping: 16,
      stiffness: 150,
      useNativeDriver: true,
    }).start(() => {
      // Progress bar shrinks over duration
      Animated.timing(progressAnim, {
        toValue: 0,
        duration: duration,
        useNativeDriver: false,
      }).start();

      timerRef.current = setTimeout(() => {
        animateOut();
      }, duration);
    });
  };

  const animateOut = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    Animated.timing(translateY, {
      toValue: -160,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      if (onClose) onClose();
    });
  };

  useEffect(() => {
    if (visible) {
      animateIn();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible]);

  if (!visible) return null;

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        styles.container,
        {
          backgroundColor: config.colors[0],
          transform: [{ translateY }],
          paddingTop: insets.top + 12,
        },
      ]}
    >
      {/* Icon circle */}
      <View style={[styles.iconCircle, { backgroundColor: 'rgba(255,255,255,0.18)' }]}>
        <Text style={styles.iconText}>{config.icon}</Text>
      </View>

      {/* Text */}
      <View style={styles.textWrap}>
        <Text style={styles.title}>{config.label}</Text>
        <Text style={styles.message} numberOfLines={4}>{message}</Text>
      </View>

      {/* Close button */}
      <TouchableOpacity onPress={animateOut} style={styles.closeBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Text style={styles.closeText}>✕</Text>
      </TouchableOpacity>

      {/* Progress bar */}
      <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
    // borderBottomLeftRadius: 20,
    // borderBottomRightRadius: 20,
    zIndex: 9999,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.22,
    shadowRadius: 8,
    paddingTop: 14,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  textWrap: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  message: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 12,
    lineHeight: 17,
  },
  closeBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  progressBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    height: 3,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
});

export default CustomPopup;