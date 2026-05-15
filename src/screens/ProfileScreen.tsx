import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenBackground, GlassCard, GradientButton, Avatar, InterestChip } from '../components';
import { useAuthStore } from '../store/authStore';
import { colors, spacing, typography } from '../theme';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const user = useAuthStore((s) => s.user);

  return (
    <ScreenBackground>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Avatar name={user?.displayName ?? 'U'} size={96} online />
          <Text style={styles.name}>{user?.displayName}</Text>
          {user?.isPremium && <Text style={styles.badge}>⭐ Premium</Text>}
          <Text style={styles.meta}>
            {user?.age ? `${user.age} • ` : ''}{user?.country ?? 'Worldwide'}
          </Text>
          <Text style={styles.bio}>{user?.bio ?? 'Add a bio to stand out ✨'}</Text>
        </View>

        <GlassCard style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{user?.followersCount ?? 0}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{user?.followingCount ?? 0}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{user?.coins ?? 0}</Text>
            <Text style={styles.statLabel}>Coins</Text>
          </View>
        </GlassCard>

        <Text style={styles.section}>Interests</Text>
        <View style={styles.interests}>
          {(user?.interests ?? ['Music', 'Travel']).map((i) => (
            <InterestChip key={i} label={i} selected />
          ))}
        </View>

        <GradientButton title="Wallet & Coins" onPress={() => navigation.navigate('Wallet')} />
        <GradientButton
          title="Settings"
          variant="outline"
          onPress={() => navigation.navigate('Settings')}
          style={styles.mt}
        />
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: spacing.lg, paddingTop: spacing.xl },
  header: { alignItems: 'center', marginBottom: spacing.lg },
  name: { ...typography.h1, fontSize: 26, marginTop: spacing.md },
  badge: { color: colors.gold, marginTop: 4, fontWeight: '600' },
  meta: { ...typography.caption, marginTop: 4 },
  bio: { ...typography.body, color: colors.textMuted, textAlign: 'center', marginTop: spacing.sm },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: spacing.lg },
  stat: { alignItems: 'center' },
  statNum: { ...typography.h2, color: colors.primaryLight },
  statLabel: { ...typography.small, marginTop: 4 },
  section: { ...typography.h3, marginBottom: spacing.sm },
  interests: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: spacing.lg },
  mt: { marginTop: spacing.sm },
});
