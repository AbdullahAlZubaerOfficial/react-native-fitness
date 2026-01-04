// src/screens/onboarding/DietaryRestrictionsScreen.tsx (Step 7 of 7 – Final Step)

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
import RestrictionChip from '../components/RestrictionChip';
import ProgressBar from '../components/ProgressBar';
import { Link } from 'expo-router';


const allergies = [
  { id: 'nuts', title: 'Nuts', imageUrl: 'https://images.unsplash.com/photo-1606318801960-3595e5438e20?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'dairy', title: 'Dairy', imageUrl: 'https://images.unsplash.com/photo-1628082302099-9e6d45aa8d1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'gluten', title: 'Gluten', imageUrl: 'https://images.unsplash.com/photo-1509440153593-d8c33a283465?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'eggs', title: 'Eggs', imageUrl: 'https://images.unsplash.com/photo-1505253668825-7e9c9fe4a5fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'soy', title: 'Soy', imageUrl: 'https://images.unsplash.com/photo-1599587756813-4a7f8d3e7e1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'shellfish', title: 'Shellfish', imageUrl: 'https://images.unsplash.com/photo-1564422068490-4f2c5e8f4c5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

const dislikes = [
  { id: 'broccoli', title: 'Broccoli', imageUrl: 'https://images.unsplash.com/photo-1621294104224-1d82d0e6d3e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'fish', title: 'Fish', imageUrl: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'chicken', title: 'Chicken', imageUrl: 'https://images.unsplash.com/photo-1604503468506-02f9f7df6f19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'beans', title: 'Beans', imageUrl: 'https://images.unsplash.com/photo-1584270351054-5e5d5f6e6b9d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'mushrooms', title: 'Mushrooms', imageUrl: 'https://images.unsplash.com/photo-1504544751183-8a5e2e0d304d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  { id: 'spinach', title: 'Spinach', imageUrl: 'https://images.unsplash.com/photo-1610725664339-4e24c3c5e3e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
];

export default function DietaryRestrictionsScreen({ navigation }) { // অথবা useRouter()
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [selectedDislikes, setSelectedDislikes] = useState<string[]>([]);

  const toggleAllergy = (id: string) => {
    setSelectedAllergies(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleDislike = (id: string) => {
    setSelectedDislikes(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleComplete = () => {
    // Save data to storage / context / backend
    // Then navigate to Home or Dashboard
    navigation.navigate('home'); // or router.replace('/home')
  };

  return (
    <SafeAreaView style={styles.container}>
      <ProgressBar currentStep={7} totalSteps={7} />

      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Icon name="warning" size={32} color="#007AFF" />
        </View>
        <Text style={styles.title}>Dietary Restrictions</Text>
        <Text style={styles.subtitle}>Any allergies or foods to avoid?</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Allergies Section */}
        <Text style={styles.sectionTitle}>Allergies (Select all that apply)</Text>
        <View style={styles.chipsRow}>
          {allergies.map(item => (
            <RestrictionChip
              key={item.id}
              title={item.title}
              imageUrl={item.imageUrl}
              selected={selectedAllergies.includes(item.id)}
              onPress={() => toggleAllergy(item.id)}
            />
          ))}
        </View>

        {/* Dislikes Section */}
        <Text style={styles.sectionTitle}>Foods You Don't Like (Optional)</Text>
        <View style={styles.chipsRow}>
          {dislikes.map(item => (
            <RestrictionChip
              key={item.id}
              title={item.title}
              imageUrl={item.imageUrl}
              selected={selectedDislikes.includes(item.id)}
              onPress={() => toggleDislike(item.id)}
            />
          ))}
        </View>

        {/* Info Text */}
        <Text style={styles.infoText}>
          These preferences help us create better meal plans for you
        </Text>
      </ScrollView>

      {/* Bottom Complete Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.backButton}>
         <Link href="/screens/NutritionPreferencesScreen" >  <Icon name="arrow-back" size={24} color="#007AFF" /> </Link>
        </TouchableOpacity>

        <TouchableOpacity style={styles.completeButton} >
          <Link href="/screens/HomeScreen" > <Text style={styles.completeText}>Complete Setup→</Text> </Link>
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
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  infoText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 40,
    paddingHorizontal: 20,
  },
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
  completeButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
  },
  completeText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});