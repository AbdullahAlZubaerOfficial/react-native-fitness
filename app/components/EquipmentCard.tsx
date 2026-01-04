// src/components/EquipmentCard.tsx

import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet } from 'react-native';

interface Props {
  title: string;
  selected: boolean;
  onPress: () => void;
  imageUrl: string;
}

export default function EquipmentCard({ title, selected, onPress, imageUrl }: Props) {
  return (
    <TouchableOpacity style={[styles.card, selected && styles.selected]} onPress={onPress}>
      <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: { borderColor: '#007AFF', backgroundColor: '#E3F2FF' },
  image: {
    width: 80,
    height: 80,
    borderRadius: 12,
    marginRight: 16,
  },
  title: { fontSize: 18, fontWeight: '600', flex: 1 },
});