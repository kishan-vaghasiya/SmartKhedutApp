import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Geolocation from 'react-native-geolocation-service';
import { moderateScale, scale, verticalScale } from '../../utils/Scalling';
import COLORS from '../../theme/Colors';
import {
  requestLocationPermission,
  checkLocationPermission,
  showPermissionAlert,
} from '../../utils/PermissionUtils';
// same issue here: the services helper lives under `src/api`.
import {
  getLocationFromCoordinates,
  getCachedLocation,
  setCachedLocation,
} from '../../api/Services';


export const LocationDisplay = ({
  onLocationUpdate,
  showRefresh = true,
  textStyle,
}) => {
  const [locationName, setLocationName] = useState('Fetching location...');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const fetchLocation = useCallback(async () => {
    setLoading(true);
    setError(false);

    try {
        const cachedLocation = getCachedLocation();
      if (cachedLocation) {
        setLocationName(`${cachedLocation.city}, ${cachedLocation.state}`);
        onLocationUpdate?.(cachedLocation);
        setLoading(false);
        return;
      }
      const hasPermission = await checkLocationPermission();
      if (!hasPermission) {
        const granted = await requestLocationPermission();
        if (!granted) {
          setLocationName('Location permission denied');
          setError(true);
          setLoading(false);
          showPermissionAlert('location', fetchLocation);
          return;
        }
      }

      Geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          try {
            const locationData = await getLocationFromCoordinates(
              latitude,
              longitude
            );

            if (locationData.success) {
              const displayName = `${locationData.city}, ${locationData.state}`;
              setLocationName(displayName);
              setCachedLocation(locationData);
              onLocationUpdate?.(locationData);
            } else {
              setLocationName('Location not found');
              setError(true);
            }
          } catch (err) {
            console.log('Geocoding error:', err);
            setLocationName('Error fetching location');
            setError(true);
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          console.log('Geolocation error:', error);
          setLocationName('Unable to fetch location');
          setError(true);
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 10000,
        }
      );
    } catch (err) {
      console.log('Location fetch error:', err);
      setLocationName('Error fetching location');
      setError(true);
      setLoading(false);
    }
  }, [onLocationUpdate]);

  useEffect(() => {
    fetchLocation();
  }, [fetchLocation]);

  return (
    <View style={styles.container}>
      <View style={styles.contentWrapper}>
        <Icon
          name={error ? 'map-marker-alert' : 'map-marker'}
          size={moderateScale(18)}
          color={error ? COLORS.red : COLORS.primary}
        />
        <Text
          style={[
            styles.locationText,
            textStyle,
            error && styles.errorText,
          ]}
          numberOfLines={1}
        >
          {locationName}
        </Text>
      </View>

      {showRefresh && (
        <TouchableOpacity
          onPress={fetchLocation}
          disabled={loading}
          style={styles.refreshButton}
        >
          {loading ? (
            <ActivityIndicator size={moderateScale(16)} color={COLORS.primary} />
          ) : (
            <Icon
              name="refresh"
              size={moderateScale(18)}
              color={COLORS.primary}
            />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};



export const LocationSelector = ({
  onLocationSelect,
  placeholder = 'Select location',
  title = 'Location',
}) => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGetLocation = async () => {
    setLoading(true);

    try {
      const hasPermission = await checkLocationPermission();
      if (!hasPermission) {
        const granted = await requestLocationPermission();
        if (!granted) {
          showPermissionAlert('location', handleGetLocation);
          setLoading(false);
          return;
        }
      }

      Geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          try {
            const locationData = await getLocationFromCoordinates(
              latitude,
              longitude
            );

            if (locationData.success) {
              setLocation(locationData);
              onLocationSelect?.(locationData);
            }
          } catch (err) {
            console.log('Error:', err);
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          console.log('Error:', error);
          setLoading(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
        }
      );
    } catch (err) {
      console.log('Error:', err);
      setLoading(false);
    }
  };

  return (
    <View style={styles.selectorContainer}>
      {title && <Text style={styles.selectorTitle}>{title}</Text>}

      <TouchableOpacity
        style={styles.selectorButton}
        onPress={handleGetLocation}
        disabled={loading}
      >
        <Icon
          name={loading ? 'loading' : 'map-marker'}
          size={moderateScale(20)}
          color={COLORS.white}
        />
        <Text style={styles.selectorButtonText}>
          {loading ? 'Fetching...' : 'Get My Location'}
        </Text>
      </TouchableOpacity>

      {location && (
        <View style={styles.selectedLocationBox}>
          <Icon name="check-circle" size={moderateScale(20)} color={COLORS.primary} />
          <View style={styles.locationInfo}>
            <Text style={styles.locationCity}>{location.city}</Text>
            <Text style={styles.locationAddress} numberOfLines={1}>
              {location.address}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(8),
    backgroundColor: COLORS.lightGrey,
    borderRadius: moderateScale(8),
  },
  contentWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationText: {
    fontSize: moderateScale(13),
    color: COLORS.black,
    marginLeft: scale(8),
    fontWeight: '500',
    flex: 1,
  },
  errorText: {
    color: COLORS.red,
  },
  refreshButton: {
    padding: scale(4),
    marginLeft: scale(8),
  },
  selectorContainer: {
    marginVertical: verticalScale(12),
  },
  selectorTitle: {
    fontSize: moderateScale(14),
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: verticalScale(8),
  },
  selectorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingVertical: verticalScale(12),
    borderRadius: moderateScale(8),
    gap: scale(8),
  },
  selectorButtonText: {
    fontSize: moderateScale(14),
    color: COLORS.white,
    fontWeight: '600',
  },
  selectedLocationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: verticalScale(12),
    paddingHorizontal: scale(12),
    paddingVertical: verticalScale(10),
    backgroundColor: COLORS.primary + '15',
    borderRadius: moderateScale(8),
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  locationInfo: {
    marginLeft: scale(12),
    flex: 1,
  },
  locationCity: {
    fontSize: moderateScale(13),
    fontWeight: '600',
    color: COLORS.black,
  },
  locationAddress: {
    fontSize: moderateScale(11),
    color: COLORS.grey,
    marginTop: verticalScale(2),
  },
});
