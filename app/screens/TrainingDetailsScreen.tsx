// src/screens/onboarding/TrainingDetailsScreen.tsx (Step 4 of 7)

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ProgressBar from '../components/ProgressBar';
import FrequencyButton from '../components/FrequencyButton';
import EquipmentCard from '../components/EquipmentCard';
import { Link } from 'expo-router';


const frequencies = [
  { id: '1-2', label: '1-2 days' },
  { id: '3-4', label: '3-4 days' },
  { id: '5-6', label: '5-6 days' },
  { id: '7', label: '7 days' },
];

const equipment = [
  {
    id: 'none',
    title: 'No Equipment (Bodyweight)',
    imageUrl: 'https://learn.athleanx.com/wp-content/uploads/2020/07/BODYWEIGHT-LEGS.jpg',
  },
  {
    id: 'dumbbells',
    title: 'Dumbbells',
    imageUrl: 'https://hips.hearstapps.com/hmg-prod/images/arm-exercises-with-weights-668d2259826b5.jpg',
  },
  {
    id: 'bands',
    title: 'Resistance Bands',
    imageUrl: 'https://www.delnorhfc.com/wp-content/uploads/sites/12/2024/09/PWM-2968513_Oct8_BandWorkouts_Image-1024x683.jpg',
  },
  {
    id: 'fullgym',
    title: 'Full Gym Access',
    imageUrl: 'https://vasafitness.com/wp-content/uploads/2025/02/Gym-Machine-Workout-Routine-and-Tips-Images.jpg',
  },
  {
    id: 'homegym',
    title: 'Home Gym Setup',
    imageUrl: 'http://tonal.com/cdn/shop/articles/Home-Gym-Hero.jpg?v=1742330456',
  },
];

export default function TrainingDetailsScreen({ navigation }) { // অথবা useRouter()
  const [selectedFrequency, setSelectedFrequency] = useState<string | null>(null);
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);

  const toggleEquipment = (id: string) => {
    setSelectedEquipment((prev) =>
      prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selectedFrequency && selectedEquipment.length > 0) {
      // পরের স্টেপে নিয়ে যাও
      navigation.navigate('next-step'); // e.g., dietary বা অন্য
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar currentStep={4} totalSteps={7} />

      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Icon name="calendar-today" size={32} color="#007AFF" />
        </View>
        <Text style={styles.title}>Training Details</Text>
        <Text style={styles.subtitle}>How often can you train?</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Frequency */}
        <Text style={styles.sectionTitle}>Weekly Training Frequency</Text>
        <View style={styles.frequencyRow}>
          {frequencies.map((freq) => (
            <FrequencyButton
              key={freq.id}
              label={freq.label}
              selected={selectedFrequency === freq.id}
              onPress={() => setSelectedFrequency(freq.id)}
            />
          ))}
        </View>

        {/* Equipment */}
        <Text style={styles.sectionTitle}>
          Available Equipment (Select all that apply)
        </Text>
        {equipment.map((item) => (
          <EquipmentCard
            key={item.id}
            title={item.title}
            imageUrl={item.imageUrl}
            selected={selectedEquipment.includes(item.id)}
            onPress={() => toggleEquipment(item.id)}
          />
        ))}
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.continueButton,
            (!selectedFrequency || selectedEquipment.length === 0) && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedFrequency || selectedEquipment.length === 0}
        >
         <Link href="/screens/FitnessLevelScreen" >  <Text style={styles.continueText}>Continue →</Text> </Link>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { alignItems: 'center', paddingHorizontal: 20, marginBottom: 20 },
  iconCircle: {
    width: 60,
    height: 60,
    backgroundColor: '#E3F2FF',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginTop: 8 },
  scrollView: { flex: 1, paddingHorizontal: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 24, marginBottom: 12 },
  frequencyRow: { flexDirection: 'row', justifyContent: 'space-between' },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  backButton: { padding: 10 },
  continueButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
  },
  continueButtonDisabled: { backgroundColor: '#ccc' },
  continueText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});