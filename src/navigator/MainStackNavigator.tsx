import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ScreenNames } from '../common/ScreenNames';
import LoginScreen from '../screens/authScreens/LoginScreen';
import { Platform } from 'react-native';
import MainScreen from '../screens/dashboardScreens/MainScreen';
import { ColorList } from '../constants/colors';
import PhoneLoginScreen from '../screens/authScreens/PhoneLoginScreen';

const Stack = createNativeStackNavigator();

const MainStackNavigator = ({ user }: { user: any }) => {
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
      <Stack.Screen
        name={ScreenNames.PhoneLoginScreen}
        component={PhoneLoginScreen}
      />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
