// src/components/GoalCard.tsx (আপডেট করা – real online images দিয়ে)

import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet, View } from 'react-native';

interface Props {
  title: string;
  subtitle: string;
  selected: boolean;
  onPress: () => void;
  imageUrl: string; // নতুন prop – প্রত্যেক goal-এর জন্য আলাদা image
}

export default function GoalCard({ title, subtitle, selected, onPress, imageUrl }: Props) {
  return (
    <TouchableOpacity style={[styles.card, selected && styles.selected]} onPress={onPress}>
      <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: { borderColor: '#007AFF', backgroundColor: '#E3F2FF' },
  image: { width: '100%', height: 180, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center' },
});