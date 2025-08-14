import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const colors = {
  primary: '#1C6758',
  secondary: '#009688',
  accent: '#FF9800',
  white: '#FFFFFF',
  gray: '#666666',
  lightGray: '#F0F0F0',
};

const AppSimple = () => {
  const [currentScreen, setCurrentScreen] = React.useState('home');

  const HomeScreen = () => (
    <View style={styles.screenContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Ass-haabul-Qur'an</Text>
        <Text style={styles.headerSubtitle}>Islamic Learning App</Text>
        <Text style={styles.arabicText}>السلام عليكم ورحمة الله وبركاته</Text>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Welcome to Islamic Learning</Text>
          <Text style={styles.welcomeText}>
            Discover the beauty of Islam through authentic teachings, 
            Quranic verses, duas, and comprehensive courses.
          </Text>
        </View>

        <View style={styles.featuresGrid}>
          <TouchableOpacity 
            style={[styles.featureCard, {backgroundColor: colors.primary}]}
            onPress={() => setCurrentScreen('quran')}
          >
            <Text style={styles.featureIcon}>📖</Text>
            <Text style={styles.featureTitle}>Quran</Text>
            <Text style={styles.featureDescription}>Read & Listen</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.featureCard, {backgroundColor: colors.secondary}]}
            onPress={() => setCurrentScreen('duas')}
          >
            <Text style={styles.featureIcon}>🤲</Text>
            <Text style={styles.featureTitle}>Duas</Text>
            <Text style={styles.featureDescription}>Daily Prayers</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.featureCard, {backgroundColor: colors.accent}]}
            onPress={() => setCurrentScreen('courses')}
          >
            <Text style={styles.featureIcon}>🎓</Text>
            <Text style={styles.featureTitle}>Courses</Text>
            <Text style={styles.featureDescription}>Learn & Grow</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.featureCard, {backgroundColor: '#9C27B0'}]}
            onPress={() => setCurrentScreen('prayer')}
          >
            <Text style={styles.featureIcon}>🕌</Text>
            <Text style={styles.featureTitle}>Prayer Times</Text>
            <Text style={styles.featureDescription}>Stay Connected</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dailyAyah}>
          <Text style={styles.dailyAyahTitle}>Daily Ayah</Text>
          <Text style={styles.ayahArabic}>
            إِنَّ مَعَ الْعُسْرِ يُسْرًا
          </Text>
          <Text style={styles.ayahTranslation}>
            "Indeed, with hardship comes ease."
          </Text>
          <Text style={styles.ayahReference}>- Quran 94:6</Text>
        </View>
      </ScrollView>
    </View>
  );

  const QuranScreen = () => (
    <View style={styles.screenContainer}>
      <View style={[styles.header, {backgroundColor: colors.primary}]}>
        <Text style={styles.headerTitle}>Quran Reader</Text>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.content}>
        {[
          {name: 'Al-Fatiha', arabic: 'الفاتحة', verses: 7},
          {name: 'Al-Baqarah', arabic: 'البقرة', verses: 286},
          {name: 'Ali Imran', arabic: 'آل عمران', verses: 200},
          {name: 'An-Nisa', arabic: 'النساء', verses: 176},
          {name: 'Al-Maidah', arabic: 'المائدة', verses: 120},
        ].map((surah, index) => (
          <View key={index} style={styles.surahCard}>
            <Text style={styles.surahName}>{surah.name}</Text>
            <Text style={styles.surahArabic}>{surah.arabic}</Text>
            <Text style={styles.surahInfo}>{surah.verses} verses</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const DuasScreen = () => (
    <View style={styles.screenContainer}>
      <View style={[styles.header, {backgroundColor: colors.secondary}]}>
        <Text style={styles.headerTitle}>Daily Duas</Text>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.content}>
        {[
          {
            title: 'Before Eating',
            arabic: 'بِسْمِ اللَّهِ وَعَلَى بَرَكَةِ اللَّهِ',
            translation: 'In the name of Allah and with the blessings of Allah.'
          },
          {
            title: 'After Eating', 
            arabic: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا',
            translation: 'Praise be to Allah Who has fed us and given us drink.'
          },
          {
            title: 'Before Sleeping',
            arabic: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا',
            translation: 'In Your name, O Allah, I die and I live.'
          }
        ].map((dua, index) => (
          <View key={index} style={styles.duaCard}>
            <Text style={styles.duaTitle}>{dua.title}</Text>
            <Text style={styles.duaArabic}>{dua.arabic}</Text>
            <Text style={styles.duaTranslation}>{dua.translation}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const CoursesScreen = () => (
    <View style={styles.screenContainer}>
      <View style={[styles.header, {backgroundColor: colors.accent}]}>
        <Text style={styles.headerTitle}>Islamic Courses</Text>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.content}>
        {[
          {title: 'Tajweed Mastery', duration: '12 weeks', students: '1247'},
          {title: 'Quran Memorization', duration: '24 weeks', students: '892'},
          {title: 'Tafseer Studies', duration: '20 weeks', students: '654'},
          {title: 'Arabic Language', duration: '18 weeks', students: '1156'},
        ].map((course, index) => (
          <View key={index} style={styles.courseCard}>
            <Text style={styles.courseTitle}>{course.title}</Text>
            <Text style={styles.courseDuration}>Duration: {course.duration}</Text>
            <Text style={styles.courseStudents}>Students: {course.students}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const PrayerScreen = () => (
    <View style={styles.screenContainer}>
      <View style={[styles.header, {backgroundColor: '#9C27B0'}]}>
        <Text style={styles.headerTitle}>Prayer Times</Text>
        <TouchableOpacity onPress={() => setCurrentScreen('home')}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
      </View>
      <ScrollView style={styles.content}>
        <View style={styles.locationCard}>
          <Text style={styles.locationText}>📍 Current Location: Your City</Text>
        </View>
        {[
          {name: 'Fajr', time: '5:30 AM', arabic: 'الفجر'},
          {name: 'Dhuhr', time: '12:45 PM', arabic: 'الظهر'},
          {name: 'Asr', time: '4:20 PM', arabic: 'العصر'},
          {name: 'Maghrib', time: '6:55 PM', arabic: 'المغرب'},
          {name: 'Isha', time: '8:15 PM', arabic: 'العشاء'},
        ].map((prayer, index) => (
          <View key={index} style={styles.prayerCard}>
            <View>
              <Text style={styles.prayerName}>{prayer.name}</Text>
              <Text style={styles.prayerArabic}>{prayer.arabic}</Text>
            </View>
            <Text style={styles.prayerTime}>{prayer.time}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'quran': return <QuranScreen />;
      case 'duas': return <DuasScreen />;
      case 'courses': return <CoursesScreen />;
      case 'prayer': return <PrayerScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      {renderCurrentScreen()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  screenContainer: {
    flex: 1,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 20,
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: colors.white,
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 16,
    marginTop: 5,
  },
  arabicText: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 16,
    marginTop: 5,
    textAlign: 'right',
  },
  backButton: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  welcomeCard: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 10,
  },
  welcomeText: {
    fontSize: 16,
    color: colors.gray,
    lineHeight: 22,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  featureCard: {
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  featureIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  featureTitle: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  featureDescription: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
  dailyAyah: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dailyAyahTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 15,
  },
  ayahArabic: {
    fontSize: 24,
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 35,
  },
  ayahTranslation: {
    fontSize: 16,
    color: colors.gray,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 5,
  },
  ayahReference: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: 'bold',
  },
  surahCard: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  surahName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
  surahArabic: {
    fontSize: 18,
    color: colors.gray,
  },
  surahInfo: {
    fontSize: 12,
    color: colors.gray,
  },
  duaCard: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  duaTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.secondary,
    marginBottom: 10,
  },
  duaArabic: {
    fontSize: 20,
    color: colors.primary,
    textAlign: 'right',
    marginBottom: 10,
    lineHeight: 30,
  },
  duaTranslation: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
  },
  courseCard: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.accent,
    marginBottom: 5,
  },
  courseDuration: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 3,
  },
  courseStudents: {
    fontSize: 14,
    color: colors.gray,
  },
  locationCard: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    color: colors.gray,
  },
  prayerCard: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prayerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9C27B0',
  },
  prayerArabic: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 2,
  },
  prayerTime: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.primary,
  },
});

export default AppSimple;
