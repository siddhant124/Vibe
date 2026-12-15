import {
  View,
  Text,
  useWindowDimensions,
  Pressable,
  ScrollView,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import LayoutScreen from '../../../common/LayoutScreen';
import { SceneMap, TabView } from 'react-native-tab-view';
import AlbumsPage from './LibraryTabView/AlbumsPage';
import ArtistsPage from './LibraryTabView/ArtistsPage';
import HistoryPage from './LibraryTabView/HistoryPage';
import LikedSongsPage from './LibraryTabView/LikedSongsPage';
import { styles } from '../../../styles/LibraryScreen.styles';
import PlayListPage from './LibraryTabView/PlayListPage';
import { useHistoryStore } from '../../../zustand/historyStore';
import { usePlaylistStore } from '../../../zustand/playlistStore';
import { useLibraryStore } from '../../../zustand/libraryStore';
import { useTabBarStore } from '../../../zustand/tabBarStore';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorList } from '../../../constants/colors';

const renderScene = SceneMap({
  liked: LikedSongsPage,
  playlist: PlayListPage,
  albums: AlbumsPage,
  artists: ArtistsPage,
  history: HistoryPage,
});

const routes = [
  { key: 'liked', title: 'Liked' },
  { key: 'playlist', title: 'Playlists' },
  { key: 'albums', title: 'Albums' },
  { key: 'artists', title: 'Artists' },
  { key: 'history', title: 'Recent' },
];

const LibraryScreen = () => {
  const insets = useSafeAreaInsets();
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const setTabBarHidden = useTabBarStore(state => state.setHidden);

  useEffect(() => {
    setTabBarHidden(false);
  }, [index, setTabBarHidden]);
  const historyCount = useHistoryStore(state => state.songHistory.list.length);
  const playlistCount = usePlaylistStore(state => state.playlists.length);
  const likedSongsCount = useLibraryStore(state => state.likedSongs.length);
  const likedAlbumsCount = useLibraryStore(state => state.likedAlbums.length);
  const followedArtistsCount = useLibraryStore(
    state => state.followedArtists.length,
  );
  const itemCounts = [
    likedSongsCount,
    playlistCount,
    likedAlbumsCount,
    followedArtistsCount,
    historyCount,
  ];

  return (
    <LayoutScreen>
      <View style={styles.flexOne}>
        <LinearGradient
          colors={ColorList.heroGradient}
          locations={[0, 0.45, 1]}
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
          <Text style={styles.screenTitle}>Library</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.pillScroll}
          >
            {routes.map((route, routeIndex) => {
              const isSelected = index === routeIndex;
              const count = itemCounts[routeIndex];
              return (
                <Pressable
                  key={route.key}
                  onPress={() => {
                    setTabBarHidden(false);
                    setIndex(routeIndex);
                  }}
                  accessibilityRole="tab"
                  accessibilityState={{ selected: isSelected }}
                  style={[styles.pill, isSelected && styles.pillActive]}
                >
                  <Text
                    style={[
                      styles.pillText,
                      isSelected && styles.pillTextActive,
                    ]}
                  >
                    {route.title}
                  </Text>
                  {count > 0 && (
                    <Text
                      style={[
                        styles.pillCount,
                        isSelected && styles.pillCountActive,
                      ]}
                    >
                      {count}
                    </Text>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.libraryContent}>
          <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            initialLayout={{ width: layout.width }}
            style={styles.tabView}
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
