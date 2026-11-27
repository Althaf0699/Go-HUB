// src/services/api.ts
import axios from 'axios';

// Base URL for backend FastAPI server (can be overridden via env var)
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Centralised error handling helper
const safeCall = async <T>(fn: () => Promise<any>): Promise<T> => {
  try {
    const response = await fn();
    return response.data as T;
  } catch (e: any) {
    const msg = e?.response?.data?.detail || e.message || 'API request failed';
    throw new Error(msg);
  }
};

// Admin endpoints
export const fetchAdminOverview = async () =>
  safeCall(() => api.get('/admin/overview'));

// User endpoints
export const fetchUserHistory = async () =>
  safeCall(() => api.get('/users/me/history'));

// Wallet endpoints
export const fetchWalletBalance = async () =>
  safeCall(() => api.get('/wallet/balance'));

// Driver endpoints
export const fetchDriverEarnings = async () =>
  safeCall(() => api.get('/drivers/earnings'));

// Carpool rides endpoint – uses the search route on the backend
export const fetchCarpoolRides = async (params?: any): Promise<any[]> =>
  safeCall<any[]>(() => api.get('/carpools/search', { params }));

// Ride estimation
export const estimateFare = async (payload: any) =>
  safeCall(() => api.post('/rides/estimate-fare', payload));

// Create ride request
export const requestRide = async (payload: any) =>
  safeCall(() => api.post('/rides/request', payload));

// Add other API helpers as needed
