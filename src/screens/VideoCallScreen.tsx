import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FREE_TIER } from '../constants';
import { colors, spacing, typography } from '../theme';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../types';

interface VideoCallScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'VideoCall'>;
  route: RouteProp<RootStackParamList, 'VideoCall'>;
}

export function VideoCallScreen({ navigation, route }: VideoCallScreenProps) {
  const { channelName } = route.params;
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [speaker, setSpeaker] = useState(true);

  const endCall = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.remoteVideo}>
        <Text style={styles.placeholder}>
          {FREE_TIER ? 'Demo video call (free tier)' : 'HD Video — Agora Channel'}
        </Text>
        <Text style={styles.channel}>{channelName}</Text>
      </View>
      <View style={styles.localVideo}>
        <Text style={styles.localLabel}>You</Text>
      </View>
      <View style={styles.controls}>
        <Pressable style={styles.controlBtn} onPress={() => setMuted(!muted)}>
          <Ionicons name={muted ? 'mic-off' : 'mic'} size={28} color="#fff" />
        </Pressable>
        <Pressable style={styles.controlBtn} onPress={() => setVideoOff(!videoOff)}>
          <Ionicons name={videoOff ? 'videocam-off' : 'videocam'} size={28} color="#fff" />
        </Pressable>
        <Pressable style={[styles.controlBtn, styles.endBtn]} onPress={endCall}>
          <Ionicons name="call" size={28} color="#fff" />
        </Pressable>
        <Pressable style={styles.controlBtn} onPress={() => setSpeaker(!speaker)}>
          <Ionicons name={speaker ? 'volume-high' : 'volume-mute'} size={28} color="#fff" />
        </Pressable>
        <Pressable style={styles.controlBtn} onPress={() => navigation.navigate('Chat', { userId: 'peer', displayName: 'Match' })}>
          <Ionicons name="chatbubble" size={28} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  remoteVideo: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: { ...typography.h3, color: colors.textMuted },
  channel: { ...typography.small, marginTop: 8 },
  localVideo: {
    position: 'absolute',
    top: 60,
    right: 16,
    width: 100,
    height: 140,
    borderRadius: 12,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  localLabel: { ...typography.caption },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    paddingVertical: spacing.xl,
    paddingBottom: spacing.xxl,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  controlBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  endBtn: { backgroundColor: colors.error, transform: [{ rotate: '135deg' }] },
});
