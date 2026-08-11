
export const API_KEYS = {
  GEOAPIFY: 'a4e5c1f127944d16979df8c38018747b',
};

export const API_ENDPOINTS = {
  REVERSE_GEOCODE: 'https://api.geoapify.com/v1/geocode/reverse',
  FORWARD_GEOCODE: 'https://api.geoapify.com/v1/geocode/search',
};


import axios from 'axios';
import { LocationData } from '../types/common';

export const getLocationFromCoordinates = async (
  latitude: number,
  longitude: number,
): Promise<LocationData> => {
  try {
    const url = `${API_ENDPOINTS.REVERSE_GEOCODE}?lat=${latitude}&lon=${longitude}&apiKey=${API_KEYS.GEOAPIFY}`;
    const response = await axios.get(url);
    const data = response.data;

    if (data.features && data.features.length > 0) {
      const properties = data.features[0].properties;
      return {
        success: true,
        city: properties.city || properties.county,
        state: properties.state,
        country: properties.country,
        address: data.features[0].formatted,
        latitude,
        longitude,
      };
    }

    return {
      success: false,
      error: 'No location found',
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      success: false,
      error: message,
    };
  }
};

export const searchLocationByName = async (query: string) => {
  try {
    const url = `${API_ENDPOINTS.FORWARD_GEOCODE}?text=${encodeURIComponent(query)}&apiKey=${API_KEYS.GEOAPIFY}`;
    const response = await axios.get(url);
    const data = response.data;

    if (data.features && data.features.length > 0) {
      return {
        success: true,
        results: data.features.map((feature: any) => ({
          name: feature.properties.name,
          address: feature.formatted,
          latitude: feature.properties.lat,
          longitude: feature.properties.lon,
          city: feature.properties.city,
          state: feature.properties.state,
        })),
      };
    }

    return {
      success: false,
      results: [],
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      success: false,
      error: message,
      results: [],
    };
  }
};

interface LocationCache {
  timestamp: number | null;
  data: LocationData | null;
}

let locationCache: LocationCache = {
  timestamp: null,
  data: null,
};

const CACHE_DURATION = 5 * 60 * 1000;

export const getCachedLocation = (): LocationData | null => {
  if (locationCache.timestamp && Date.now() - locationCache.timestamp < CACHE_DURATION) {
    return locationCache.data;
  }
  return null;
};

export const setCachedLocation = (data: LocationData) => {
  locationCache = {
    timestamp: Date.now(),
    data,
  };
};

export const clearLocationCache = () => {
  locationCache = {
    timestamp: null,
    data: null,
  };
};

export const getWeather = async (
  latitude: number | string,
  longitude: number | string,
  options: Record<string, string> = {},
) => {
  try {
    const params: Record<string, string> = {
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current_weather: 'true',
      timezone: 'auto',
      format: 'json',
      ...options,
    };

    const url = `https://api.open-meteo.com/v1/forecast?${new URLSearchParams(params)}`;
    const response = await axios.get(url);
    const data = response.data;
    return {
      success: true,
      data,
    };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      success: false,
      error: message,
      data: null,
    };
  }
};
