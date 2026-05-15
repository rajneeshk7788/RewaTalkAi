import React, { useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from 'react-native';
import { ScreenBackground, InterestChip } from '../components';
import { AI_PERSONALITIES } from '../constants';
import { aiApi } from '../services/api';
import { useAIStore } from '../store/aiStore';
import { colors, spacing, typography } from '../theme';
import type { AIMessage } from '../types';

export function RewaAIScreen() {
  const { messages, personality, isTyping, addMessage, setPersonality, setIsTyping } =
    useAIStore();
  const [input, setInput] = useState('');
  const listRef = useRef<FlatList>(null);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg: AIMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };
    addMessage(userMsg);
    setInput('');
    setIsTyping(true);

    const history = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    try {
      const res = await aiApi.chat(userMsg.content, personality, history);
      const reply = (res.data as { reply: string }).reply;
      addMessage({
        id: `${Date.now()}-ai`,
        role: 'assistant',
        content: reply,
        timestamp: new Date().toISOString(),
      });
    } catch {
      addMessage({
        id: `${Date.now()}-ai`,
        role: 'assistant',
        content: getDemoReply(userMsg.content, personality),
        timestamp: new Date().toISOString(),
      });
    } finally {
      setIsTyping(false);
      setTimeout(() => listRef.current?.scrollToEnd(), 100);
    }
  };

  return (
    <ScreenBackground>
      <View style={styles.header}>
        <Text style={styles.title}>💜 Rewa AI</Text>
        <Text style={styles.subtitle}>Instant, human-like conversations</Text>
      </View>
      <View style={styles.personalities}>
        {AI_PERSONALITIES.map((p) => (
          <InterestChip
            key={p.id}
            label={`${p.emoji} ${p.label}`}
            selected={personality === p.id}
            onPress={() => setPersonality(p.id)}
          />
        ))}
      </View>
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.role === 'user' ? styles.userBubble : styles.aiBubble,
            ]}
          >
            <Text style={styles.bubbleText}>{item.content}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Say hi to Rewa! Try voice or text chat.</Text>
        }
      />
      {isTyping && <Text style={styles.typing}>Rewa is typing...</Text>}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={input}
            onChangeText={setInput}
            placeholder="Message Rewa AI..."
            placeholderTextColor={colors.textDim}
            onSubmitEditing={sendMessage}
          />
          <Pressable style={styles.sendBtn} onPress={sendMessage}>
            <Text style={styles.sendText}>Send</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenBackground>
  );
}

function getDemoReply(input: string, personality: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('hi') || lower.includes('hello'))
    return personality === 'flirty'
      ? "Hey you 😏 I've been waiting for someone interesting like you!"
      : "Hey! I'm Rewa — your AI companion. What's on your mind today?";
  if (lower.includes('love'))
    return "That's sweet! Tell me more about what makes you feel that way 💜";
  return "I hear you! Rewa AI is here for you — want to chat more, try voice mode, or match with someone live?";
}

const styles = StyleSheet.create({
  header: { padding: spacing.lg, paddingTop: spacing.xl },
  title: { ...typography.h2 },
  subtitle: { ...typography.caption, marginTop: 4 },
  personalities: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.lg },
  list: { padding: spacing.lg, flexGrow: 1 },
  bubble: {
    maxWidth: '85%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
  },
  bubbleText: { ...typography.body, fontSize: 15 },
  empty: { ...typography.caption, textAlign: 'center', marginTop: 40 },
  typing: { ...typography.small, paddingHorizontal: spacing.lg, color: colors.primaryLight },
  inputRow: {
    flexDirection: 'row',
    padding: spacing.md,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: colors.glassBorder,
  },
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
  sendBtn: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  sendText: { color: '#fff', fontWeight: '600' },
});
