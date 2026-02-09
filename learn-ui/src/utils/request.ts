import axios from 'axios';
import type { AxiosRequestConfig } from 'axios';

const baseURL = import.meta.env.DEV ? '' : import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const service = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
service.interceptors.request.use(
  (config) => {
    // Add auth token if available (e.g., from localStorage)
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
service.interceptors.response.use(
  (response) => {
    const res = response.data;
    // Assuming backend standard response structure: { code: 0, message: 'ok', data: ... }
    if (res.code !== 0) {
      // Handle error (e.g., show toast)
      console.error('API Error:', res.message);
      return Promise.reject(new Error(res.message || 'Error'));
    }
    return res.data;
  },
  (error) => {
    const status = error?.response?.status;
    const message =
      error?.response?.data?.message || error?.message || `Request failed${status ? ` (${status})` : ''}`;
    console.error('Request Error:', status, message);
    return Promise.reject(new Error(message));
  }
);

const request = <T = unknown>(config: AxiosRequestConfig): Promise<T> => {
  return service.request<unknown, T>(config);
};

export default request;
