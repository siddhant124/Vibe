import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import {
  Animated,
  View,
  Text,
  useWindowDimensions,
  Pressable,
} from 'react-native';
import React, { useRef, useState } from 'react';
import {
  ArrowDownTrayIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  HeartIcon,
  MusicalNoteIcon,
  QueueListIcon,
  UserGroupIcon,
} from 'react-native-heroicons/outline';
import LayoutScreen from '../../../common/LayoutScreen';
import { SceneMap, TabView } from 'react-native-tab-view';
import AlbumsPage from './LibraryTabView/AlbumsPage';
import ArtistsPage from './LibraryTabView/ArtistsPage';
import DownloadsPage from './LibraryTabView/DownloadsPage';
import HistoryPage from './LibraryTabView/HistoryPage';
import LikedSongsPage from './LibraryTabView/LikedSongsPage';
import { styles } from '../../../styles/LibraryScreen.styles';
import PlayListPage from './LibraryTabView/PlayListPage';
import { useHistoryStore } from '../../../zustand/historyStore';
import { usePlaylistStore } from '../../../zustand/playlistStore';

const renderScene = SceneMap({
  liked: LikedSongsPage,
  playlist: PlayListPage,
  history: HistoryPage,
  albums: AlbumsPage,
  artists: ArtistsPage,
  downloads: DownloadsPage,
});

const routes = [
  { key: 'liked', title: 'Liked Songs' },
  { key: 'playlist', title: 'Playlists' },
  { key: 'history', title: 'Song History' },
  { key: 'albums', title: 'Liked Albums' },
  { key: 'artists', title: 'Liked Artists' },
  { key: 'downloads', title: 'Downloads' },
];

const menuIcons = [
  HeartIcon,
  QueueListIcon,
  ClockIcon,
  MusicalNoteIcon,
  UserGroupIcon,
  ArrowDownTrayIcon,
];

const LibraryScreen = () => {
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(1);
  const [menuCollapsed, setMenuCollapsed] = useState(false);
  const menuAnimation = useRef(new Animated.Value(0)).current;
  const historyCount = useHistoryStore(state => state.songHistory.list.length);
  const playlistCount = usePlaylistStore(state => state.playlists.length);
  const selectedRoute = routes[index];
  const itemCounts = [0, playlistCount, historyCount, 0, 0, 0];
  const railOpacity = menuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });
  const railOffset = menuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 18],
  });
  const toggleOffset = menuAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: [-60, 0],
  });

  const toggleMenu = () => {
    const nextCollapsed = !menuCollapsed;
    setMenuCollapsed(nextCollapsed);
    Animated.timing(menuAnimation, {
      toValue: nextCollapsed ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  };

  return (
    <LayoutScreen>
      <View style={styles.flexOne}>
        <View style={styles.screenHeader}>
          <Text style={styles.screenTitle}>
            {selectedRoute.title} ({itemCounts[index]})
          </Text>
        </View>

        <View style={styles.libraryContent}>
          <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: layout.width }}
            style={styles.tabView}
            // swipeEnabled={false}
            lazy
            lazyPreloadDistance={0}
            renderLazyPlaceholder={() => <View />}
            renderTabBar={() => null}
          />

          <View pointerEvents="box-none" style={styles.floatingMenu}>
            <Animated.View
              pointerEvents={menuCollapsed ? 'none' : 'auto'}
              style={{
                ...styles.menuRail,
                opacity: railOpacity,
                transform: [{ translateX: railOffset }],
              }}
            >
              {routes.map((route, i) => {
                const MenuIcon = menuIcons[i];

                return (
                  <Pressable
                    key={route.key}
                    style={({ pressed }) => [
                      styles.menuButton,
                      index === i && styles.activeMenuButton,
                      { transform: [{ scale: pressed ? 0.97 : 1 }] },
                    ]}
                    onPress={() => setIndex(i)}
                    accessibilityRole="button"
                    accessibilityLabel={route.title}
                    accessibilityState={{ selected: index === i }}
                  >
                    <MenuIcon
                      size={moderateScale(20)}
                      color={index === i ? '#111111' : '#B6B6BB'}
                    />
                  </Pressable>
                );
              })}
            </Animated.View>

            <Animated.View
              style={[
                styles.menuTogglePosition,
                { transform: [{ translateX: toggleOffset }] },
              ]}
            >
              <Pressable
                onPress={toggleMenu}
                style={[
                  styles.menuToggle,
                  menuCollapsed && styles.menuToggleCollapsed,
                ]}
                accessibilityRole="button"
                accessibilityLabel={menuCollapsed ? 'Expand tabs' : 'Collapse tabs'}
                accessibilityState={{ expanded: !menuCollapsed }}
                hitSlop={8}
              >
                {menuCollapsed ? (
                  <ChevronLeftIcon size={moderateScale(18)} color="#F5C98B" />
                ) : (
                  <ChevronRightIcon size={moderateScale(18)} color="#F5C98B" />
                )}
              </Pressable>
            </Animated.View>
          </View>
        </View>
      </View>
    </LayoutScreen>
  );
};

export default LibraryScreen;
