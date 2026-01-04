// src/components/RestrictionChip.tsx

import React from 'react';
import { TouchableOpacity, Text, Image, StyleSheet } from 'react-native';

interface Props {
  title: string;
  selected: boolean;
  onPress: () => void;
  imageUrl: string;
}

export default function RestrictionChip({ title, selected, onPress, imageUrl }: Props) {
  return (
    <TouchableOpacity style={[styles.chip, selected && styles.selected]} onPress={onPress}>
      <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
      <Text style={[styles.title, selected && styles.titleSelected]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selected: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FF',
  },
  image: {
    width: 40,
    height: 40,
    borderRadius: 10,
    marginRight: 12,
  },
  title: { fontSize: 16, fontWeight: '600', color: '#333' },
  titleSelected: { color: '#007AFF' },
});