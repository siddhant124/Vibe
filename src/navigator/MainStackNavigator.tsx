import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ScreenNames } from '../common/ScreenNames';
import LoginScreen from '../screens/authScreens/LoginScreen';
import { Platform } from 'react-native';
import { ColorList } from '../constants/colors';
import PhoneLoginScreen from '../screens/authScreens/PhoneLoginScreen';
import DashboardBottomTabNavigaror from './DashboardBottomTabNavigaror';
import ProfileScreen from '../screens/dashboardScreens/Profile/ProfileScreen';
import SearchExploreScreen from '../screens/dashboardScreens/SearchSongs/SearchExploreScreen';
import ArtistsExploreScreen from '../screens/dashboardScreens/SearchSongs/ArtistsExploreScreen';
import AlbumDetailsScreen from '../screens/dashboardScreens/SearchSongs/AlbumDetailsScreen';
import ArtistDetailsScreen from '../screens/dashboardScreens/SearchSongs/ArtistDetailsScreen';
import PlaylistDetailsScreen from '../screens/dashboardScreens/SearchSongs/PlaylistDetailsScreen';
import YoutubeVideoPlayerScreen from '../screens/dashboardScreens/YoutubeImport/YoutubeVideoPlayerScreen';

const Stack = createNativeStackNavigator();

const MainStackNavigator = ({ user }: { user: any }) => {
  return (
    <Stack.Navigator
      initialRouteName={
        user ? ScreenNames.DashboardBottomTabNavigaror : ScreenNames.LoginScreen
      }
      screenOptions={{
        headerShown: false,
        statusBarStyle: Platform.OS === 'android' ? 'light' : undefined,
        statusBarBackgroundColor:
          Platform.OS === 'android' ? ColorList.black : undefined,
      }}
    >
      <Stack.Screen name={ScreenNames.LoginScreen} component={LoginScreen} />
      <Stack.Screen
        name={ScreenNames.PhoneLoginScreen}
        component={PhoneLoginScreen}
      />
      <Stack.Screen
        name={ScreenNames.DashboardBottomTabNavigaror}
        component={DashboardBottomTabNavigaror}
      />
      <Stack.Screen
        name={ScreenNames.ProfileScreen}
        component={ProfileScreen}
      />
      <Stack.Screen
        name={ScreenNames.SearchExploreScreen}
        component={SearchExploreScreen}
      />
      <Stack.Screen
        name={ScreenNames.AlbumDetailsScreen}
        component={AlbumDetailsScreen}
      />
      <Stack.Screen
        name={ScreenNames.ArtistsExploreScreen}
        component={ArtistsExploreScreen}
      />
      <Stack.Screen
        name={ScreenNames.ArtistDetailsScreen}
        component={ArtistDetailsScreen}
      />
      <Stack.Screen
        name={ScreenNames.PlaylistDetailsScreen}
        component={PlaylistDetailsScreen}
      />
      <Stack.Screen
        name={ScreenNames.YoutubeVideoPlayerScreen}
        component={YoutubeVideoPlayerScreen}
      />
    </Stack.Navigator>
  );
};

export default MainStackNavigator;
