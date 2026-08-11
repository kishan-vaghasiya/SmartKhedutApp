import axios, { AxiosError, AxiosRequestConfig } from 'axios';
import { Platform } from 'react-native';
import { ApiError } from '../types/api';

const DEFAULT_PORT = 3000;

function getBaseUrl(): string {
  if (
    typeof process !== 'undefined' &&
    process.env &&
    process.env.REACT_NATIVE_API_URL
  ) {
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

function handleError(error: AxiosError): Promise<ApiError> {
  const err: ApiError = {
    message: error?.message || 'Unknown error',
    response: error?.response?.data || null,
    status: error?.response?.status || null,
  };
  console.warn('API Error:', err);
  return Promise.reject(err);
}

const ApiService = {
  get: <T = unknown>(url: string, config: AxiosRequestConfig = {}) =>
    Instance.get<T>(url, config)
      .then((res) => res.data)
      .catch(handleError),

  post: <T = unknown>(
    url: string,
    data: Record<string, unknown> = {},
    config: AxiosRequestConfig = {},
  ) =>
    Instance.post<T>(url, data, config)
      .then((res) => res.data)
      .catch(handleError),

  put: <T = unknown>(
    url: string,
    data: Record<string, unknown> = {},
    config: AxiosRequestConfig = {},
  ) =>
    Instance.put<T>(url, data, config)
      .then((res) => res.data)
      .catch(handleError),

  patch: <T = unknown>(
    url: string,
    data: Record<string, unknown> = {},
    config: AxiosRequestConfig = {},
  ) =>
    Instance.patch<T>(url, data, config)
      .then((res) => res.data)
      .catch(handleError),

  delete: <T = unknown>(url: string, config: AxiosRequestConfig = {}) =>
    Instance.delete<T>(url, config)
      .then((res) => res.data)
      .catch(handleError),

  setAuthToken: (token: string | null) => {
    if (token) {
      Instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete Instance.defaults.headers.common['Authorization'];
    }
  },
};

export default ApiService;
