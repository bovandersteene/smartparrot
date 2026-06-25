import axios, { type AxiosInstance } from 'axios';
import { getToken, clearSession } from './auth.const.js';

// Unauthenticated instance — use for public endpoints
export const apiNoAuth = axios.create({
  headers: { 'Content-Type': 'application/json' },
});

const createApi = (baseURL: string): AxiosInstance => {
  const api = axios.create({
    baseURL,
    headers: { 'Content-Type': 'application/json' },
  });

  api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        clearSession();
        window.location.href = '/login';
      }
      return Promise.reject(error);
    },
  );

  return api;
};

let cachedApi: AxiosInstance | null = null;

export function useAuthApi(): AxiosInstance {
  if (!cachedApi) {
    throw new Error('API not initialized. Call `createAuthApi` first.');
  }
  return cachedApi;
}

export function createAuthApi(baseUrl: string): AxiosInstance {
  if (cachedApi) {
    console.warn('createAuthApi: already initialized, returning cached instance');
    return cachedApi;
  }
  cachedApi = createApi(baseUrl);
  return cachedApi;
}
