// src/components/ProgressBar.tsx (তোমারটা ঠিক আছে, রাখো)

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: Props) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Step {currentStep} of {totalSteps}</Text>
      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${progress}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  text: { fontSize: 16, color: '#666', marginBottom: 8 },
  barBackground: { height: 6, backgroundColor: '#e0e0e0', borderRadius: 3 },
  barFill: { height: '100%', backgroundColor: '#007AFF', borderRadius: 3 },
});