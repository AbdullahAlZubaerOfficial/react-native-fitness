import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ProgressBar from '../components/ProgressBar';
import { Link } from 'expo-router';

export default function OnboardingBasicInfoScreen({ navigation }) {
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other' | null>(null);
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const handleNext = () => {
    navigation.navigate('FitnessGoal');
  };

  return (
    <View style={styles.container}>
      <ProgressBar currentStep={1} totalSteps={7} />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.iconCircle}><Icon name="person" size={30} color="#007AFF" /></View>
          <Text style={styles.title}>Basic Information</Text>
          <Text style={styles.subtitle}>Help us personalize your experience</Text>
        </View>

        <Text style={styles.label}>Age</Text>
        <TextInput style={styles.input} placeholder="Enter your age" keyboardType="numeric" value={age} onChangeText={setAge} />

        <Text style={styles.label}>Gender</Text>
        <View style={styles.genderRow}>
          {['Male', 'Female', 'Other'].map((g) => (
            <TouchableOpacity
              key={g}
              style={[styles.genderBtn, gender === g && styles.genderBtnSelected]}
              onPress={() => setGender(g as any)}
            >
              <Text style={[styles.genderText, gender === g && styles.genderTextSelected]}>{g}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Height (m)</Text>
        <TextInput style={styles.input} placeholder="e.g., 1.75" keyboardType="decimal-pad" value={height} onChangeText={setHeight} />

        <Text style={styles.label}>Current Weight (kg)</Text>
        <TextInput style={styles.input} placeholder="e.g., 70" keyboardType="decimal-pad" value={weight} onChangeText={setWeight} />
      </View>

      <TouchableOpacity style={styles.continueBtn} onPress={handleNext}>
         <Link href="/screens/OnboardingFitnessGoalScreen" >  <Text style={styles.continueText}>Continue →</Text> </Link>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { flex: 1, paddingHorizontal: 20 },
  header: { alignItems: 'center', marginBottom: 40 },
  iconCircle: { width: 60, height: 60, backgroundColor: '#E3F2FF', borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold' },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center' },
  label: { fontSize: 16, marginBottom: 8, marginTop: 20 },
  input: { height: 50, backgroundColor: '#f5f5f5', borderRadius: 12, paddingHorizontal: 16, fontSize: 16 },
  genderRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  genderBtn: { flex: 1, height: 50, borderWidth: 1, borderColor: '#ddd', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginHorizontal: 5 },
  genderBtnSelected: { borderColor: '#007AFF', backgroundColor: '#E3F2FF' },
  genderText: { fontSize: 16 },
  genderTextSelected: { color: '#007AFF', fontWeight: '600' },
  continueBtn: { backgroundColor: '#007AFF', margin: 20, paddingVertical: 16, borderRadius: 30, alignItems: 'center' },
  continueText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});