// src/screens/onboarding/FitnessLevelScreen.tsx (Step 5 of 7)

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
import FitnessLevelCard from '../components/FitnessLevelCard';
import { Link } from 'expo-router';


const levels = [
  {
    id: 'beginner',
    title: 'Beginner',
    subtitle: 'New to fitness or returning after a break',
    imageUrl: 'https://media.istockphoto.com/id/1300511945/photo/young-woman-doing-yoga-at-home.jpg?s=612x612&w=0&k=20&c=8p4Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8Z8',
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    subtitle: 'Regular training for 6+ months',
    imageUrl: 'https://media.istockphoto.com/id/1286391263/photo/fit-woman-exercising-with-dumbbells-in-gym.jpg?s=612x612&w=0&k=20&c=example-intermediate',
  },
  {
    id: 'advanced',
    title: 'Advanced',
    subtitle: 'Training consistently for 2+ years',
    imageUrl: 'https://media.istockphoto.com/id/1296326111/photo/muscular-man-lifting-weights-in-gym.jpg?s=612x612&w=0&k=20&c=example-advanced',
  },
  {
    id: 'expert',
    title: 'Expert/Athlete',
    subtitle: 'Professional or competitive level',
    imageUrl: 'https://media.istockphoto.com/id/1304246567/photo/athlete-running-on-track.jpg?s=612x612&w=0&k=20&c=example-expert',
  },
];

export default function FitnessLevelScreen({ navigation }) { // অথবা useRouter()
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedLevel) {
      // পরের step-এ যাও (যেমন dietary বা next)
      navigation.navigate('next-step');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar currentStep={5} totalSteps={7} />

      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Icon name="trending-up" size={32} color="#007AFF" />
        </View>
        <Text style={styles.title}>Fitness Level</Text>
        <Text style={styles.subtitle}>What's your current fitness experience?</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {levels.map((level) => (
          <FitnessLevelCard
            key={level.id}
            title={level.title}
            subtitle={level.subtitle}
            imageUrl={level.imageUrl}
            selected={selectedLevel === level.id}
            onPress={() => setSelectedLevel(level.id)}
          />
        ))}
      </ScrollView>

      {/* Bottom Continue Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.backButton}>
          <Icon name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.continueButton,
            !selectedLevel && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedLevel}
        >
         <Link href="/screens/NutritionPreferencesScreen" >  <Text style={styles.continueText}>Continue →</Text> </Link>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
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