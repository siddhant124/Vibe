import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ScreenNames } from '../common/ScreenNames';
import LoginScreen from '../screens/authScreens/LoginScreen';
import { Platform } from 'react-native';
import MainScreen from '../screens/dashboardScreens/MainScreen';
import { ColorList } from '../constants/colors';

const Stack = createNativeStackNavigator();

const MainStackNavigator = ({ user }: { user: any }) => {
  console.log('first: ', user);
  return (
    <Stack.Navigator
      initialRouteName={user ? ScreenNames.MainScreen : ScreenNames.LoginScreen}
      screenOptions={{
        headerShown: false,
        statusBarStyle: Platform.OS === 'android' ? 'light' : undefined,
        statusBarBackgroundColor:
          Platform.OS === 'android' ? ColorList.black : undefined,
      }}
    >
      <Stack.Screen name={ScreenNames.LoginScreen} component={LoginScreen} />
      <Stack.Screen name={ScreenNames.MainScreen} component={MainScreen} />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
