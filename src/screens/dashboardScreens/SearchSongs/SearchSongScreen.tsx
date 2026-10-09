import { moderateScale } from "react-native-size-matters";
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
import LinearGradient from 'react-native-linear-gradient';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import LayoutScreen from '../../../common/LayoutScreen';
import { globalSearch } from '../../../services/searchService';
import { LanguagesData } from '../../../constants/constantValues';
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

export const GAP = moderateScale(12);
const HORIZONTAL_PADDING = moderateScale(40);

const NUM_COLUMNS = 2;

const routes = [
  { key: 'Songs', title: 'Songs' },
  { key: 'Albums', title: 'Albums' },
  { key: 'Artist', title: 'Artist' },
  { key: 'Playlist', title: 'Playlist' },
];

const SearchSongScreen = () => {
  const [searchedSong, setSearchedSong] = useState('');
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
  const itemSize =
    (layout.width - HORIZONTAL_PADDING - GAP * (NUM_COLUMNS - 1)) /
    NUM_COLUMNS;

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
          showSearchedSongScreen={showSearchedSongScreen}
          setShowSearchedSongScreen={setShowSearchedSongScreen}
          handleSearch={clickedFromHistory => handleSearch(clickedFromHistory)}
          setIndex={setIndex}
        />

        {showSearchedSongScreen && (
          <View style={styles.flexOne}>
            <View style={styles.resultsHeading}>
              <Text style={styles.resultsEyebrow}>RESULTS FOR</Text>
              <Text style={styles.resultsQuery} numberOfLines={1}>
                {searchFor}
              </Text>
            </View>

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
            columnWrapperStyle={styles.languageRow}
            contentContainerStyle={styles.languageGridContent}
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
                    width: itemSize,
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Browse ${item.name} songs`}
                onPress={() => {
                  setSelectedLang(`Top ${item.name} Songs`);
                  setBottomSheettitle(`${item.name} Songs`);
                  setSelectedArtist({ name: '', artistImageUrl: '' });
                  refTrendingSongsBSheet.current?.open();
                }}
              >
                <LinearGradient
                  colors={[item.color, item.darkColor]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.languageCardGradient}
                >
                  <View style={styles.languageCardHeading}>
                    <Text style={styles.languageName}>{item.name}</Text>
                    <View style={styles.languageArrow}>
                      <ChevronRightIcon
                        size={moderateScale(15)}
                        color="#FFFFFF"
                      />
                    </View>
                  </View>
                  <Text style={styles.languageChar}>{item.char}</Text>
                </LinearGradient>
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
