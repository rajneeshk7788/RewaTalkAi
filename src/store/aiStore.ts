import { create } from 'zustand';
import type { AIMessage } from '../types';

interface AIState {
  messages: AIMessage[];
  personality: string;
  isTyping: boolean;
  addMessage: (msg: AIMessage) => void;
  setMessages: (msgs: AIMessage[]) => void;
  setPersonality: (id: string) => void;
  setIsTyping: (v: boolean) => void;
  clearChat: () => void;
}

export const useAIStore = create<AIState>((set) => ({
  messages: [],
  personality: 'friendly',
  isTyping: false,
  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
  setMessages: (messages) => set({ messages }),
  setPersonality: (personality) => set({ personality }),
  setIsTyping: (isTyping) => set({ isTyping }),
  clearChat: () => set({ messages: [] }),
}));
