import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
  signIn: (token: string, user: User) => void;
  setHasOnboarded: (value: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  hasOnboarded: false,
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  signIn: (token, user) => set({ token, user, isAuthenticated: true }),
  setHasOnboarded: (hasOnboarded) => set({ hasOnboarded }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
}));
