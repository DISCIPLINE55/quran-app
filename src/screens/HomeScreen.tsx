import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';

import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { colors, fonts, spacing, shadows } from '../constants/theme';
import { courses } from '../data/courses';

const { width } = Dimensions.get('window');

interface QuickAction {
  id: string;
  title: string;
  icon: string;
  color: string;
  screen: string;
}

const quickActions: QuickAction[] = [
  { id: '1', title: 'Read Quran', icon: 'menu-book', color: colors.primary, screen: 'SurahList' },
  { id: '2', title: 'Duas', icon: 'favorite', color: colors.secondary, screen: 'DuaList' },
  { id: '3', title: 'Prayer Times', icon: 'access-time', color: colors.tertiary, screen: 'PrayerTimes' },
  { id: '4', title: 'Qibla', icon: 'explore', color: colors.accent, screen: 'Qibla' },
];

const dailyAyahs = [
  "Indeed, with hardship comes ease. (Quran 94:6)",
  "And He found you lost and guided you. (Quran 93:7)",
  "Do not despair of the mercy of Allah. (Quran 39:53)",
  "Indeed, Allah is with the patient. (Quran 2:153)",
  "And He is with you wherever you are. (Quran 57:4)"
];

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { isDarkMode, settings } = useTheme();
  const [refreshing, setRefreshing] = useState(false);
  const [dailyAyah, setDailyAyah] = useState('');

  useEffect(() => {
    getDailyAyah();
  }, []);

  const getDailyAyah = () => {
    const today = new Date().getDate();
    const ayahIndex = today % dailyAyahs.length;
    setDailyAyah(dailyAyahs[ayahIndex]);
  };

  const onRefresh = () => {
    setRefreshing(true);
    getDailyAyah();
    setTimeout(() => setRefreshing(false), 1000);
  };

  const navigateToScreen = (screen: string) => {
    navigation.navigate(screen as never);
  };

  const themeStyles = {
    backgroundColor: isDarkMode ? colors.dark.background : colors.light.background,
    textColor: isDarkMode ? colors.dark.text : colors.light.text,
    cardColor: isDarkMode ? colors.dark.card : colors.light.card,
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeStyles.backgroundColor }]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={themeStyles.backgroundColor}
      />
      
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header with Greeting */}
        <LinearGradient
          colors={[colors.primary, colors.secondary]}
          style={styles.header}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Assalamu Alaikum</Text>
              <Text style={styles.userName}>{user?.name || 'Muslim Brother/Sister'}</Text>
              <Text style={styles.arabicGreeting}>السلام عليكم ورحمة الله وبركاته</Text>
            </View>
            <TouchableOpacity 
              style={styles.profileButton}
              onPress={() => navigateToScreen('Profile')}
            >
              <Icon name="person" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </LinearGradient>

        {/* Daily Ayah Card */}
        <View style={[styles.dailyAyahCard, { backgroundColor: themeStyles.cardColor }, shadows.medium]}>
          <View style={styles.dailyAyahHeader}>
            <Icon name="auto-awesome" size={24} color={colors.tertiary} />
            <Text style={[styles.dailyAyahTitle, { color: themeStyles.textColor }]}>
              Daily Ayah
            </Text>
          </View>
          <Text style={[styles.dailyAyahText, { color: themeStyles.textColor }]}>
            {dailyAyah}
          </Text>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: themeStyles.textColor }]}>
            Quick Actions
          </Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.quickActionButton, { backgroundColor: themeStyles.cardColor }, shadows.small]}
                onPress={() => navigateToScreen(action.screen)}
                activeOpacity={0.7}
              >
                <LinearGradient
                  colors={[action.color, action.color + 'AA']}
                  style={styles.quickActionIcon}
                >
                  <Icon name={action.icon} size={28} color="white" />
                </LinearGradient>
                <Text style={[styles.quickActionText, { color: themeStyles.textColor }]}>
                  {action.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Courses */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: themeStyles.textColor }]}>
              Featured Courses
            </Text>
            <TouchableOpacity onPress={() => navigateToScreen('Courses')}>
              <Text style={[styles.seeAllText, { color: colors.primary }]}>See All</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.coursesScroll}>
            {courses.slice(0, 3).map((course) => (
              <TouchableOpacity
                key={course.id}
                style={[styles.courseCard, { backgroundColor: themeStyles.cardColor }, shadows.medium]}
                onPress={() => navigation.navigate('CourseDetail', { courseId: course.id } as never)}
              >
                <LinearGradient
                  colors={[colors.primary + '20', colors.secondary + '20']}
                  style={styles.courseImagePlaceholder}
                >
                  <Icon name="school" size={32} color={colors.primary} />
                </LinearGradient>
                <Text style={[styles.courseTitle, { color: themeStyles.textColor }]} numberOfLines={2}>
                  {course.title}
                </Text>
                <Text style={[styles.courseInstructor, { color: colors.primary }]}>
                  {course.instructor}
                </Text>
                <View style={styles.courseStats}>
                  <View style={styles.courseStat}>
                    <Icon name="star" size={16} color={colors.tertiary} />
                    <Text style={[styles.courseStatText, { color: themeStyles.textColor }]}>
                      {course.rating}
                    </Text>
                  </View>
                  <View style={styles.courseStat}>
                    <Icon name="people" size={16} color={colors.accent} />
                    <Text style={[styles.courseStatText, { color: themeStyles.textColor }]}>
                      {course.enrolledStudents}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Islamic Quotes */}
        <View style={[styles.quotesCard, { backgroundColor: themeStyles.cardColor }, shadows.medium]}>
          <View style={styles.quotesHeader}>
            <Icon name="format-quote" size={24} color={colors.secondary} />
            <Text style={[styles.quotesTitle, { color: themeStyles.textColor }]}>
              Islamic Wisdom
            </Text>
          </View>
          <Text style={[styles.quoteText, { color: themeStyles.textColor }]}>
            "The best of people are those who benefit others."
          </Text>
          <Text style={[styles.quoteSource, { color: colors.primary }]}>
            - Prophet Muhammad (PBUH)
          </Text>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    fontFamily: fonts.medium,
    color: 'white',
  },
  userName: {
    fontSize: 22,
    fontFamily: fonts.bold,
    color: 'white',
    marginTop: spacing.xs,
  },
  arabicGreeting: {
    fontSize: 14,
    fontFamily: fonts.arabic,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: spacing.xs,
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dailyAyahCard: {
    margin: spacing.md,
    padding: spacing.lg,
    borderRadius: 16,
  },
  dailyAyahHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  dailyAyahTitle: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    marginLeft: spacing.sm,
  },
  dailyAyahText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  section: {
    margin: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: fonts.bold,
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: fonts.medium,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    width: (width - spacing.md * 3) / 2,
    padding: spacing.lg,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  quickActionText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
  coursesScroll: {
    marginLeft: -spacing.md,
  },
  courseCard: {
    width: 200,
    padding: spacing.md,
    borderRadius: 16,
    marginLeft: spacing.md,
  },
  courseImagePlaceholder: {
    height: 100,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  courseTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    marginBottom: spacing.xs,
  },
  courseInstructor: {
    fontSize: 14,
    fontFamily: fonts.regular,
    marginBottom: spacing.sm,
  },
  courseStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  courseStat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  courseStatText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    marginLeft: spacing.xs,
  },
  quotesCard: {
    margin: spacing.md,
    padding: spacing.lg,
    borderRadius: 16,
  },
  quotesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  quotesTitle: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    marginLeft: spacing.sm,
  },
  quoteText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    lineHeight: 24,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: spacing.sm,
  },
  quoteSource: {
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
  },
});

export default HomeScreen;
