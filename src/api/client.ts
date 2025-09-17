// api/client.ts
import axios,  { AxiosError, type AxiosInstance } from "axios";

const API_BASE_URL = "http://localhost:3003";

// Create axios instance
const client: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// Add token automatically
client.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
client.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // e.g. redirect to login
      console.warn("Unauthorized, redirecting...");
    }
    return Promise.reject(error);
  }
);

// Simple helpers
export const http = {
  get: async <T>(url: string, config = {}) => {
    const res = await client.get<T>(url, config);
    return res.data;
  },
  post: async <T>(url: string, data?: unknown, config = {}) => {
    const res = await client.post<T>(url, data, config);
    return res.data;
  },
  put: async <T>(url: string, data?: unknown, config = {}) => {
    const res = await client.put<T>(url, data, config);
    return res.data;
  },
  patch: async <T>(url: string, data?: unknown, config = {}) => {
    const res = await client.patch<T>(url, data, config);
    return res.data;
  },
  delete: async <T>(url: string, config = {}) => {
    const res = await client.delete<T>(url, config);
    return res.data;
  },
};
