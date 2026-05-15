import Constants from 'expo-constants';
import { Platform } from 'react-native';

const extra = Constants.expoConfig?.extra ?? {};

/** Android emulator cannot reach host machine via localhost */
function resolveHostUrl(url: string): string {
  if (Platform.OS === 'android' && url.includes('localhost')) {
    return url.replace('localhost', '10.0.2.2');
  }
  return url;
}

/** Free tier: demo AI, mock video, no payment SDKs */
export const FREE_TIER =
  extra.freeTier !== false &&
  (process.env.EXPO_PUBLIC_FREE_TIER !== 'false');

export const API_URL = resolveHostUrl(
  (extra.apiUrl as string) || process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000/api'
);
export const SOCKET_URL = resolveHostUrl(
  (extra.socketUrl as string) || process.env.EXPO_PUBLIC_SOCKET_URL || 'http://localhost:4000'
);
export const AGORA_APP_ID = (extra.agoraAppId as string) || '';

export const INTERESTS = [
  'Music',
  'Travel',
  'Gaming',
  'Fitness',
  'Movies',
  'Food',
  'Art',
  'Tech',
  'Fashion',
  'Sports',
  'Photography',
  'Dance',
];

export const AI_PERSONALITIES = [
  { id: 'friendly', label: 'Friendly', emoji: '😊' },
  { id: 'flirty', label: 'Flirty', emoji: '💜' },
  { id: 'witty', label: 'Witty', emoji: '😏' },
  { id: 'supportive', label: 'Supportive', emoji: '🤗' },
];

export const COIN_PACKAGES = [
  { id: 'coins_100', coins: 100, price: 0.99 },
  { id: 'coins_500', coins: 500, price: 3.99 },
  { id: 'coins_1200', coins: 1200, price: 7.99 },
  { id: 'coins_3000', coins: 3000, price: 14.99 },
];

export const DAILY_REWARD_COINS = 25;
export const REFERRAL_BONUS_COINS = 100;
