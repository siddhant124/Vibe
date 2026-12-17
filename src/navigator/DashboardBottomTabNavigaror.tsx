import { moderateScale } from "react-native-size-matters";
/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ActivityIndicator, Pressable, View } from 'react-native';
import {
  CloudArrowDownIcon,
  HomeIcon,
  MagnifyingGlassIcon,
} from 'react-native-heroicons/outline';
import {
  CloudArrowDownIcon as CloudArrowDownIconSolid,
  MagnifyingGlassIcon as MagnifyingGlassIconSolid,
  HomeIcon as HomeIconSolid,
} from 'react-native-heroicons/solid';
import { ScreenNames } from '../common/ScreenNames';
import SearchSongScreen from '../screens/dashboardScreens/SearchSongs/SearchSongScreen';
import { ColorList } from '../constants/colors';
import { usePlayerStore } from '../zustand/playerStore';
import { CustomTabBar } from '../screens/dashboardScreens/CustomTabBar';
import LibraryScreen from '../screens/dashboardScreens/Library/LibraryScreen';
import MusicLibraryIcon from '../assets/vectorImages/MusicLibraryIcon';
import { ExpandedMusicPlayer } from '../screens/dashboardScreens/ExpandedMusicPlayer';
import HomeScreen from '../screens/dashboardScreens/Home/HomeScreen';
import YoutubeImportScreen from '../screens/dashboardScreens/YoutubeImport/YoutubeImportScreen';
import SongNotFoundModal from '../common/modal/SongNotFoundModal';
import { useDeepLinkStore } from '../zustand/deepLinkStore';
import { useUserStore } from '../zustand/userData';
import TrackPlayer, { Track } from 'react-native-track-player';
import { useToast } from 'react-native-toast-notifications';
import { addSongHistoryToFirebase } from '../services/addSongHistoryToFirebaseService';
import { getSongById } from '../services/songsService';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { mapZustandSongRespToTrackPlayer } from '../utils/Utility';
import { useQueueStore } from '../zustand/queueStore';
import { useSearchStore } from '../zustand/searchStore';
import { useHistoryStore } from '../zustand/historyStore';
import { useNavigation } from '@react-navigation/native';

const Tab = createBottomTabNavigator();
const TabBarButton = (props: any) => (
  <Pressable
    {...props}
    activeOpacity={1}
    style={({ pressed }) => [
      props.style,
      { transform: [{ scale: pressed ? 0.97 : 1 }] },
    ]}
  />
);

