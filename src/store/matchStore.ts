import { create } from 'zustand';
import type { MatchCandidate } from '../types';

interface MatchState {
  queueStatus: 'idle' | 'searching' | 'matched';
  currentMatch: MatchCandidate | null;
  channelName: string | null;
  selectedInterests: string[];
  setQueueStatus: (status: MatchState['queueStatus']) => void;
  setCurrentMatch: (match: MatchCandidate | null) => void;
  setChannelName: (name: string | null) => void;
  toggleInterest: (interest: string) => void;
  reset: () => void;
}

export const useMatchStore = create<MatchState>((set, get) => ({
  queueStatus: 'idle',
  currentMatch: null,
  channelName: null,
  selectedInterests: [],
  setQueueStatus: (queueStatus) => set({ queueStatus }),
  setCurrentMatch: (currentMatch) => set({ currentMatch }),
  setChannelName: (channelName) => set({ channelName }),
  toggleInterest: (interest) => {
    const current = get().selectedInterests;
    const next = current.includes(interest)
      ? current.filter((i) => i !== interest)
      : [...current, interest];
    set({ selectedInterests: next });
  },
  reset: () =>
    set({
      queueStatus: 'idle',
      currentMatch: null,
      channelName: null,
    }),
}));
