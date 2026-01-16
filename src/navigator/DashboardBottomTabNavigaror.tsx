/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Pressable, View } from 'react-native';
import {
  HomeIcon,
  MagnifyingGlassIcon,
  UserIcon,
} from 'react-native-heroicons/outline';
import {
  MagnifyingGlassIcon as MagnifyingGlassIconSolid,
  HomeIcon as HomeIconSolid,
  UserIcon as UserIconSolid,
} from 'react-native-heroicons/solid';
import { ScreenNames } from '../common/ScreenNames';
import SearchSongScreen from '../screens/dashboardScreens/SearchSongs/SearchSongScreen';
import ProfileScreen from '../screens/dashboardScreens/Profile/ProfileScreen';
import { ColorList } from '../constants/colors';
import { usePlayerStore } from '../zustand/playerStore';
import { CustomTabBar } from '../screens/dashboardScreens/CustomTabBar';
import LibraryScreen from '../screens/dashboardScreens/Library/LibraryScreen';
import MusicLibraryIcon from '../assets/vectorImages/MusicLibraryIcon';
import { ExpandedMusicPlayer } from '../screens/dashboardScreens/ExpandedMusicPlayer';
import MainScreen from '../screens/dashboardScreens/Home/MainScreen';

const Tab = createBottomTabNavigator();
const TabBarButton = (props: any) => (
  <Pressable
    {...props}
    activeOpacity={1}
    style={({ pressed }) => [
      props.style,
      { transform: [{ scale: pressed ? 0.9 : 1 }] },
    ]}
  />
);

const ICONS = {
  [ScreenNames.MainScreen]: {
    solid: HomeIconSolid,
    outline: HomeIcon,
  },
  [ScreenNames.SearchSongScreen]: {
    solid: MagnifyingGlassIconSolid,
    outline: MagnifyingGlassIcon,
  },
  [ScreenNames.LibraryScreen]: {
    solid: MusicLibraryIcon,
    outline: MusicLibraryIcon,
  },
  [ScreenNames.ProfileScreen]: {
    solid: UserIconSolid,
    outline: UserIcon,
  },
};

const renderTabBarIcon = (
  routeName: string,
  focused: boolean,
  color: string,
) => {
  const iconSet = ICONS[routeName];
  if (!iconSet) {
    return null;
  }
  const IconComponent = focused ? iconSet.solid : iconSet.outline;
  return <IconComponent color={color} size={22} />;
};

const DashboardBottomTabNavigaror = () => {
  const { isExpanded } = usePlayerStore();

  return (
    <View
      style={{
        flex: 1,
      }}
    >
      <Tab.Navigator
        tabBar={props => <CustomTabBar {...props} />}
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            borderColor: ColorList.gray1,
            borderWidth: 1,
            backgroundColor: ColorList.black,
            elevation: 0,
            shadowOpacity: 0,
          },
          tabBarIcon: ({ focused, color }) =>
            renderTabBarIcon(route.name, focused, color),
          tabBarActiveTintColor: ColorList.white,
          tabBarInactiveTintColor: ColorList.gray5,
          tabBarButton: TabBarButton,
          tabBarLabel: (() => {
            switch (route.name) {
              case ScreenNames.MainScreen:
                return 'Home';
              case ScreenNames.SearchSongScreen:
                return 'Search';
              case ScreenNames.LibraryScreen:
                return 'Library';
              case ScreenNames.ProfileScreen:
                return 'Me';
              default:
                return route.name;
            }
          })(),
        })}
      >
        <Tab.Screen name={ScreenNames.MainScreen} component={MainScreen} />
        <Tab.Screen
          name={ScreenNames.SearchSongScreen}
          component={SearchSongScreen}
        />
        <Tab.Screen
          name={ScreenNames.LibraryScreen}
          component={LibraryScreen}
        />
        <Tab.Screen
          name={ScreenNames.ProfileScreen}
          component={ProfileScreen}
          // options={({ route }) => {
          //   const routeName = getFocusedRouteNameFromRoute(route);

          //   // Hide tab bar on 'Details' screen
          //   if (routeName === ScreenNames.SettingsScreen) {
          //     return {
          //       tabBarStyle: { display: 'none' },
          //     };
          //   }

          //   return {};
          // }}
        />
      </Tab.Navigator>

      {/* FULL SCREEN OVERLAY */}
      {isExpanded && <ExpandedMusicPlayer />}
    </View>
  );
};

export default DashboardBottomTabNavigaror;
