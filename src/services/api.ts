import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import { API_URL } from '../constants';

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (data: {
    email: string;
    password: string;
    displayName: string;
    age?: number;
    country?: string;
  }) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
};

export const userApi = {
  getProfile: (userId: string) => api.get(`/users/${userId}`),
  updateProfile: (data: Record<string, unknown>) => api.patch('/users/me', data),
  follow: (userId: string) => api.post(`/users/${userId}/follow`),
  unfollow: (userId: string) => api.delete(`/users/${userId}/follow`),
  report: (userId: string, reason: string) =>
    api.post(`/users/${userId}/report`, { reason }),
  block: (userId: string) => api.post(`/users/${userId}/block`),
};

export const walletApi = {
  getBalance: () => api.get('/wallet/balance'),
  claimDaily: () => api.post('/wallet/daily-reward'),
  purchaseCoins: (packageId: string) => api.post('/wallet/purchase', { packageId }),
};

export const subscriptionApi = {
  getPlans: () => api.get('/subscriptions/plans'),
  subscribe: (planId: string) => api.post('/subscriptions/subscribe', { planId }),
};

export const aiApi = {
  chat: (message: string, personality: string, history: { role: string; content: string }[]) =>
    api.post('/ai/chat', { message, personality, history }),
  voiceTranscribe: (audioBase64: string) => api.post('/ai/transcribe', { audio: audioBase64 }),
};

export const matchApi = {
  joinQueue: (interests: string[]) => api.post('/match/queue', { interests }),
  leaveQueue: () => api.delete('/match/queue'),
  skip: () => api.post('/match/skip'),
};
