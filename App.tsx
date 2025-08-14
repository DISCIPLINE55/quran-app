import React, { useEffect } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Provider as PaperProvider } from 'react-native-paper';
import SplashScreen from 'react-native-splash-screen';

import AppNavigator from './src/navigation/AppNavigator';
import { ThemeProvider } from './src/context/ThemeContext';
import { AuthProvider } from './src/context/AuthContext';
import { colors, darkTheme, lightTheme } from './src/constants/theme';

const App = (): JSX.Element => {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Hide splash screen after app initialization
    setTimeout(() => {
      SplashScreen.hide();
    }, 2000);
  }, []);

  const backgroundStyle = {
    backgroundColor: isDarkMode ? colors.dark.background : colors.light.background,
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <ThemeProvider>
        <AuthProvider>
          <PaperProvider theme={isDarkMode ? darkTheme : lightTheme}>
            <NavigationContainer>
              <StatusBar
                barStyle={isDarkMode ? 'light-content' : 'dark-content'}
                backgroundColor={backgroundStyle.backgroundColor}
              />
              <AppNavigator />
            </NavigationContainer>
          </PaperProvider>
        </AuthProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
