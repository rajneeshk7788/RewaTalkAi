import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenBackground, GlassCard, GradientButton } from '../components';
import { COIN_PACKAGES, DAILY_REWARD_COINS, FREE_TIER, REFERRAL_BONUS_COINS } from '../constants';
import { useAuthStore } from '../store/authStore';
import { colors, spacing, typography } from '../theme';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

interface WalletScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Wallet'>;
}

export function WalletScreen({ navigation }: WalletScreenProps) {
  const user = useAuthStore((s) => s.user);

  return (
    <ScreenBackground>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Wallet</Text>
        {FREE_TIER && (
          <Text style={styles.freeBadge}>Free tier — demo coins & rewards only</Text>
        )}
        <GlassCard style={styles.balance}>
          <Text style={styles.balanceLabel}>Your balance</Text>
          <Text style={styles.balanceAmount}>🪙 {user?.coins ?? 0}</Text>
        </GlassCard>

        <GradientButton title={`Claim Daily +${DAILY_REWARD_COINS} coins`} onPress={() => {}} />
        <GlassCard style={styles.referral}>
          <Text style={styles.referralTitle}>Refer friends</Text>
          <Text style={styles.referralDesc}>
            Earn {REFERRAL_BONUS_COINS} coins per referral. Code: REWA-{user?.id?.slice(0, 6).toUpperCase()}
          </Text>
        </GlassCard>

        <Text style={styles.section}>Buy coins</Text>
        {COIN_PACKAGES.map((pkg) => (
          <GlassCard key={pkg.id} style={styles.package}>
            <View>
              <Text style={styles.pkgCoins}>🪙 {pkg.coins}</Text>
              <Text style={styles.pkgPrice}>${pkg.price}</Text>
            </View>
            <GradientButton
              title={FREE_TIER ? 'Demo' : 'Buy'}
              onPress={() => {}}
              style={styles.buyBtn}
              disabled={FREE_TIER}
            />
          </GlassCard>
        ))}

        <GradientButton
          title="⭐ Premium Plans"
          variant="outline"
          onPress={() => navigation.navigate('Subscription')}
          style={styles.mt}
        />
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: spacing.lg, paddingTop: spacing.xl },
  title: { ...typography.h1, marginBottom: spacing.sm },
  freeBadge: {
    ...typography.caption,
    color: colors.primaryLight,
    marginBottom: spacing.lg,
  },
  balance: { alignItems: 'center', marginBottom: spacing.lg, paddingVertical: spacing.xl },
  balanceLabel: { ...typography.caption },
  balanceAmount: { ...typography.h1, color: colors.gold, marginTop: 8 },
  referral: { marginVertical: spacing.lg },
  referralTitle: { ...typography.h3 },
  referralDesc: { ...typography.caption, marginTop: 8, lineHeight: 20 },
  section: { ...typography.h3, marginBottom: spacing.md },
  package: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  pkgCoins: { ...typography.h3 },
  pkgPrice: { ...typography.caption, color: colors.gold },
  buyBtn: { paddingVertical: 10, paddingHorizontal: 20 },
  mt: { marginTop: spacing.lg },
});