const ICONS = {
  [ScreenNames.HomeScreen]: {
    solid: HomeIconSolid,
    outline: HomeIcon,
  },
  [ScreenNames.SearchSongScreen]: {
    solid: MagnifyingGlassIconSolid,
    outline: MagnifyingGlassIcon,
  },
  [ScreenNames.YoutubeImportScreen]: {
    solid: CloudArrowDownIconSolid,
    outline: CloudArrowDownIcon,
  },
  [ScreenNames.LibraryScreen]: {
    solid: MusicLibraryIcon,
    outline: MusicLibraryIcon,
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
  return <IconComponent color={color} size={moderateScale(22)} />;
};

const DashboardBottomTabNavigaror = () => {
  const navigation = useNavigation<any>();
  const toast = useToast();

  const { isExpanded, sleepTimerEndAt, setSleepTimerEndAt } = usePlayerStore();
  const pendingDeepLink = useDeepLinkStore(state => state.pendingDeepLink);
  const user = useUserStore(state => state.user);

  useEffect(() => {
    if (!sleepTimerEndAt || sleepTimerEndAt <= 0) return;

    const remainingMs = sleepTimerEndAt - Date.now();
    if (remainingMs <= 0) {
      TrackPlayer.pause().catch(() => {});
      setSleepTimerEndAt(null);
      toast.show('Sleep timer ended — playback paused', { type: 'normal' });
      return;
    }

    const timer = setTimeout(() => {
      TrackPlayer.pause().catch(() => {});
      setSleepTimerEndAt(null);
      toast.show('Sleep timer ended — playback paused', { type: 'normal' });
    }, remainingMs);

    return () => clearTimeout(timer);
  }, [sleepTimerEndAt, setSleepTimerEndAt, toast]);

  const [showSongNotFoundBanner, setShowSongNotFoundBanner] = useState(false);
  const [showDeepLinkLoader, setShowDeepLinkLoader] = useState(false);

  const clearSongQueue = useQueueStore(state => state.clearSongQueue);
  const insertSongsInQueue = useQueueStore(state => state.insertSongsInQueue);
  const setActiveTrackAndId = usePlayerStore(state => state.setActiveTrackAndId);
  const setShouldAutoPlay = useSearchStore(state => state.setShouldAutoPlay);
  const appendSongHistory = useHistoryStore(state => state.appendSongHistory);
  const setPendingDeepLink = useDeepLinkStore(
    state => state.setPendingDeepLink,
  );

  const handleDeepLink = async (url: string) => {
    if (url.startsWith('trackplayer://notification.click')) return;
    setShowDeepLinkLoader(true);
    const match = url.match(/songId\/([^/?]+)/);
    if (!match || !match[1]) {
      setShowDeepLinkLoader(false);
      setShowSongNotFoundBanner(true);
      return;
    }
    const songId = match[1];
    try {
      if (!songId) {
        console.log('song not found');
        setShowSongNotFoundBanner(true);
        return;
      }
      const deepLinkSong: SongResponseType[] = await getSongById(songId);
      if (!deepLinkSong?.length) {
        setShowSongNotFoundBanner(true);
        return;
      }
      const newCurrentTrack: Track =
        mapZustandSongRespToTrackPlayer(deepLinkSong)[0];
      clearSongQueue();
      setShouldAutoPlay(true);
      insertSongsInQueue(deepLinkSong[0]);
      setActiveTrackAndId(newCurrentTrack);
      await TrackPlayer.reset();
      await TrackPlayer.add(newCurrentTrack);
      await TrackPlayer.setPlayWhenReady(true);
      await TrackPlayer.play();
      appendSongHistory([deepLinkSong[0]], 0, null);
      await addSongHistoryToFirebase(deepLinkSong[0]);
      setPendingDeepLink(null);
      setShowDeepLinkLoader(false);
    } catch (error) {
      console.log('Deep link handling failed', error);
      setPendingDeepLink(null);
      setShowSongNotFoundBanner(true);
      setShowDeepLinkLoader(false);
    } finally {
      setPendingDeepLink(null);
      setShowDeepLinkLoader(false);
    }
  };

  useEffect(() => {
    if (!user?.userID || !pendingDeepLink) {
      return;
    }

    handleDeepLink(pendingDeepLink);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingDeepLink, user?.userID]);

  const handleExploreMoreOnVibe = () => {
    setShowSongNotFoundBanner(false);
    navigation.navigate(ScreenNames.DashboardBottomTabNavigaror, {
      screen: ScreenNames.SearchSongScreen,
    });
  };

  const handleCloseBanner = () => {
    setShowSongNotFoundBanner(false);
  };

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
            backgroundColor: ColorList.black,
            elevation: 0,
            shadowOpacity: 0,
          },
          tabBarIcon: ({ focused, color }) =>
            renderTabBarIcon(route.name, focused, color),
          tabBarActiveTintColor: ColorList.accent,
          tabBarInactiveTintColor: ColorList.textMuted,
          tabBarButton: TabBarButton,
          tabBarLabel: (() => {
            switch (route.name) {
              case ScreenNames.HomeScreen:
                return 'Home';
              case ScreenNames.SearchSongScreen:
                return 'Search';
              case ScreenNames.YoutubeImportScreen:
                return 'YouTube';
              case ScreenNames.LibraryScreen:
                return 'Library';
              default:
                return route.name;
            }
          })(),
        })}
      >
        <Tab.Screen name={ScreenNames.HomeScreen} component={HomeScreen} />
        <Tab.Screen
          name={ScreenNames.SearchSongScreen}
          component={SearchSongScreen}
        />
        <Tab.Screen
          name={ScreenNames.YoutubeImportScreen}
          component={YoutubeImportScreen}
        />
        <Tab.Screen
          name={ScreenNames.LibraryScreen}
          component={LibraryScreen}
        />
      </Tab.Navigator>

      <SongNotFoundModal
        showSongNotFoundBanner={showSongNotFoundBanner}
        setShowSongNotFoundBanner={setShowSongNotFoundBanner}
        onPrimaryCTAClick={handleExploreMoreOnVibe}
        onSecondaryCTAClick={handleCloseBanner}
      />

      {showDeepLinkLoader && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.25)', // optional blur effect
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            elevation: 9999, // Android
          }}
        >
          <View
            style={{
              backgroundColor: '#151515',
              marginTop: moderateScale(90),
              borderWidth: 1,
              borderColor: '#2A2A2A',
              paddingHorizontal: moderateScale(22),
              paddingVertical: moderateScale(18),
              borderRadius: moderateScale(18),
            }}
          >
            <ActivityIndicator size="large" color={ColorList.white} />
          </View>
        </View>
      )}

      {/* FULL SCREEN OVERLAY */}
      {isExpanded && <ExpandedMusicPlayer />}
    </View>
  );
};

export default DashboardBottomTabNavigaror;
