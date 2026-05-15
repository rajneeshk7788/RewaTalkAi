import React, { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ScreenBackground } from '../components';
import { colors, spacing, typography } from '../theme';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../types';

interface ChatScreenProps {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Chat'>;
  route: RouteProp<RootStackParamList, 'Chat'>;
}

export function ChatScreen({ route }: ChatScreenProps) {
  const { displayName } = route.params;
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hey! Nice to meet you 👋', sent: false },
    { id: '2', text: 'Hi! Great video call!', sent: true },
  ]);
  const [input, setInput] = useState('');
  const [translate, setTranslate] = useState(false);

  const send = () => {
    if (!input.trim()) return;
    setMessages((m) => [
      ...m,
      { id: Date.now().toString(), text: input, sent: true },
    ]);
    setInput('');
    if (translate) {
      setTimeout(() => {
        setMessages((m) => [
          ...m,
          {
            id: `${Date.now()}-tr`,
            text: `[Translated] ${input}`,
            sent: false,
          },
        ]);
      }, 500);
    }
  };

  return (
    <ScreenBackground>
      <View style={styles.header}>
        <Text style={styles.title}>{displayName}</Text>
        <Pressable onPress={() => setTranslate(!translate)}>
          <Text style={styles.translate}>{translate ? '🌐 ON' : '🌐 OFF'}</Text>
        </Pressable>
      </View>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.sent ? styles.sent : styles.received]}>
            <Text style={styles.bubbleText}>{item.text}</Text>
          </View>
        )}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Type a message..."
            placeholderTextColor={colors.textDim}
          />
          <Pressable style={styles.send} onPress={send}>
            <Text style={styles.sendText}>→</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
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
  title: { ...typography.h2 },
  translate: { ...typography.caption, color: colors.primaryLight },
  list: { padding: spacing.lg, flexGrow: 1 },
  bubble: { maxWidth: '80%', padding: 12, borderRadius: 16, marginBottom: 8 },
  sent: { alignSelf: 'flex-end', backgroundColor: colors.primary },
  received: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
  },
  bubbleText: { color: colors.text },
  inputRow: { flexDirection: 'row', padding: spacing.md, gap: 8 },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
  },
  send: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: { color: '#fff', fontSize: 20 },
});
