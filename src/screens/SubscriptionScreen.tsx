import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenBackground, GlassCard, GradientButton } from '../components';
import { FREE_TIER } from '../constants';
import { colors, spacing, typography } from '../theme';

const PLANS = [
  {
    id: 'weekly',
    name: 'Weekly',
    price: 4.99,
    features: ['Unlimited matches', 'HD video', 'No ads'],
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: 14.99,
    popular: true,
    features: ['Everything in Weekly', 'Rewa AI Pro', 'Priority matching'],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: 79.99,
    features: ['Best value', 'All premium features', 'Exclusive badges'],
  },
];

export function SubscriptionScreen() {
  return (
    <ScreenBackground>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>⭐ Go Premium</Text>
        <Text style={styles.subtitle}>
          {FREE_TIER
            ? 'Free tier — preview plans (payments disabled)'
            : 'Unlock unlimited connections & Rewa AI Pro'}
        </Text>
        {PLANS.map((plan) => (
          <GlassCard key={plan.id} style={plan.popular ? [styles.plan, styles.popular] : styles.plan}>
            {plan.popular && <Text style={styles.popularBadge}>MOST POPULAR</Text>}
            <Text style={styles.planName}>{plan.name}</Text>
            <Text style={styles.price}>${plan.price}</Text>
            {plan.features.map((f) => (
              <Text key={f} style={styles.feature}>✓ {f}</Text>
            ))}
            <GradientButton
              title={FREE_TIER ? 'Coming soon' : 'Subscribe'}
              onPress={() => {}}
              style={styles.btn}
              disabled={FREE_TIER}
            />
          </GlassCard>
        ))}
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: spacing.lg, paddingTop: spacing.xl },
  title: { ...typography.h1 },
  subtitle: { ...typography.caption, marginBottom: spacing.lg },
  plan: { marginBottom: spacing.md },
  popular: { borderColor: colors.primary, borderWidth: 2 },
  popularBadge: {
    ...typography.small,
    color: colors.primaryLight,
    fontWeight: '700',
    marginBottom: 8,
  },
  planName: { ...typography.h2 },
  price: { ...typography.h1, fontSize: 28, color: colors.gold, marginVertical: 8 },
  feature: { ...typography.caption, marginBottom: 4 },
  btn: { marginTop: spacing.md },
});
