import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, typography } from '../theme';

interface InterestChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
}

export function InterestChip({ label, selected, onPress }: InterestChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected && styles.chipSelected]}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.surfaceBorder,
    backgroundColor: colors.surface,
    marginRight: 8,
    marginBottom: 8,
  },
  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: 'rgba(168, 85, 247, 0.25)',
  },
  text: { ...typography.caption, color: colors.textMuted },
  textSelected: { color: colors.primaryLight, fontWeight: '600' },
});
