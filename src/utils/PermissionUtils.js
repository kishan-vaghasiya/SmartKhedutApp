import { PermissionsAndroid, Platform, Alert } from 'react-native';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';

// ============================================
// LOCATION PERMISSIONS
// ============================================

export const requestLocationPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const permission = PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION;
      const result = await PermissionsAndroid.request(permission, {
        title: 'Location Permission',
        message: 'Smart Khedut needs access to your location to provide location-based services.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      });

      return result === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Location permission error:', err);
      return false;
    }
  } else if (Platform.OS === 'ios') {
    try {
      const result = await request(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      return result === RESULTS.GRANTED;
    } catch (err) {
      console.warn('iOS location permission error:', err);
      return false;
    }
  }
  return true;
};

export const checkLocationPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const result = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      return result;
    } catch (err) {
      console.warn('Check location permission error:', err);
      return false;
    }
  } else if (Platform.OS === 'ios') {
    try {
      const result = await check(PERMISSIONS.IOS.LOCATION_WHEN_IN_USE);
      return result === RESULTS.GRANTED;
    } catch (err) {
      console.warn('iOS check location permission error:', err);
      return false;
    }
  }
  return true;
};

// ============================================
// CAMERA PERMISSIONS
// ============================================

export const requestCameraPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'Smart Khedut needs access to your camera.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return result === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Camera permission error:', err);
      return false;
    }
  } else if (Platform.OS === 'ios') {
    try {
      const result = await request(PERMISSIONS.IOS.CAMERA);
      return result === RESULTS.GRANTED;
    } catch (err) {
      console.warn('iOS camera permission error:', err);
      return false;
    }
  }
  return true;
};

// ============================================
// STORAGE PERMISSIONS (Android)
// ============================================

export const requestStoragePermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const result = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      ], {
        title: 'Storage Permission',
        message: 'Smart Khedut needs access to your storage.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      });

      return (
        result[PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE] ===
        PermissionsAndroid.RESULTS.GRANTED &&
        result[PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE] ===
        PermissionsAndroid.RESULTS.GRANTED
      );
    } catch (err) {
      console.warn('Storage permission error:', err);
      return false;
    }
  }
  return true;
};

// ============================================
// MICROPHONE PERMISSIONS
// ============================================

export const requestMicrophonePermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const result = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        {
          title: 'Microphone Permission',
          message: 'Smart Khedut needs access to your microphone.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
      return result === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn('Microphone permission error:', err);
      return false;
    }
  } else if (Platform.OS === 'ios') {
    try {
      const result = await request(PERMISSIONS.IOS.MICROPHONE);
      return result === RESULTS.GRANTED;
    } catch (err) {
      console.warn('iOS microphone permission error:', err);
      return false;
    }
  }
  return true;
};

// ============================================
// LOCATION WITH PERMISSION CHECK
// ============================================

export const requestLocationWithCheck = async () => {
  const hasPermission = await checkLocationPermission();
  if (!hasPermission) {
    return {
      granted: false,
      message: 'Location permission not granted',
    };
  }
  return {
    granted: true,
  };
};

// ============================================
// PERMISSION HELPER FUNCTIONS
// ============================================

export const showPermissionAlert = (permissionName, onRetry) => {
  Alert.alert(
    'Permission Required',
    `Smart Khedut needs ${permissionName} permission to continue. Please enable it in settings.`,
    [
      {
        text: 'Cancel',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'Retry',
        onPress: onRetry,
      },
    ]
  );
};

// ============================================
// BULK PERMISSION REQUEST
// ============================================

export const requestMultiplePermissions = async (permissions = []) => {
  const results = {};

  for (const permission of permissions) {
    switch (permission) {
      case 'location':
        results.location = await requestLocationPermission();
        break;
      case 'camera':
        results.camera = await requestCameraPermission();
        break;
      case 'storage':
        results.storage = await requestStoragePermission();
        break;
      case 'microphone':
        results.microphone = await requestMicrophonePermission();
        break;
      default:
        break;
    }
  }

  return results;
};
