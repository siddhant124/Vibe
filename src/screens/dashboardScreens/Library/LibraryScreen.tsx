/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  useWindowDimensions,
  Pressable,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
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

const LibraryScreen = () => {
  const layout = useWindowDimensions();
  const [index, setIndex] = useState(0);
  const { songHistory } = useHistoryStore();
  const { playlists } = usePlaylistStore();

  return (
    <LayoutScreen>
      <View style={styles.flexOne}>
        <View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.tabContainer}
          >
            {routes.map((route, i) => (
              <Pressable
                key={route.key}
                style={({ pressed }) => [
                  styles.tab,
                  index === i && styles.activeTab,
                  { transform: [{ scale: pressed ? 0.97 : 1 }] },
                ]}
                onPress={() => setIndex(i)}
              >
                <Text
                  style={[styles.tabText, index === i && styles.activeTabText]}
                >
                  {i === 1 && route.title + '(' + playlists.length + ')'}
                  {i === 2 && route.title + '(' + songHistory.list.length + ')'}
                  {(i === 0 || i == 3 || i === 4 || i === 5) && route.title}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <TabView
          navigationState={{ index, routes }}
          renderScene={renderScene}
          onIndexChange={setIndex}
          initialLayout={{ width: layout.width }}
          lazy
          lazyPreloadDistance={0}
          renderLazyPlaceholder={() => <View />}
          renderTabBar={() => null}
        />
      </View>
    </LayoutScreen>
  );
};

export default LibraryScreen;
