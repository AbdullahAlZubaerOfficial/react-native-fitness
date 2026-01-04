// src/screens/onboarding/TrainingStyleScreen.tsx (Step 3 of 7 – পুরো স্ক্রিন)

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
import TrainingStyleCard from '../components/TrainingStyleCard';
import ProgressBar from '../components/ProgressBar';
import { Link } from 'expo-router';


const stylesData = [
  {
    id: 'strength',
    title: 'Strength Training',
    imageUrl: 'https://domf5oio6qrcr.cloudfront.net/medialibrary/16625/p3-resistancetraining-n0626-gi1667647131.jpg',
  },
  {
    id: 'cardio',
    title: 'Cardio',
    imageUrl: 'https://www.fitnessgallery.com/wp-content/uploads/2016/03/True-Treadmill-Workout-Fitness-Gallery.jpg',
  },
  {
    id: 'hiit',
    title: 'HIIT',
    imageUrl: 'https://healthyeater.com/wp-content/uploads/2022/07/hiit-exercises.gif',
  },
  {
    id: 'yoga',
    title: 'Yoga',
    imageUrl: 'https://cdn.shopify.com/s/files/1/1497/9682/files/6.Downward_Dog.jpg?v=1680687335',
  },
  {
    id: 'pilates',
    title: 'Pilates',
    imageUrl: 'https://media.post.rvohealth.io/wp-content/uploads/2021/04/pilates-732x549-thumbnail.jpg',
  },
  {
    id: 'crossfit',
    title: 'CrossFit',
    imageUrl: 'https://www.crossfit.com/wp-content/uploads/2024/06/28104219/2024-Crossfit-Double-Under-Workout-Workout-Of-The-Day-1024x576.jpg',
  },
  {
    id: 'sports',
    title: 'Sports',
    imageUrl: 'https://img.freepik.com/premium-photo/soccer-team-football-sport-athlete-exercise-training-game-with-running-teamwork-outdoor-field-with-soccer-player-busy-with-fitness-workout-ball-sports-cardio-soccer-field_590464-100721.jpg',
  },
  {
    id: 'flexibility',
    title: 'Flexibility & Stretching',
    imageUrl: 'https://cloudimages.myyogateacher.com/dgerdfai4/image/upload/v1572073938/blog/posts/ph9pqmx0xrr8zask8m8j.png',
  },
];

export default function TrainingStyleScreen({ navigation }) { // অথবা useRouter() যদি Expo Router
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);

  const toggleSelect = (id: string) => {
    setSelectedStyles((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    if (selectedStyles.length > 0) {
      // পরের screen-এ যাও (যেমন dietary)
      navigation.navigate('dietary');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar currentStep={3} totalSteps={7} />

      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Icon name="directions-run" size={32} color="#007AFF" />
        </View>
        <Text style={styles.title}>Training Style</Text>
        <Text style={styles.subtitle}>
          What types of workouts do you prefer? (Select all that apply)
        </Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {stylesData.map((item) => (
          <TrainingStyleCard
            key={item.id}
            title={item.title}
            imageUrl={item.imageUrl}
            selected={selectedStyles.includes(item.id)}
            onPress={() => toggleSelect(item.id)}
          />
        ))}
      </ScrollView>

      {/* Bottom Continue Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.backButton}>
         <Link href="/screens/OnboardingFitnessGoalScreen" >  <Icon name="arrow-back" size={24} color="#007AFF" /> </Link>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.continueButton,
            selectedStyles.length === 0 && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={selectedStyles.length === 0}
        >
         <Link href="/screens/TrainingDetailsScreen">  <Text style={styles.continueText}>Continue →</Text> </Link>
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