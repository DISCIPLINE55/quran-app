export interface User {
  id: string;
  name: string;
  email: string;
  profileImage?: string;
  enrolledCourses: string[];
  completedLessons: string[];
  bookmarkedSurahs: number[];
  favoriteReciter: string;
  createdAt: Date;
}

export interface Surah {
  number: number;
  name: string;
  englishName: string;
  englishNameTranslation: string;
  numberOfAyahs: number;
  revelationType: 'Meccan' | 'Medinan';
  ayahs?: Ayah[];
}

export interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  manzil: number;
  page: number;
  ruku: number;
  hizbQuarter: number;
  sajda: boolean | object;
  audio?: string;
  translation?: string;
}

export interface Dua {
  id: number;
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
  category?: string;
  isFavorite?: boolean;
}

export interface Hadith {
  title: string;
  arabic: string;
  transliteration: string;
  translation: string;
  reference: string;
  narrator?: string;
  theme?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  lessons: Lesson[];
  thumbnail: string;
  enrolledStudents: number;
  rating: number;
  isEnrolled?: boolean;
  progress?: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  videoUrl?: string;
  audioUrl?: string;
  duration: string;
  isCompleted?: boolean;
  order: number;
  content: string;
}

export interface PrayerTime {
  fajr: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  sunrise: string;
  sunset: string;
}

export interface QiblaDirection {
  direction: number;
  distance: number;
}

export interface Reciter {
  id: string;
  name: string;
  style: string;
  language: string;
  image?: string;
}

export interface AudioPlayer {
  isPlaying: boolean;
  currentSurah?: Surah;
  currentReciter?: Reciter;
  duration: number;
  position: number;
  isLoading: boolean;
}

export interface AppSettings {
  isDarkMode: boolean;
  fontSize: 'small' | 'medium' | 'large';
  language: 'en' | 'ar' | 'fr' | 'ha' | 'yo';
  notificationsEnabled: boolean;
  prayerTimesNotifications: boolean;
  dailyDuaReminder: boolean;
  autoPlayNextAyah: boolean;
  downloadQuality: 'low' | 'medium' | 'high';
}

export interface NavigationProps {
  navigation: any;
  route: any;
}

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface SearchResult {
  type: 'surah' | 'ayah' | 'dua' | 'hadith';
  id: string | number;
  title: string;
  content: string;
  reference?: string;
}

export interface LocationInfo {
  latitude: number;
  longitude: number;
  city: string;
  country: string;
}

export type RootStackParamList = {
  Splash: undefined;
  OnBoarding: undefined;
  Auth: undefined;
  Login: undefined;
  Register: undefined;
  Home: undefined;
  QuranReader: { surahNumber?: number };
  SurahList: undefined;
  SurahDetail: { surahNumber: number };
  DuaList: undefined;
  DuaDetail: { duaId: number };
  HadithList: undefined;
  HadithDetail: { hadithId: number };
  Courses: undefined;
  CourseDetail: { courseId: string };
  LessonDetail: { lessonId: string };
  Profile: undefined;
  Settings: undefined;
  PrayerTimes: undefined;
  Qibla: undefined;
  AboutUs: undefined;
  ContactUs: undefined;
};
