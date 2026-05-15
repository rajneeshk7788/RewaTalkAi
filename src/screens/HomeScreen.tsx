import React, { useCallback } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {
  ScreenBackground,
  GradientButton,
  GlassCard,
  InterestChip,
  Avatar,
} from '../components';
import { INTERESTS } from '../constants';
import { useAuthStore } from '../store/authStore';
import { useMatchStore } from '../store/matchStore';
import { colors, spacing, typography } from '../theme';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

const DEMO_MATCH = {
  id: 'match-demo',
  displayName: 'Sophia',
  age: 22,
  country: 'Brazil',
  interests: ['Music', 'Travel'],
  isOnline: true,
};

export function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const user = useAuthStore((s) => s.user);
  const {
    queueStatus,
    selectedInterests,
    toggleInterest,
    setQueueStatus,
    setCurrentMatch,
    setChannelName,
  } = useMatchStore();

  const translateX = useSharedValue(0);

  const startMatch = useCallback(() => {
    setQueueStatus('searching');
    setTimeout(() => {
      setQueueStatus('matched');
      setCurrentMatch(DEMO_MATCH);
      setChannelName(`rewatalk_demo_${Date.now()}`);
    }, 1500);
  }, [setQueueStatus, setCurrentMatch, setChannelName]);

  const skipMatch = useCallback(() => {
    setQueueStatus('searching');
    setTimeout(() => {
      setCurrentMatch({ ...DEMO_MATCH, displayName: 'Emma', country: 'UK' });
    }, 800);
  }, [setQueueStatus, setCurrentMatch]);

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
    })
    .onEnd((e) => {
      if (e.translationX < -120) {
        runOnJS(skipMatch)();
      }
      translateX.value = withSpring(0);
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { rotate: `${translateX.value / 30}deg` }],
  }));

  const joinCall = () => {
    const channel = useMatchStore.getState().channelName;
    if (!channel) return;
    navigation.navigate('VideoCall', { matchId: DEMO_MATCH.id, channelName: channel });
  };

  return (
    <ScreenBackground>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hey, {user?.displayName ?? 'there'} 👋</Text>
          <Text style={styles.coins}>🪙 {user?.coins ?? 0} coins</Text>
        </View>
        <GradientButton
          title="Wallet"
          variant="outline"
          onPress={() => navigation.navigate('Wallet')}
          style={styles.walletBtn}
        />
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.interests}>
        {INTERESTS.map((i) => (
          <InterestChip
            key={i}
            label={i}
            selected={selectedInterests.includes(i)}
            onPress={() => toggleInterest(i)}
          />
        ))}
      </ScrollView>

      <View style={styles.matchArea}>
        {queueStatus === 'idle' && (
          <GlassCard style={styles.card}>
            <Text style={styles.cardEmoji}>✨</Text>
            <Text style={styles.cardTitle}>Ready to connect?</Text>
            <Text style={styles.cardDesc}>Tap below to find someone new worldwide</Text>
            <GradientButton title="Start Random Match" onPress={startMatch} style={styles.mt} />
          </GlassCard>
        )}

        {queueStatus === 'searching' && (
          <GlassCard style={styles.card}>
            <Text style={styles.searching}>Searching...</Text>
            <Text style={styles.cardDesc}>Finding your perfect match</Text>
          </GlassCard>
        )}

        {queueStatus === 'matched' && (
          <GestureDetector gesture={pan}>
            <Animated.View style={cardStyle}>
              <GlassCard style={styles.card}>
                <Avatar name={DEMO_MATCH.displayName} size={80} online />
                <Text style={styles.cardTitle}>{DEMO_MATCH.displayName}, {DEMO_MATCH.age}</Text>
                <Text style={styles.cardDesc}>📍 {DEMO_MATCH.country}</Text>
                <Text style={styles.swipeHint}>← Swipe to skip</Text>
                <GradientButton title="Video Call" onPress={joinCall} style={styles.mt} />
                <GradientButton
                  title="Next"
                  variant="outline"
                  onPress={skipMatch}
                  style={styles.mtSm}
                />
              </GlassCard>
            </Animated.View>
          </GestureDetector>
        )}
      </View>

      {user?.isPremium ? null : (
        <GradientButton
          title="⭐ Go Premium"
          variant="outline"
          onPress={() => navigation.navigate('Subscription')}
          style={styles.premium}
        />
      )}
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  greeting: { ...typography.h3 },
  coins: { ...typography.caption, color: colors.gold, marginTop: 4 },
  walletBtn: { paddingVertical: 8, paddingHorizontal: 12 },
  interests: { paddingHorizontal: spacing.lg, maxHeight: 50, marginBottom: spacing.md },
  matchArea: { flex: 1, padding: spacing.lg, justifyContent: 'center' },
  card: { alignItems: 'center', paddingVertical: spacing.xl },
  cardEmoji: { fontSize: 48, marginBottom: spacing.md },
  cardTitle: { ...typography.h2, marginTop: spacing.md },
  cardDesc: { ...typography.caption, marginTop: spacing.sm, textAlign: 'center' },
  searching: { ...typography.h2, color: colors.primaryLight },
  swipeHint: { ...typography.small, marginTop: spacing.md, color: colors.textDim },
  mt: { marginTop: spacing.lg, alignSelf: 'stretch', width: '100%' },
  mtSm: { marginTop: spacing.sm, alignSelf: 'stretch', width: '100%' },
  premium: { margin: spacing.lg },
});
