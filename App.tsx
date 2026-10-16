/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import { Appearance, StyleSheet } from 'react-native';
import SplashScreen from 'react-native-splash-screen';
import MainStackNavigator from './src/navigator/MainStackNavigator';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { ColorList } from './src/constants/colors';
import {
  onAuthStateChanged,
  getAuth,
  FirebaseAuthTypes,
} from '@react-native-firebase/auth';
import { ToastProvider } from 'react-native-toast-notifications';
import { Linking } from 'react-native';
import { useDeepLinkStore } from './src/zustand/deepLinkStore';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';

Appearance.setColorScheme('dark');

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: ColorList.black,
  },
});

const App = () => {
  const auth = getAuth();

  // Set an initializing state whilst Firebase connects
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);

  const setPendingDeepLink = useDeepLinkStore(
    state => state.setPendingDeepLink,
  );

  useEffect(() => {
    Linking.getInitialURL().then(url => {
      if (url) {
        setPendingDeepLink(url);
      }
    });

    const subscription = Linking.addEventListener('url', ({ url }) => {
      setPendingDeepLink(url);
    });

    return () => subscription.remove();
  }, []);

  // Handle user state changes
  function handleAuthStateChanged(userData: any) {
    setUser(userData);
    setTimeout(() => {
      SplashScreen.hide();
    }, 500);
    if (initializing) setInitializing(false);
  }

  useEffect(() => {
    GoogleSignin.configure({
      webClientId:
        '941568735692-co0gjsn7h4u7qupjjc2nkdt2g1mtfiem.apps.googleusercontent.com',
    });
    const subscriber = onAuthStateChanged(auth, handleAuthStateChanged);
    return subscriber;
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
    <GestureHandlerRootView style={styles.root}>
      <BottomSheetModalProvider>
        <ToastProvider
          duration={1500}
          animationType="slide-in"
          style={{ borderRadius: 99 }}
        >
          <SafeAreaProvider>
            <NavigationContainer theme={MyDarkTheme}>
              <MainStackNavigator user={user} />
            </NavigationContainer>
          </SafeAreaProvider>
        </ToastProvider>
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  );
};

export default App;
