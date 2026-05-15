import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenBackground, GlassCard } from '../components';
import { colors, spacing, typography } from '../theme';

const STATS = [
  { label: 'Active users', value: '12,450' },
  { label: 'Reports today', value: '23' },
  { label: 'Matches / min', value: '340' },
  { label: 'AI chats / hr', value: '2.1k' },
];

export function AdminScreen() {
  return (
    <ScreenBackground>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Admin Dashboard</Text>
        <Text style={styles.subtitle}>Moderation & analytics</Text>
        <View style={styles.grid}>
          {STATS.map((s) => (
            <GlassCard key={s.label} style={styles.stat}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </GlassCard>
          ))}
        </View>
        <GlassCard>
          <Text style={styles.section}>Recent reports</Text>
          <Text style={styles.item}>• User reported for spam — pending</Text>
          <Text style={styles.item}>• Inappropriate content — resolved</Text>
        </GlassCard>
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: spacing.lg, paddingTop: spacing.xl },
  title: { ...typography.h1 },
  subtitle: { ...typography.caption, marginBottom: spacing.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  stat: { width: '47%', alignItems: 'center', paddingVertical: spacing.lg },
  statValue: { ...typography.h2, color: colors.primaryLight },
  statLabel: { ...typography.small, marginTop: 4, textAlign: 'center' },
  section: { ...typography.h3, marginBottom: spacing.sm },
  item: { ...typography.caption, marginBottom: 6 },
});
