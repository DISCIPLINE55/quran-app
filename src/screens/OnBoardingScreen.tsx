import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

import { colors, fonts, spacing } from '../constants/theme';

const OnBoardingScreen: React.FC = () => {
  const navigation = useNavigation();

  const navigateToLogin = () => {
    navigation.navigate('Login' as never);
  };

  return (
    <LinearGradient
      colors={[colors.primary, colors.secondary]}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      
      <SafeAreaView style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>الله</Text>
          </View>
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.title}>Welcome to{'\n'}Ass-haabul-Qur'an</Text>
          <Text style={styles.subtitle}>Your Complete Islamic Learning Companion</Text>
          
          <View style={styles.featuresContainer}>
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>📖</Text>
              <Text style={styles.featureText}>Read & Listen to Quran</Text>
            </View>
            
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>🤲</Text>
              <Text style={styles.featureText}>Daily Duas & Prayers</Text>
            </View>
            
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>🎓</Text>
              <Text style={styles.featureText}>Islamic Courses & Learning</Text>
            </View>
            
            <View style={styles.feature}>
              <Text style={styles.featureIcon}>🕌</Text>
              <Text style={styles.featureText}>Prayer Times & Qibla</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.getStartedButton} onPress={navigateToLogin}>
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
          
          <Text style={styles.skipText} onPress={navigateToLogin}>
            Skip for now
          </Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: spacing.xxl,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  logoText: {
    fontSize: 32,
    color: 'white',
    fontFamily: fonts.arabicBold,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontFamily: fonts.bold,
    color: 'white',
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  featuresContainer: {
    width: '100%',
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: spacing.md,
    width: 40,
    textAlign: 'center',
  },
  featureText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: 'white',
    flex: 1,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  getStartedButton: {
    backgroundColor: 'white',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  getStartedText: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    color: colors.primary,
  },
  skipText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: 'rgba(255, 255, 255, 0.7)',
    textDecorationLine: 'underline',
  },
});

export default OnBoardingScreen;
