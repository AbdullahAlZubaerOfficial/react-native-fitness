// src/screens/onboarding/NutritionPreferencesScreen.tsx (Step 6 of 7)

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
import DietCard from '../components/DietCard';
import { Link } from 'expo-router';


const diets = [
  {
    id: 'regular',
    title: 'Regular Diet',
    subtitle: 'No specific restrictions',
    imageUrl: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'vegetarian',
    title: 'Vegetarian',
    subtitle: 'No meat or fish',
    imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'vegan',
    title: 'Vegan',
    subtitle: 'Plant-based only',
    imageUrl: 'https://images.unsplash.com/photo-1519996529931-283887d9531f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'keto',
    title: 'Keto',
    subtitle: 'Low-carb, high-fat',
    imageUrl: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'paleo',
    title: 'Paleo',
    subtitle: 'Whole foods focused',
    imageUrl: 'https://images.unsplash.com/photo-1505576399279-1ceb0dad8186?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mediterranean',
    title: 'Mediterranean',
    subtitle: 'Heart-healthy approach',
    imageUrl: 'https://images.unsplash.com/photo-1532768641073-503a250f9754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pescatarian',
    title: 'Pescatarian',
    subtitle: 'Fish but no meat',
    imageUrl: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'halal',
    title: 'Halal',
    subtitle: 'Islamic dietary laws',
    imageUrl: 'https://images.unsplash.com/photo-1593253784595-f0f55512c6e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
];

export default function NutritionPreferencesScreen({ navigation }) { // অথবা useRouter()
  const [selectedDiet, setSelectedDiet] = useState<string | null>(null);

  const handleContinue = () => {
    if (selectedDiet) {
      // পরের step-এ যাও (যেমন final step বা home)
      navigation.navigate('final-step');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar currentStep={6} totalSteps={7} />

      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Icon name="restaurant-menu" size={32} color="#007AFF" />
        </View>
        <Text style={styles.title}>Nutrition Preferences</Text>
        <Text style={styles.subtitle}>What's your dietary approach?</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {diets.map((diet) => (
          <DietCard
            key={diet.id}
            title={diet.title}
            subtitle={diet.subtitle}
            imageUrl={diet.imageUrl}
            selected={selectedDiet === diet.id}
            onPress={() => setSelectedDiet(diet.id)}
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
            !selectedDiet && styles.continueButtonDisabled,
          ]}
          onPress={handleContinue}
          disabled={!selectedDiet}
        >
           <Link href="/screens/DietaryRestrictionsScreen"> <Text style={styles.continueText}>Continue →</Text>   </Link>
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