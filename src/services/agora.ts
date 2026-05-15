import { AGORA_APP_ID } from '../constants';

/**
 * Agora RTC integration scaffold.
 * Install react-native-agora and configure native modules for production builds.
 * @see https://docs.agora.io/en/video-calling/get-started/get-started-sdk
 */
export const agoraConfig = {
  appId: AGORA_APP_ID,
  channelProfile: 1, // communication
  clientRole: 1, // broadcaster
};

export function generateChannelName(userId: string, matchId: string): string {
  return `rewatalk_${matchId}_${userId.slice(0, 8)}`;
}

export async function fetchAgoraToken(
  channelName: string,
  uid: number,
  apiToken: string
): Promise<string> {
  const res = await fetch(`${process.env.EXPO_PUBLIC_API_URL || 'http://localhost:4000/api'}/agora/token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiToken}`,
    },
    body: JSON.stringify({ channelName, uid }),
  });
  const data = await res.json();
  return data.token;
}
