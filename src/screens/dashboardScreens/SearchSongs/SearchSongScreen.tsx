/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  FlatList,
  Pressable,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import React, { useRef, useState } from 'react';
import LayoutScreen from '../../../common/LayoutScreen';
import { globalSearch } from '../../../services/searchService';
import { LanguagesData, WIDTH } from '../../../constants/constantValues';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import ArtistBlock from './ArtistBlock';
import ArtistLanguageBS from '../../../common/ArtistLanguageBS';
import SearchHeader from './SearchHeader';
import { TabView } from 'react-native-tab-view';
import SongsTab from './tabs/SongsTab';
import AlbumsTab from './tabs/AlbumsTab';
import PlaylistTab from './tabs/PlaylistTab';
import ArtistTab from './tabs/ArtistTab';
import {
  GlobalSearchAlbumType,
  GlobalSearchArtistType,
  GlobalSearchPlaylistType,
} from '../../../type/GlobalSearchRespType';
import { RBSheetRef } from '../../../type/commonType';

export const GAP = 12;
const HORIZONTAL_PADDING = 32;

const NUM_COLUMNS = 3;
const ITEM_SIZE =
  (WIDTH - HORIZONTAL_PADDING - GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

const routes = [
  { key: 'Songs', title: 'Songs' },
  { key: 'Albums', title: 'Albums' },
  { key: 'Artist', title: 'Artist' },
  { key: 'Playlist', title: 'Playlist' },
];

const SearchSongScreen = () => {
  const [searchedSong, setSearchedSong] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showSearchedSongScreen, setShowSearchedSongScreen] = useState(false);

  const [searchFor, setSearchFor] = useState('');

  const refTrendingSongsBSheet = useRef<RBSheetRef>(null);
  const [selectedLang, setSelectedLang] = useState<string>('');
  const [bottomSheettitle, setBottomSheettitle] = useState<string>('');
  const [selectedArtist, setSelectedArtist] = useState({
    name: '',
    artistImageUrl: '',
  });

  const [index, setIndex] = useState(0);
  const layout = useWindowDimensions();

  const [albums, setAlbums] = useState<GlobalSearchAlbumType[]>([]);
  const [artists, setArtists] = useState<GlobalSearchArtistType[]>([]);
  const [playlists, setPlaylists] = useState<GlobalSearchPlaylistType[]>([]);

  const handleSearch = async (selectedFromHistory?: string) => {
    const searchForSong = selectedFromHistory?.trim() || searchedSong?.trim();
    if (!searchForSong) return;
    try {
      setSearchFor(searchForSong);

      const resp = await globalSearch(searchForSong);

      setAlbums(resp.data.albums.results);
      setArtists(resp.data.artists.results);
      setPlaylists(resp.data.playlists.results);
    } catch (error) {
      console.error('globalSearch:', error);
    }
  };

  const renderScene = ({ route }: { route: any }) => {
    switch (route.key) {
      case 'Songs':
        return <SongsTab searchQuery={searchFor} />;
      case 'Albums':
        return <AlbumsTab data={albums} />;
      case 'Artist':
        return <ArtistTab data={artists} />;
      case 'Playlist':
        return <PlaylistTab data={playlists} />;
      default:
        return null;
    }
  };

  return (
    <LayoutScreen>
      <View style={styles.safeArea}>
        {/* Search and recent searches */}
        <SearchHeader
          searchedSong={searchedSong}
          setSearchedSong={setSearchedSong}
          searchHistory={searchHistory}
          setSearchHistory={setSearchHistory}
          showSearchedSongScreen={showSearchedSongScreen}
          setShowSearchedSongScreen={setShowSearchedSongScreen}
          handleSearch={clickedFromHistory => handleSearch(clickedFromHistory)}
          setIndex={setIndex}
        />

        {showSearchedSongScreen && (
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
                      { transform: [{ scale: pressed ? 0.9 : 1 }] },
                    ]}
                    onPress={() => setIndex(i)}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        index === i && styles.activeTabText,
                      ]}
                    >
                      {route.title}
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
        )}

        {/* Artist and Language */}
        {!showSearchedSongScreen && (
          <FlatList
            data={LanguagesData}
            key={`language-${NUM_COLUMNS}`} // Key to force re-render if columns change
            keyExtractor={(item, itemIndex) =>
              `language_${item.name}_${itemIndex}`
            }
            numColumns={NUM_COLUMNS}
            columnWrapperStyle={{ gap: GAP, paddingHorizontal: 16 }}
            contentContainerStyle={styles.flcontainerStyle}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <ArtistBlock
                refTrendingSongsBSheet={refTrendingSongsBSheet}
                setSelectedLang={setSelectedLang}
                setBottomSheettitle={setBottomSheettitle}
                setSelectedArtist={setSelectedArtist}
              />
            }
            renderItem={({ item }) => (
              <Pressable
                style={({ pressed }) => [
                  styles.languageCard,
                  {
                    backgroundColor: item.color,
                    width: ITEM_SIZE,
                    height: ITEM_SIZE,
                    transform: [{ scale: pressed ? 0.95 : 1 }],
                  },
                ]}
                onPress={() => {
                  setSelectedLang(`Top ${item.name} Songs`);
                  setBottomSheettitle(`${item.name} Songs`);
                  setSelectedArtist({ name: '', artistImageUrl: '' });
                  refTrendingSongsBSheet.current?.open();
                }}
              >
                <Text style={styles.languageChar}>{item.char}</Text>
                <Text style={styles.languageName}>{item.name}</Text>
              </Pressable>
            )}
          />
        )}

        <ArtistLanguageBS
          bsref={refTrendingSongsBSheet}
          searchFor={selectedLang}
          bottomSheettitle={bottomSheettitle}
          isArtist={selectedArtist.name.length > 0}
          artistImageUrl={selectedArtist.artistImageUrl}
        />
      </View>
    </LayoutScreen>
  );
};

export default SearchSongScreen;
