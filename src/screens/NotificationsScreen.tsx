import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { ScreenBackground, GlassCard } from '../components';
import { colors, spacing, typography } from '../theme';
import type { Notification } from '../types';

const DEMO: Notification[] = [
  { id: '1', type: 'match', title: 'New match!', body: 'Sophia wants to video chat', read: false, createdAt: '2m ago' },
  { id: '2', type: 'reward', title: 'Daily reward', body: 'Claim your 25 coins', read: false, createdAt: '1h ago' },
  { id: '3', type: 'follow', title: 'New follower', body: 'Emma started following you', read: true, createdAt: '3h ago' },
];

export function NotificationsScreen() {
  return (
    <ScreenBackground>
      <Text style={styles.title}>Notifications</Text>
      <FlatList
        data={DEMO}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <GlassCard style={!item.read ? [styles.card, styles.unread] : styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardBody}>{item.body}</Text>
            <Text style={styles.time}>{item.createdAt}</Text>
          </GlassCard>
        )}
      />
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.h2, padding: spacing.lg, paddingTop: spacing.xl },
  list: { padding: spacing.lg, gap: spacing.sm },
  card: { marginBottom: spacing.sm },
  unread: { borderColor: colors.primary },
  cardTitle: { ...typography.h3, fontSize: 16 },
  cardBody: { ...typography.caption, marginTop: 4 },
  time: { ...typography.small, marginTop: 8 },
});
