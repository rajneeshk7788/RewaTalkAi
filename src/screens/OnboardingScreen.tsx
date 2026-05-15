import React, { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  View,
  ViewToken,
} from 'react-native';
import { ScreenBackground, GradientButton } from '../components';
import { colors, spacing, typography } from '../theme';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    emoji: '🎥',
    title: 'Random Video Calls',
    desc: 'Swipe to connect instantly with people worldwide in HD video.',
  },
  {
    id: '2',
    emoji: '💜',
    title: 'Meet Rewa AI',
    desc: 'Your AI companion with voice chat, flirty mode, and smart memory.',
  },
  {
    id: '3',
    emoji: '🌍',
    title: 'Interest Matching',
    desc: 'Match by hobbies, earn coins, unlock premium, and stay safe.',
  },
];

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [index, setIndex] = useState(0);
  const listRef = useRef<FlatList>(null);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems[0]?.index != null) setIndex(viewableItems[0].index);
    }
  ).current;

  const isLast = index === SLIDES.length - 1;

  return (
    <ScreenBackground>
      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
          </View>
        )}
      />
      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
        ))}
      </View>
      <View style={styles.footer}>
        <GradientButton
          title={isLast ? 'Get Started' : 'Next'}
          onPress={() => {
            if (isLast) onComplete();
            else listRef.current?.scrollToIndex({ index: index + 1 });
          }}
        />
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: 80,
  },
  emoji: { fontSize: 72, marginBottom: spacing.lg },
  title: { ...typography.h1, textAlign: 'center', marginBottom: spacing.md },
  desc: { ...typography.body, color: colors.textMuted, textAlign: 'center', lineHeight: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: spacing.lg },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.surfaceBorder },
  dotActive: { width: 24, backgroundColor: colors.primary },
  footer: { padding: spacing.lg, paddingBottom: spacing.xxl },
});
