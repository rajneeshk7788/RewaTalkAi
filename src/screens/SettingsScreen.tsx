import React from 'react';
import { Alert, ScrollView, StyleSheet, Switch, Text, Pressable, View } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { ScreenBackground, GlassCard } from '../components';
import { useAuthStore } from '../store/authStore';
import { disconnectSocket } from '../services/socket';
import { colors, spacing, typography } from '../theme';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

interface SettingsScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Settings'>;
}

export function SettingsScreen({ navigation }: SettingsScreenProps) {
  const logout = useAuthStore((s) => s.logout);
  const [pushEnabled, setPushEnabled] = React.useState(true);
  const [translateEnabled, setTranslateEnabled] = React.useState(true);

  const handleLogout = async () => {
    await SecureStore.deleteItemAsync('auth_token');
    disconnectSocket();
    logout();
    navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
  };

  return (
    <ScreenBackground>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Settings</Text>
        <GlassCard style={styles.row}>
          <Text style={styles.label}>Push notifications</Text>
          <Switch value={pushEnabled} onValueChange={setPushEnabled} trackColor={{ true: colors.primary }} />
        </GlassCard>
        <GlassCard style={styles.row}>
          <Text style={styles.label}>Auto-translate chat</Text>
          <Switch value={translateEnabled} onValueChange={setTranslateEnabled} trackColor={{ true: colors.primary }} />
        </GlassCard>
        <Pressable onPress={() => Alert.alert('Blocked users', 'Manage blocked users in a future update.')}>
          <GlassCard style={styles.link}>
            <Text style={styles.label}>Blocked users</Text>
          </GlassCard>
        </Pressable>
        <Pressable onPress={() => Alert.alert('Privacy', 'Your data is encrypted and never sold.')}>
          <GlassCard style={styles.link}>
            <Text style={styles.label}>Privacy policy</Text>
          </GlassCard>
        </Pressable>
        <Pressable onPress={handleLogout}>
          <GlassCard style={styles.logout}>
            <Text style={styles.logoutText}>Log out</Text>
          </GlassCard>
        </Pressable>
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: spacing.lg, paddingTop: spacing.xl },
  title: { ...typography.h1, marginBottom: spacing.lg },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  link: { marginBottom: spacing.sm },
  label: { ...typography.body },
  logout: { marginTop: spacing.lg, alignItems: 'center' },
  logoutText: { color: colors.error, fontWeight: '600', fontSize: 16 },
});
