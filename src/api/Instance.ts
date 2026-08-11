import axios from 'axios';
import { Platform } from 'react-native';

const DEFAULT_PORT = 3000;

function getBaseUrl() {
  if (typeof process !== 'undefined' && process.env && process.env.REACT_NATIVE_API_URL) {
    return process.env.REACT_NATIVE_API_URL;
  }

  if (Platform.OS === 'android') {
    return `http://10.0.2.2:${DEFAULT_PORT}`;
  }

  return `http://localhost:${DEFAULT_PORT}`;
}

export const Instance = axios.create({
  baseURL: `${getBaseUrl()}/api`,
});

