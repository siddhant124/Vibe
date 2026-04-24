/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  useWindowDimensions,
  Pressable,
  ScrollView,
  TextInput,
} from 'react-native';
import React, { ComponentType, useState } from 'react';
import LayoutScreen from '../../../common/LayoutScreen';
import { SceneMap, TabView } from 'react-native-tab-view';
import AlbumsPage from './LibraryTabView/AlbumsPage';
import ArtistsPage from './LibraryTabView/ArtistsPage';
import DownloadsPage from './LibraryTabView/DownloadsPage';
import HistoryPage from './LibraryTabView/HistoryPage';
import LikedSongsPage from './LibraryTabView/LikedSongsPage';
import { styles } from '../../../styles/LibraryScreen.styles';
import {
  ArrowDownIcon,
  HeartIcon,
  MicrophoneIcon,
  ArrowRightIcon,
  MusicalNoteIcon,
} from 'react-native-heroicons/outline';
import MicIcon from '../../../assets/vectorImages/MicIcon';
import { ColorList } from '../../../constants/colors';
import { usePlayerStore } from '../../../zustand/playerStore';
import PlayListPage from './LibraryTabView/PlayListPage';

const ICON_SIZE = 16;

type IconMapType = {
  title: string;
  Icon: ComponentType<{ size: number; color: string }>;
  color: string;
};

// const IconMap: Record<number, IconMapType> = {
//   0: { title: 'for liked Songs', Icon: HeartIcon, color: '#FF4D6D' },
//   1: { title: 'for liked Songs', Icon: HeartIcon, color: '#FF4D6D' },
//   2: { title: 'from songs History', Icon: MicIcon, color: '#F59E0B' },
//   3: { title: 'for liked Albums', Icon: MusicalNoteIcon, color: '#4cc8e7cb' },
//   4: { title: 'for liked Artist', Icon: MicrophoneIcon, color: '#e0d774ff' },
//   5: { title: 'from Downloads', Icon: ArrowDownIcon, color: '#22C55E' },
// };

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
  const [searchText, setSearchText] = useState('');
  const { songHistory } = usePlayerStore();
  // const getIcon = () => {
  //   const config = IconMap[index];
  //   if (!config) return null;

  //   const { Icon, color } = config;
  //   return <Icon size={ICON_SIZE} color={color} />;
  // };

  return (
    <LayoutScreen>
      <View style={styles.flexOne}>
        {/* <Text style={{
          color: ColorList.white,
          fontWeight: 'bold',
          fontSize: 26,
          paddingHorizontal: 16
        }}>Library</Text> */}
        {/* <View
          style={{
            flexDirection: 'row',
            paddingHorizontal: 16,
            gap: 15,
            alignItems: 'center',
          }}
        >
          <View
            style={{ ...styles.iconWrapper, borderColor: IconMap[index].color }}
          >
            {getIcon()}
          </View>
          <TextInput
            value={searchText}
            placeholder={'Search ' + IconMap[index].title}
            onChangeText={setSearchText}
            cursorColor={ColorList.white}
            placeholderTextColor={ColorList.textSecondary}
            style={styles.searchInput}
          />

          {searchText.length > 0 && (
            <ArrowRightIcon size={20} color={ColorList.white} />
          )}
        </View> */}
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
                  {route.title} {i === 2 && '(' + songHistory.list.length + ')'}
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
