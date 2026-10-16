import React, { useCallback, useMemo, useState } from 'react';
import {
  BackHandler,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { moderateScale } from 'react-native-size-matters';
import {
  ChevronLeftIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from 'react-native-heroicons/outline';
import { TabView } from 'react-native-tab-view';
import LayoutScreen from '../../../common/LayoutScreen';
import { ColorList } from '../../../constants/colors';
import { globalSearch } from '../../../services/searchService';
import {
  GlobalSearchAlbumType,
  GlobalSearchArtistType,
  GlobalSearchPlaylistType,
} from '../../../type/GlobalSearchRespType';
import { useSearchStore } from '../../../zustand/searchStore';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import SearchResultTabs, { SEARCH_ROUTES, SearchRoute } from './SearchResultTabs';
import SongsTab from './tabs/SongsTab';
import AlbumsTab from './tabs/AlbumsTab';
import ArtistTab from './tabs/ArtistTab';
import PlaylistTab from './tabs/PlaylistTab';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

const recentSearchKey = (item: string, index: number) =>
  `history_${index}_${item}`;
const RECENT_SEARCHES_PER_ROW = 10;
const MAX_VISIBLE_RECENT_SEARCHES = RECENT_SEARCHES_PER_ROW * 2;
const renderLazyPlaceholder = () => <View />;
const hideTabBar = () => null;
const SEARCH_SUGGESTIONS = ['Arijit Singh', 'Hindi songs', 'romantic songs'];

const SearchExploreScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const searchedHistory = useSearchStore(state => state.searchedHistory);
  const setSearchedHistory = useSearchStore(state => state.setSearchedHistory);
  const { width: windowWidth } = useWindowDimensions();
  const [searchText, setSearchText] = useState('');
  const [searchFor, setSearchFor] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [index, setIndex] = useState(0);
  const [albums, setAlbums] = useState<GlobalSearchAlbumType[]>([]);
  const [artists, setArtists] = useState<GlobalSearchArtistType[]>([]);
  const [playlists, setPlaylists] = useState<GlobalSearchPlaylistType[]>([]);

  const clearSearch = useCallback(() => {
    setSearchText('');
    setSearchFor('');
    setShowResults(false);
    setIndex(0);
  }, []);

  const handleBackPress = useCallback(() => {
    if (showResults) {
      clearSearch();
      return;
    }

    navigation.goBack();
  }, [clearSearch, navigation, showResults]);

  useFocusEffect(
    useCallback(() => {
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        () => {
          if (!showResults) {
            return false;
          }

          clearSearch();
          return true;
        },
      );

      return () => backHandler.remove();
    }, [clearSearch, showResults]),
  );

  const handleSearch = useCallback(
    async (value: string) => {
      const query = value.trim();
      if (!query) return;

      setSearchText(query);
      setSearchFor(query);
      setIndex(0);
      setShowResults(true);
      setSearchedHistory([
        query,
        ...searchedHistory.filter(
          item => item.toLowerCase() !== query.toLowerCase(),
        ),
      ]);

      try {
        const response = await globalSearch(query);
        setAlbums(response.data.albums.results);
        setArtists(response.data.artists.results);
        setPlaylists(response.data.playlists.results);
      } catch (error) {
        console.error('globalSearch:', error);
      }
    },
    [searchedHistory, setSearchedHistory],
  );

  const historyRows = useMemo(
    () => {
      const visibleHistory = searchedHistory.slice(
        0,
        MAX_VISIBLE_RECENT_SEARCHES,
      );

      return Array.from(
        {
          length: Math.ceil(
            visibleHistory.length / RECENT_SEARCHES_PER_ROW,
          ),
        },
        (_, rowIndex) =>
          visibleHistory.slice(
            rowIndex * RECENT_SEARCHES_PER_ROW,
            (rowIndex + 1) * RECENT_SEARCHES_PER_ROW,
          ),
      );
    },
    [searchedHistory],
  );

  const initialLayout = useMemo(() => ({ width: windowWidth }), [windowWidth]);
  const renderScene = useCallback(
    ({ route }: { route: SearchRoute }) => {
      switch (route.key) {
        case 'Songs':
          return <SongsTab searchQuery={searchFor} />;
        case 'Albums':
          return <AlbumsTab data={albums} />;
        case 'Artist':
          return <ArtistTab data={artists} />;
        case 'Playlist':
          return <PlaylistTab data={playlists} />;
      }
    },
    [albums, artists, playlists, searchFor],
  );

  const renderSuggestion = useCallback(
    ({ item }: { item: string }) => (
      <Pressable
        accessibilityRole="button"
        onPress={() => handleSearch(item)}
        style={({ pressed }) => [
          styles.suggestionChip,
          pressed && styles.recentSearchPressed,
        ]}
      >
        <View style={styles.suggestionChipIcon}>
          <MagnifyingGlassIcon
            size={moderateScale(14)}
            color="#F5C98B"
          />
        </View>
        <Text style={styles.suggestionChipText}>{item}</Text>
      </Pressable>
    ),
    [handleSearch],
  );

  return (
    <LayoutScreen>
      <View style={styles.safeArea}>
        <LinearGradient
          colors={['#24170F', '#120F12', '#0B0B0B']}
          locations={[0, 0.42, 1]}
          style={[
            styles.heroGlow,
            styles.heroGlowFullScreen,
            {
              top: -insets.top,
              height: '110%',
            },
          ]}
          pointerEvents="none"
        />
        <View style={styles.exploreSearchHeader}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={handleBackPress}
            style={styles.exploreBackButton}
          >
            <ChevronLeftIcon size={moderateScale(24)} color={ColorList.white} />
          </Pressable>
          <View style={styles.exploreSearchInputContainer}>
            <MagnifyingGlassIcon
              size={moderateScale(20)}
              color={ColorList.gray6}
            />
            <TextInput
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={({ nativeEvent }) =>
                handleSearch(nativeEvent.text)
              }
              autoFocus={true}
              placeholder="Songs, artists, albums"
              placeholderTextColor={ColorList.gray6}
              style={styles.exploreSearchInput}
              returnKeyType="search"
              autoCorrect={false}
              autoCapitalize="none"
            />
            {searchText.length > 0 && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={clearSearch}
                hitSlop={8}
              >
                <XMarkIcon
                  size={moderateScale(18)}
                  color={ColorList.gray6}
                />
              </Pressable>
            )}
          </View>
        </View>

        {showResults ? (
          <View style={styles.flexOne}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
              <View style={styles.resultsHeading}>
                <Text style={styles.resultsEyebrow}>RESULTS FOR</Text>
                <Text style={styles.resultsQuery} numberOfLines={1}>
                  {searchFor}
                </Text>
              </View>
              <SearchResultTabs index={index} onSelect={setIndex} />
            </View>
            <TabView
              navigationState={{ index, routes: SEARCH_ROUTES }}
              renderScene={renderScene}
              onIndexChange={setIndex}
              initialLayout={initialLayout}
              lazy
              lazyPreloadDistance={0}
              renderLazyPlaceholder={renderLazyPlaceholder}
              renderTabBar={hideTabBar}
            />
          </View>
        ) : (
          searchedHistory.length > 0 ? (
            <View style={styles.flexOne}>
              <View style={styles.historyContainer}>
                <Text style={styles.recentSearchesLabel}>RECENT SEARCHES</Text>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={styles.recentSearchListContent}
                >
                  <View style={styles.historyRows}>
                    {historyRows.map((row, rowIndex) => (
                      <View key={rowIndex} style={styles.historyRow}>
                        {row.map((item, itemIndex) => (
                          <Pressable
                            key={recentSearchKey(item, itemIndex)}
                            onPress={() => handleSearch(item)}
                            style={({ pressed }) => [
                              styles.recentSearchItem,
                              styles.historySearchItem,
                              pressed && styles.recentSearchPressed,
                            ]}
                          >
                            <Text
                              style={styles.recentSearchText}
                              numberOfLines={1}
                            >
                              {item}
                            </Text>
                          </Pressable>
                        ))}
                      </View>
                    ))}
                  </View>
                </ScrollView>
              </View>
              <View style={styles.historyEmptyState}>
                <View style={styles.emptySearchIcon}>
                  <MagnifyingGlassIcon
                    size={moderateScale(28)}
                    color={ColorList.gray6}
                  />
                </View>
                <Text style={styles.emptySearchTitle}>
                  Ready when you are
                </Text>
                <Text style={styles.emptySearchMessage}>
                  Search for a song, artist, or album to see results here.
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.emptySearchState}>
              <View style={styles.emptySearchIcon}>
                <MagnifyingGlassIcon
                  size={moderateScale(28)}
                  color={ColorList.gray6}
                />
              </View>
              <Text style={styles.emptySearchTitle}>Find your next favorite</Text>
              <Text style={styles.emptySearchMessage}>
                Search for songs, artists, or albums—or try one of these:
              </Text>
              <FlatList
                horizontal
                data={SEARCH_SUGGESTIONS}
                keyExtractor={item => item}
                renderItem={renderSuggestion}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.suggestionListContent}
              />
            </View>
          )
        )}
      </View>
    </LayoutScreen>
  );
};

export default SearchExploreScreen;
