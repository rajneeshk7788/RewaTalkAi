import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { ScreenBackground, GradientButton, Input } from '../components';
import { FREE_TIER } from '../constants';
import { authApi } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { colors, spacing, typography } from '../theme';
import type { User } from '../types';

function createDemoUser(email: string, displayName: string): User {
  return {
    id: 'demo-user',
    email,
    displayName: displayName || email.split('@')[0],
    interests: ['Music', 'Travel'],
    isOnline: true,
    isPremium: false,
    coins: 150,
    followersCount: 0,
    followingCount: 0,
    createdAt: new Date().toISOString(),
  };
}

async function signInWithDemo(email: string, displayName: string) {
  const demoUser = createDemoUser(email, displayName);
  await SecureStore.setItemAsync('auth_token', 'demo-token');
  useAuthStore.getState().signIn('demo-token', demoUser);
}

export function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const signIn = useAuthStore((s) => s.signIn);

  const handleSubmit = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      if (FREE_TIER) {
        await signInWithDemo(email, displayName);
        return;
      }

      const res =
        mode === 'login'
          ? await authApi.login(email, password)
          : await authApi.register({ email, password, displayName: displayName || 'User' });

      const { token, user } = res.data as { token: string; user: User };
      await SecureStore.setItemAsync('auth_token', token);
      signIn(token, user);
    } catch {
      await signInWithDemo(email, displayName);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenBackground>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Text style={styles.brand}>RewaTalk</Text>
          <Text style={styles.subtitle}>
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </Text>

          {mode === 'register' && (
            <Input
              label="Display Name"
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="Your name"
              autoCapitalize="words"
            />
          )}
          <Input
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
          />

          <GradientButton title={mode === 'login' ? 'Sign In' : 'Sign Up'} onPress={handleSubmit} loading={loading} />

          <GradientButton
            title={mode === 'login' ? 'Need an account? Register' : 'Have an account? Sign In'}
            variant="outline"
            onPress={() => setMode(mode === 'login' ? 'register' : 'login')}
            style={styles.switch}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: { flexGrow: 1, padding: spacing.lg, justifyContent: 'center' },
  brand: { ...typography.h1, marginBottom: spacing.sm },
  subtitle: { ...typography.caption, marginBottom: spacing.xl },
  switch: { marginTop: spacing.md },
});
