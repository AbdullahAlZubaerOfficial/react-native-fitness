import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: true }}>
      <Stack.Screen name="index" options={{ title: "Home" }} />
      <Stack.Screen name="login" options={{ title: "Login" }} />
      <Stack.Screen name="signup" options={{ title: "Sign Up" }} />
      <Stack.Screen name="verify-email" options={{ title: "Verify Email" }} />
      <Stack.Screen name="verify-otp" options={{ title: "Verify OTP" }} />

      {/* Onboarding group – header hide করব এখানে না, নিচের _layout-এ করব */}
      <Stack.Screen name="(onboarding)" options={{ headerShown: false }} />
    </Stack>
  );
}