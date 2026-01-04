import { Stack } from "expo-router";

export default function OnboardingLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OnboardingBasicInfoScreen" />
      <Stack.Screen name="OnboardingFitnessGoalScreen" />
           <Stack.Screen name="TrainingStyleScreen" />
      <Stack.Screen name="TrainingDetailsScreen" />
 
      <Stack.Screen name="DietaryRestrictionsScreen" />
      <Stack.Screen name="HomeScreen" />
      {/* অন্যান্য step যোগ করো */}
    </Stack>
  );
}