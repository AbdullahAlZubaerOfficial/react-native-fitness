// src/screens/onboarding/FitnessGoalScreen.tsx (Step 2 of 7 – পুরো স্ক্রিন)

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
import GoalCard from '../components/GoalCard';
import { Link } from 'expo-router';

const goals = [
  {
    id: 'lose',
    title: 'Lose Weight',
    subtitle: 'Reduce body fat & get lean',
    imageUrl: 'https://www.shutterstock.com/image-photo/muscular-torso-strong-six-pack-600nw-2619092367.jpg', // shirtless abs
  },
  {
    id: 'maintain',
    title: 'Maintain Weight',
    subtitle: 'Stay fit & healthy',
    imageUrl: 'https://manflowyoga.com/wp-content/uploads/2020/07/Yoga-Vs-Weight-training-FEAT.jpg', // yoga/healthy lifestyle
  },
  {
    id: 'gain',
    title: 'Gain Weight',
    subtitle: 'Build muscle mass',
    imageUrl: 'https://cdn.muscleandstrength.com/sites/default/files/best_back_exercises_-_1200x630.jpg', // muscular back
  },
  {
    id: 'tone',
    title: 'Tone & Define',
    subtitle: 'Build lean muscle',
    imageUrl: 'https://cdn.betterme.world/articles/wp-content/uploads/2025/05/4722-beach-body-workout-plan-female.png', // toned beach body
  },
  {
    id: 'performance',
    title: 'Improve Performance',
    subtitle: 'Strength & endurance',
    imageUrl: 'https://cdn.outsideonline.com/wp-content/uploads/2020/05/13/strength-training-run_h.jpg', // athlete running/strength
  },
];

export default function FitnessGoalScreen({ navigation }) { // অথবা router যদি Expo Router ব্যবহার করো
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedGoal) {
      // পরের screen-এ যাও (যেমন training-style)
      navigation.navigate('training-style'); // অথবা router.push('/screens/training-style')
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar currentStep={2} totalSteps={7} />

      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Icon name="fitness-center" size={32} color="#007AFF" />
        </View>
        <Text style={styles.title}>Fitness Goal</Text>
        <Text style={styles.subtitle}>What's your primary objective?</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {goals.map((goal) => (
          <GoalCard
            key={goal.id}
            title={goal.title}
            subtitle={goal.subtitle}
            imageUrl={goal.imageUrl}
            selected={selectedGoal === goal.id}
            onPress={() => setSelectedGoal(goal.id)}
          />
        ))}
      </ScrollView>

      {/* Continue Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.backButton}>
          <Link href="/screens/OnboardingBasicInfoScreen" ><Icon name="arrow-back" size={24} color="#007AFF" /></Link>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.continueButton, !selectedGoal && styles.continueButtonDisabled]}
          onPress={handleContinue}
          disabled={!selectedGoal}
        >
         <Link href="/screens/TrainingStyleScreen" >  <Text style={styles.continueText}>Continue →</Text> </Link>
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