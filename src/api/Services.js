
export const API_KEYS = {
  GEOAPIFY: 'a4e5c1f127944d16979df8c38018747b',
};

export const API_ENDPOINTS = {
  REVERSE_GEOCODE: 'https://api.geoapify.com/v1/geocode/reverse',
  FORWARD_GEOCODE: 'https://api.geoapify.com/v1/geocode/search',
};


import axios from 'axios';

export const getLocationFromCoordinates = async (latitude, longitude) => {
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
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

export const searchLocationByName = async (query) => {
  try {
    const url = `${API_ENDPOINTS.FORWARD_GEOCODE}?text=${encodeURIComponent(query)}&apiKey=${API_KEYS.GEOAPIFY}`;
    const response = await axios.get(url);
    const data = response.data;

    if (data.features && data.features.length > 0) {
      return {
        success: true,
        results: data.features.map(feature => ({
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
  } catch (error) {
    return {
      success: false,
      error: error.message,
      results: [],
    };
  }
};

let locationCache = {
  timestamp: null,
  data: null,
};

const CACHE_DURATION = 5 * 60 * 1000; 

export const getCachedLocation = () => {
  if (locationCache.timestamp && Date.now() - locationCache.timestamp < CACHE_DURATION) {
    return locationCache.data;
  }
  return null;
};

export const setCachedLocation = (data) => {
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

// ─────────────────────────────────────────────────────────────────────────────
// Weather (Open-Meteo)
// ─────────────────────────────────────────────────────────────────────────────

// the `openmeteo` package is already installed (see package.json). it exports a
// single helper `fetchWeatherApi` that knows how to query the Open‑Meteo REST
// endpoints and parse the flatbuffers response. the wrapper below makes it
// easier for our components to get a simple JS object back.

// We initially used the `openmeteo` package which wraps the flatbuffers API.
// Unfortunately React Native's JS runtime doesn't provide a `TextDecoder` which
// the SDK relies on, leading to runtime failures (`Property 'TextDecoder'
// doesn't exist`). Rather than polyfilling the runtime we simply perform a
// plain HTTP request to the JSON endpoint ourselves. This keeps the code
// lightweight and avoids the SDK dependency altogether.

// import { fetchWeatherApi } from 'openmeteo';

/**
 * Retrieve weather information for a given latitude/longitude using the
 * Open‑Meteo API.  The returned object is exactly what the library produces
 * (an array of flatbuffers models) but we wrap the call in a try/catch and
 * normalise the error format so that callers can consume it consistently with
 * the other service methods.
 *
 * @param {number|string} latitude
 * @param {number|string} longitude
 * @param {object} [options] additional query parameters passed through verbatim
 * @returns {Promise<{success:boolean,data:any,error?:string}>}
 */
export const getWeather = async (latitude, longitude, options = {}) => {
  try {
    const params = {
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      current_weather: true,
      timezone: 'auto',
      format: 'json',           // request JSON rather than flatbuffers
      ...options,
    };

    const url = `https://api.open-meteo.com/v1/forecast?${new URLSearchParams(params)}`;
    const response = await axios.get(url);
    const data = response.data;
    return {
      success: true,
      data,
    };
  } catch (err) {
    return {
      success: false,
      error: err.message || String(err),
      data: null,
    };
  }
};

