// src/screens/HomeScreen.tsx – Exact React Native code for your fitness app home dashboard

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.welcomeText}>Welcome back,</Text>
            <Text style={styles.userName}>Alex Johnson</Text>
          </View>
          <View style={styles.liveSession}>
            <View style={styles.liveIndicator}>
              <View style={styles.liveDot} />
              <Text style={styles.liveText}>Live session</Text>
            </View>
            <TouchableOpacity style={styles.joinButton}>
              <Text style={styles.joinText}>Join</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Goals & Streak */}
        <View style={styles.goalsContainer}>
          <View style={styles.goalCard}>
            <Text style={styles.goalLabel}>Goal</Text>
            <View style={styles.progressCircle}>
              <Text style={styles.progressText}>3/5</Text>
            </View>
            <Text style={styles.goalSub}>Calories</Text>
            <Text style={styles.goalValue}>450</Text>
          </View>

          <View style={styles.streakCard}>
            <Text style={styles.streakLabel}>Streak</Text>
            <Text style={styles.streakDays}>7 days</Text>
            <Icon name="local-fire-department" size={40} color="#FF6B6B" />
          </View>
        </View>

        {/* Today's Progress */}
        <View style={styles.progressSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Progress</Text>
            <Text style={styles.progressPercent}>75% Complete</Text>
          </View>

          <View style={styles.progressItem}>
            <Text style={styles.progressLabel}>Workouts</Text>
            <Text style={styles.progressValue}>2/3</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <LinearGradient
              colors={['#4CAF50', '#8BC34A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressBar, { width: '66%' }]}
            />
          </View>

          <View style={styles.progressItem}>
            <Text style={styles.progressLabel}>Water Intake</Text>
            <Text style={styles.progressValue}>6.8 glasses</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <LinearGradient
              colors={['#2196F3', '#03A9F4']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressBar, { width: '85%' }]}
            />
          </View>

          <View style={styles.progressItem}>
            <Text style={styles.progressLabel}>Calories</Text>
            <Text style={styles.progressValue}>1,500/2,200</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <LinearGradient
              colors={['#FF9800', '#FFC107']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressBar, { width: '68%' }]}
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }}
                style={styles.actionImage}
              />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>AI Workout Plan</Text>
                <Text style={styles.actionSub}>Tailored for your goals</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }}
                style={styles.actionImage}
              />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>AI Meal Plan</Text>
                <Text style={styles.actionSub}>Healthy & nutritious</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }}
                style={styles.actionImage}
              />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>AI Assistant</Text>
                <Text style={styles.actionSub}>Connect with coach</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }}
                style={styles.actionImage}
              />
              <View style={styles.actionTextContainer}>
                <Text style={styles.actionTitle}>Find Trainer</Text>
                <Text style={styles.actionSub}>Connect with expert</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recommended */}
        <View style={styles.recommended}>
          <View style={styles.recommendedHeader}>
            <Text style={styles.sectionTitle}>Recommended for You</Text>
            <TouchableOpacity>
              <Text style={styles.viewAll}>View All</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.recommendedCard}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }}
              style={styles.recommendedImage}
            />
            <View style={styles.recommendedText}>
              <Text style={styles.recommendedTitle}>Upper Body Strength</Text>
              <Text style={styles.recommendedDuration}>45 mins • 350 cal • 12 exercises</Text>
            </View>
            <TouchableOpacity style={styles.startWorkoutButton}>
              <Text style={styles.startWorkoutText}>Start Workout</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItemActive}>
          <Icon name="home" size={28} color="#007AFF" />
          <Text style={styles.navTextActive}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="fitness-center" size={28} color="#aaa" />
          <Text style={styles.navText}>Workouts</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="chat" size={28} color="#aaa" />
          <Text style={styles.navText}>AI Chat</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="person" size={28} color="#aaa" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f8f9fa' 
  },
  scrollContent: {
    paddingBottom: 80, // Space for bottom nav
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerLeft: {
    flex: 1,
  },
  welcomeText: { 
    fontSize: 14, 
    color: '#666' 
  },
  userName: { 
    fontSize: 24, 
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginTop: 2,
  },
  liveSession: { 
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: '#f0f9ff',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 10,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  liveDot: { 
    width: 8, 
    height: 8, 
    backgroundColor: '#4CAF50', 
    borderRadius: 4, 
    marginRight: 6,
  },
  liveText: { 
    fontSize: 12, 
    color: '#333', 
    fontWeight: '500',
  },
  joinButton: { 
    backgroundColor: '#007AFF', 
    paddingHorizontal: 16, 
    paddingVertical: 6, 
    borderRadius: 16,
    minWidth: 60,
  },
  joinText: { 
    color: '#fff', 
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
  },

  // Goals & Streak
  goalsContainer: { 
    flexDirection: 'row', 
    paddingHorizontal: 20, 
    marginTop: 20,
    marginBottom: 20,
  },
  goalCard: { 
    flex: 1, 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    padding: 20, 
    marginRight: 12, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  progressCircle: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: '#E3F2FF', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginVertical: 12,
  },
  progressText: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    color: '#007AFF' 
  },
  goalLabel: { 
    fontSize: 14, 
    color: '#666',
    fontWeight: '500',
  },
  goalSub: { 
    fontSize: 12, 
    color: '#888', 
    marginTop: 8,
  },
  goalValue: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    marginTop: 4,
    color: '#1a1a1a',
  },
  streakCard: { 
    width: 120, 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    padding: 20, 
    alignItems: 'center', 
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  streakLabel: { 
    fontSize: 14, 
    color: '#666',
    fontWeight: '500',
  },
  streakDays: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginVertical: 8,
    color: '#1a1a1a',
  },

  // Progress Section
  progressSection: { 
    paddingHorizontal: 20, 
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: { 
    fontSize: 20, 
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  progressPercent: { 
    fontSize: 16, 
    color: '#4CAF50', 
    fontWeight: '600',
  },
  progressItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 8,
  },
  progressLabel: { 
    fontSize: 16, 
    color: '#333',
    fontWeight: '500',
  },
  progressValue: { 
    fontSize: 16, 
    fontWeight: '600',
    color: '#1a1a1a',
  },
  progressBarContainer: { 
    height: 10, 
    backgroundColor: '#eee', 
    borderRadius: 5, 
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressBar: { 
    height: '100%', 
    borderRadius: 5,
  },

  // Quick Actions
  quickActions: { 
    paddingHorizontal: 20, 
    marginBottom: 20,
  },
  actionsGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'space-between',
  },
  actionCard: { 
    width: (width - 48) / 2, 
    backgroundColor: '#fff', 
    borderRadius: 16, 
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  actionImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  actionTextContainer: {
    padding: 12,
  },
  actionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  actionSub: { 
    fontSize: 12, 
    color: '#666',
  },

  // Recommended
  recommended: { 
    paddingHorizontal: 20, 
    marginBottom: 20,
  },
  recommendedHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAll: { 
    fontSize: 14, 
    color: '#007AFF', 
    fontWeight: '600',
  },
  recommendedCard: { 
    backgroundColor: '#fff', 
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  recommendedImage: {
    width: '100%',
    height: 160,
    resizeMode: 'cover',
  },
  recommendedText: {
    padding: 16,
  },
  recommendedTitle: { 
    fontSize: 18, 
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  recommendedDuration: { 
    fontSize: 14, 
    color: '#666',
  },
  startWorkoutButton: {
    backgroundColor: '#007AFF',
    margin: 16,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  startWorkoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Bottom Navigation
  bottomNav: { 
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  navItem: { 
    flex: 1, 
    alignItems: 'center',
    paddingVertical: 8,
  },
  navItemActive: { 
    flex: 1, 
    alignItems: 'center',
    paddingVertical: 8,
  },
  navText: { 
    fontSize: 12, 
    color: '#aaa',
    marginTop: 4,
  },
  navTextActive: { 
    fontSize: 12, 
    color: '#007AFF', 
    fontWeight: '600',
    marginTop: 4,
  },
});