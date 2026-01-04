import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { Link, useRouter } from 'expo-router'; // এটা দিয়ে navigation করব

export default function LoginScreen() {
  const router = useRouter();
  

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [agreed, setAgreed] = React.useState(false);



  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      {/* Logo */}
      <Image
        source={{ uri: 'https://via.placeholder.com/60/blue/white?text=Logo' }}
        style={styles.logo}
      />

      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Start your fitness journey today</Text>

      {/* Email */}
      <View style={styles.inputContainer}>
        <Icon name="mail-outline" size={24} color="#aaa" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#aaa"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      {/* Password */}
      <View style={styles.inputContainer}>
        <Icon name="lock-outline" size={24} color="#aaa" style={styles.inputIcon} />
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#aaa"
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Icon name={showPassword ? 'visibility' : 'visibility-off'} size={24} color="#aaa" />
        </TouchableOpacity>
      </View>

<TouchableOpacity style={styles.loginButton}>
     <Link href="/screens/OnboardingBasicInfoScreen" >  <Text style={styles.loginButtonText}>Login</Text> </Link>
    </TouchableOpacity>

      {/* বাকি অংশ (Apple sign in, sign up link ইত্যাদি) */}
      <Text style={styles.orText}>or sign in with</Text>

      <TouchableOpacity style={styles.appleButton}>
        <Icon name="apple" size={30} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.signUpText}>
        Don't have an account? <Text style={styles.linkText}>Sign up</Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: { padding: 20, alignItems: 'center', flexGrow: 1, backgroundColor: '#fff' },
  logo: { width: 60, height: 60, marginTop: 40, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 30 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 50,
    width: '100%',
  },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 16 },
  loginButton: {
    backgroundColor: '#007AFF',
    borderRadius: 30,
    paddingVertical: 15,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  loginButtonText: { color: '#fff', fontSize: 18, fontWeight: '600' },
  orText: { color: '#aaa', marginVertical: 20 },
  appleButton: {
    backgroundColor: '#000',
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  signUpText: { fontSize: 16, color: '#666' },
  linkText: { color: '#007AFF', fontWeight: '600' },
});