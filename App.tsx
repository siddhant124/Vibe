/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import SplashScreen from 'react-native-splash-screen';
import MainStackNavigator from './src/navigator/MainStackNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { ColorList } from './src/constants/colors';
import { onAuthStateChanged, getAuth } from '@react-native-firebase/auth';

const App = () => {
  // Set an initializing state whilst Firebase connects
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState();

  // Handle user state changes
  function handleAuthStateChanged(userData: any) {
    setUser(userData);
    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '941568735692-co0gjsn7h4u7qupjjc2nkdt2g1mtfiem.apps.googleusercontent.com',
    });
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    SplashScreen.hide();
    return subscriber; // unsubscribe on unmount
  }, []);

  if (initializing) return null;

  const MyDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: ColorList.black,
    },
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer theme={MyDarkTheme}>
        <MainStackNavigator user={user} />
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
