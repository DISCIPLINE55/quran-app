import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings } from '../types';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
  settings: AppSettings;
  updateSettings: (newSettings: Partial<AppSettings>) => Promise<void>;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

const defaultSettings: AppSettings = {
  isDarkMode: false,
  fontSize: 'medium',
  language: 'en',
  notificationsEnabled: true,
  prayerTimesNotifications: true,
  dailyDuaReminder: true,
  autoPlayNextAyah: false,
  downloadQuality: 'medium',
};

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [settings, setSettings] = useState<AppSettings>(defaultSettings);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const storedSettings = await AsyncStorage.getItem('appSettings');
      if (storedSettings) {
        const parsedSettings = JSON.parse(storedSettings);
        setSettings({ ...defaultSettings, ...parsedSettings });
      } else {
        // Use system theme as default if no stored preference
        const initialSettings = {
          ...defaultSettings,
          isDarkMode: systemColorScheme === 'dark',
        };
        setSettings(initialSettings);
        await AsyncStorage.setItem('appSettings', JSON.stringify(initialSettings));
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const updateSettings = async (newSettings: Partial<AppSettings>) => {
    try {
      const updatedSettings = { ...settings, ...newSettings };
      setSettings(updatedSettings);
      await AsyncStorage.setItem('appSettings', JSON.stringify(updatedSettings));
    } catch (error) {
      console.error('Error updating settings:', error);
    }
  };

  const toggleTheme = async () => {
    const newIsDarkMode = !settings.isDarkMode;
    await updateSettings({ isDarkMode: newIsDarkMode });
  };

  const value: ThemeContextType = {
    isDarkMode: settings.isDarkMode,
    toggleTheme,
    settings,
    updateSettings,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
