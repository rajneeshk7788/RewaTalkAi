import React, { useCallback, useEffect, useState } from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';
import {
  SplashScreen,
  OnboardingScreen,
  AuthScreen,
  HomeScreen,
  VideoCallScreen,
  RewaAIScreen,
  MessagesScreen,
  ChatScreen,
  ProfileScreen,
  WalletScreen,
  SubscriptionScreen,
  NotificationsScreen,
  SettingsScreen,
  AdminScreen,
} from '../screens';
import { authApi } from '../services/api';
import { useAuthStore } from '../store/authStore';
import type { User } from '../types';
import { colors } from '../theme';
import type { RootStackParamList, MainTabParamList } from '../types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const RESTORED_USER: User = {
  id: 'restored',
  email: '',
  displayName: 'User',
  interests: [],
  isOnline: true,
  isPremium: false,
  coins: 100,
  followersCount: 0,
  followingCount: 0,
  createdAt: new Date().toISOString(),
};

const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.backgroundSecondary,
    primary: colors.primary,
    text: colors.text,
    border: colors.glassBorder,
  },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.backgroundSecondary,
          borderTopColor: colors.glassBorder,
          height: 64,
          paddingBottom: 8,
        },
        tabBarActiveTintColor: colors.primaryLight,
        tabBarInactiveTintColor: colors.textDim,
        tabBarIcon: ({ color, size }) => {
          const icons: Record<string, keyof typeof Ionicons.glyphMap> = {
            Home: 'videocam',
            RewaAI: 'sparkles',
            Messages: 'chatbubbles',
            Profile: 'person',
            Notifications: 'notifications',
          };
          return <Ionicons name={icons[route.name] ?? 'ellipse'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Match' }} />
      <Tab.Screen name="RewaAI" component={RewaAIScreen} options={{ title: 'Rewa AI' }} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const [booting, setBooting] = useState(true);
  const { isAuthenticated, hasOnboarded, setHasOnboarded, signIn } = useAuthStore();
  const [showOnboarding, setShowOnboarding] = useState(!hasOnboarded);
  const [ready, setReady] = useState(false);

  const handleBootFinish = useCallback(() => {
    setBooting(false);
  }, []);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const onboarded = await SecureStore.getItemAsync('has_onboarded');
      const onboardedFlag = onboarded === 'true';
      if (!cancelled) {
        if (onboardedFlag) setHasOnboarded(true);
        setShowOnboarding(!onboardedFlag);
      }

      const token = await SecureStore.getItemAsync('auth_token');
      if (token && !cancelled) {
        try {
          const res = await Promise.race([
            authApi.me(),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error('session timeout')), 5000)
            ),
          ]);
          if (!cancelled) {
            signIn(token, (res.data as { user: User }).user);
          }
        } catch {
          if (!cancelled) {
            signIn(token, RESTORED_USER);
          }
        }
      }

      if (!cancelled) setReady(true);
    })();

    return () => {
      cancelled = true;
    };
  }, [setHasOnboarded, signIn]);

  if (booting || !ready) {
    return <SplashScreen onFinish={handleBootFinish} />;
  }

  const stackKey = isAuthenticated ? 'main' : 'auth';

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        key={stackKey}
        screenOptions={{ headerShown: false, animation: 'fade' }}
      >
        {showOnboarding && !hasOnboarded ? (
          <Stack.Screen name="Onboarding">
            {() => (
              <OnboardingScreen
                onComplete={async () => {
                  await SecureStore.setItemAsync('has_onboarded', 'true');
                  setHasOnboarded(true);
                  setShowOnboarding(false);
                }}
              />
            )}
          </Stack.Screen>
        ) : null}
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen
              name="VideoCall"
              component={VideoCallScreen}
              options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom' }}
            />
            <Stack.Screen name="Chat" component={ChatScreen} />
            <Stack.Screen name="Wallet" component={WalletScreen} />
            <Stack.Screen name="Subscription" component={SubscriptionScreen} />
            <Stack.Screen
              name="Settings"
              component={SettingsScreen}
              options={{ headerShown: true, headerTitle: 'Settings', headerTintColor: colors.text }}
            />
            <Stack.Screen name="Admin" component={AdminScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
