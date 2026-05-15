export interface User {
  id: string;
  email: string;
  displayName: string;
  avatar?: string;
  bio?: string;
  age?: number;
  country?: string;
  interests: string[];
  isOnline: boolean;
  isPremium: boolean;
  coins: number;
  followersCount: number;
  followingCount: number;
  createdAt: string;
}

export interface MatchCandidate {
  id: string;
  displayName: string;
  avatar?: string;
  age?: number;
  country?: string;
  interests: string[];
  isOnline: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  translatedContent?: string;
  createdAt: string;
  read: boolean;
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  type: 'match' | 'message' | 'reward' | 'follow' | 'system';
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  period: 'weekly' | 'monthly' | 'yearly';
  features: string[];
}

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
  VideoCall: { matchId: string; channelName: string };
  Chat: { userId: string; displayName: string };
  UserProfile: { userId: string };
  Wallet: undefined;
  Subscription: undefined;
  Settings: undefined;
  Admin: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  RewaAI: undefined;
  Messages: undefined;
  Profile: undefined;
  Notifications: undefined;
};
