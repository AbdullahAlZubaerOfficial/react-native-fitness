// src/components/FrequencyButton.tsx

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export default function FrequencyButton({ label, selected, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, selected && styles.selected]}
      onPress={onPress}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    paddingVertical: 16,
    marginHorizontal: 6,
    backgroundColor: '#f9f9f9',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: { backgroundColor: '#E3F2FF', borderColor: '#007AFF' },
  text: { fontSize: 16, color: '#666' },
  textSelected: { color: '#007AFF', fontWeight: '600' },
});