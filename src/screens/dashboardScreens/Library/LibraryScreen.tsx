import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  useWindowDimensions,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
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
import LinearGradient from "react-native-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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
  const insets = useSafeAreaInsets();
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(1);
  const historyCount = useHistoryStore(state => state.songHistory.list.length);
  const playlistCount = usePlaylistStore(state => state.playlists.length);
  const selectedRoute = routes[index];
  const itemCounts = [0, playlistCount, historyCount, 0, 0, 0];
  const firstVisibleIndex = Math.max(
    0,
    Math.min(index - 1, routes.length - 3),
  );
  const visibleRoutes = routes.slice(firstVisibleIndex, firstVisibleIndex + 3);

  return (
    <LayoutScreen>
      <View style={styles.flexOne}>
        <LinearGradient
          colors={['#24170F', '#120F12', '#0B0B0B']}
          locations={[0, 0.42, 1]}
          style={[
            styles.heroGlow,
            {
              top: -insets.top,
              height: '110%',
            },
          ]}
          pointerEvents="none"
        />
        <View style={styles.screenHeader}>
          <View style={styles.headerContent}>
            <Text numberOfLines={1} style={styles.screenTitle}>
              {selectedRoute.title} {itemCounts[index] > 0 ? `(${itemCounts[index]})` : ''}
            </Text>
            <View style={styles.tabControls}>
              <Pressable
                onPress={() => setIndex(Math.max(0, index - 1))}
                disabled={index === 0}
                accessibilityRole="button"
                accessibilityLabel="Previous library tabs"
                accessibilityState={{ disabled: index === 0 }}
                hitSlop={8}
                style={styles.tabArrow}
              >
                <ChevronLeftIcon
                  size={moderateScale(18)}
                  color={index === 0 ? '#55555B' : '#F5C98B'}
                />
              </Pressable>
              <View style={styles.tabIconGroup}>
                {visibleRoutes.map((route, offset) => {
                  const routeIndex = firstVisibleIndex + offset;
                  const MenuIcon = menuIcons[routeIndex];
                  const isSelected = index === routeIndex;

                  return (
                    <Pressable
                      key={route.key}
                      onPress={() => setIndex(routeIndex)}
                      accessibilityRole="button"
                      accessibilityLabel={route.title}
                      accessibilityState={{ selected: isSelected }}
                      hitSlop={4}
                      style={[
                        styles.tabIconButton,
                        isSelected && styles.activeTabIconButton,
                      ]}
                    >
                      <MenuIcon
                        size={moderateScale(18)}
                        color={isSelected ? '#111111' : '#B6B6BB'}
                      />
                    </Pressable>
                  );
                })}
              </View>
              <Pressable
                onPress={() => setIndex(Math.min(routes.length - 1, index + 1))}
                disabled={index === routes.length - 1}
                accessibilityRole="button"
                accessibilityLabel="Next library tabs"
                accessibilityState={{
                  disabled: index === routes.length - 1,
                }}
                hitSlop={8}
                style={styles.tabArrow}
              >
                <ChevronRightIcon
                  size={moderateScale(18)}
                  color={index === routes.length - 1 ? '#55555B' : '#F5C98B'}
                />
              </Pressable>
            </View>
          </View>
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
        </View>
      </View>
    </LayoutScreen>
  );
};

export default LibraryScreen;
