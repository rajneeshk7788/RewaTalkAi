import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors, gradients, typography } from '../theme';

interface SplashScreenProps {
  onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);
  const pulse = useSharedValue(1);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 800 });
    scale.value = withTiming(1, { duration: 800 });
    pulse.value = withRepeat(
      withSequence(withTiming(1.08, { duration: 600 }), withTiming(1, { duration: 600 })),
      -1,
      true
    );
    const t = setTimeout(() => onFinishRef.current(), 2500);
    return () => clearTimeout(t);
  }, [opacity, scale, pulse]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value * pulse.value }],
  }));

  return (
    <View style={styles.container}>
      <LinearGradient colors={[...gradients.dark]} style={StyleSheet.absoluteFill} />
      <Animated.View style={logoStyle}>
        <LinearGradient colors={[...gradients.primary]} style={styles.logo}>
          <Text style={styles.logoText}>R</Text>
        </LinearGradient>
        <Text style={styles.title}>RewaTalk</Text>
        <Text style={styles.subtitle}>Connect • Chat • Rewa AI</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  logo: {
    width: 88,
    height: 88,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 20,
  },
  logoText: { fontSize: 44, fontWeight: '900', color: '#fff' },
  title: { ...typography.h1, textAlign: 'center', letterSpacing: 1 },
  subtitle: { ...typography.caption, textAlign: 'center', marginTop: 8 },
});
