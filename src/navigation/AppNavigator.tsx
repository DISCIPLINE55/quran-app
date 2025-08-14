import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialIcons';

import { RootStackParamList } from '../types';
import { colors } from '../constants/theme';

// Screens
import SplashScreen from '../screens/SplashScreen';
import OnBoardingScreen from '../screens/OnBoardingScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import QuranReaderScreen from '../screens/QuranReaderScreen';
import SurahListScreen from '../screens/SurahListScreen';
import SurahDetailScreen from '../screens/SurahDetailScreen';
import DuaListScreen from '../screens/DuaListScreen';
import DuaDetailScreen from '../screens/DuaDetailScreen';
import HadithListScreen from '../screens/HadithListScreen';
import HadithDetailScreen from '../screens/HadithDetailScreen';
import CoursesScreen from '../screens/CoursesScreen';
import CourseDetailScreen from '../screens/CourseDetailScreen';
import LessonDetailScreen from '../screens/LessonDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import PrayerTimesScreen from '../screens/PrayerTimesScreen';
import QiblaScreen from '../screens/QiblaScreen';
import AboutUsScreen from '../screens/AboutUsScreen';
import ContactUsScreen from '../screens/ContactUsScreen';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Tab Navigator for main app sections
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'HomeTab':
              iconName = 'home';
              break;
            case 'QuranTab':
              iconName = 'menu-book';
              break;
            case 'DuaTab':
              iconName = 'favorite';
              break;
            case 'CoursesTab':
              iconName = 'school';
              break;
            case 'ProfileTab':
              iconName = 'person';
              break;
            default:
              iconName = 'home';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopWidth: 1,
          borderTopColor: '#E0E0E0',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeScreen} 
        options={{ tabBarLabel: 'Home' }}
      />
      <Tab.Screen 
        name="QuranTab" 
        component={SurahListScreen} 
        options={{ tabBarLabel: 'Quran' }}
      />
      <Tab.Screen 
        name="DuaTab" 
        component={DuaListScreen} 
        options={{ tabBarLabel: 'Duas' }}
      />
      <Tab.Screen 
        name="CoursesTab" 
        component={CoursesScreen} 
        options={{ tabBarLabel: 'Courses' }}
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileScreen} 
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

// Drawer Navigator for additional features
const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        drawerActiveBackgroundColor: colors.primary + '20',
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: '#666',
        headerStyle: {
          backgroundColor: colors.primary,
        },
        headerTintColor: 'white',
      }}
    >
      <Drawer.Screen 
        name="MainTabs" 
        component={TabNavigator}
        options={{
          drawerLabel: 'Home',
          drawerIcon: ({ color }) => <Icon name="home" size={24} color={color} />,
          title: 'Ass-haabul-Qur\'an',
        }}
      />
      <Drawer.Screen 
        name="PrayerTimes" 
        component={PrayerTimesScreen}
        options={{
          drawerLabel: 'Prayer Times',
          drawerIcon: ({ color }) => <Icon name="access-time" size={24} color={color} />,
        }}
      />
      <Drawer.Screen 
        name="Qibla" 
        component={QiblaScreen}
        options={{
          drawerLabel: 'Qibla Direction',
          drawerIcon: ({ color }) => <Icon name="explore" size={24} color={color} />,
        }}
      />
      <Drawer.Screen 
        name="HadithList" 
        component={HadithListScreen}
        options={{
          drawerLabel: 'Hadith Collection',
          drawerIcon: ({ color }) => <Icon name="library-books" size={24} color={color} />,
        }}
      />
      <Drawer.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          drawerLabel: 'Settings',
          drawerIcon: ({ color }) => <Icon name="settings" size={24} color={color} />,
        }}
      />
      <Drawer.Screen 
        name="AboutUs" 
        component={AboutUsScreen}
        options={{
          drawerLabel: 'About Us',
          drawerIcon: ({ color }) => <Icon name="info" size={24} color={color} />,
        }}
      />
      <Drawer.Screen 
        name="ContactUs" 
        component={ContactUsScreen}
        options={{
          drawerLabel: 'Contact Us',
          drawerIcon: ({ color }) => <Icon name="contact-mail" size={24} color={color} />,
        }}
      />
    </Drawer.Navigator>
  );
};

// Main App Navigator
const AppNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Splash"
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="OnBoarding" component={OnBoardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Home" component={DrawerNavigator} />
      
      {/* Modal screens */}
      <Stack.Group screenOptions={{ presentation: 'modal' }}>
        <Stack.Screen name="QuranReader" component={QuranReaderScreen} />
        <Stack.Screen name="SurahDetail" component={SurahDetailScreen} />
        <Stack.Screen name="DuaDetail" component={DuaDetailScreen} />
        <Stack.Screen name="HadithDetail" component={HadithDetailScreen} />
        <Stack.Screen name="CourseDetail" component={CourseDetailScreen} />
        <Stack.Screen name="LessonDetail" component={LessonDetailScreen} />
      </Stack.Group>
    </Stack.Navigator>
  );
};

export default AppNavigator;
