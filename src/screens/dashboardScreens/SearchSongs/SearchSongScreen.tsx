import { moderateScale } from 'react-native-size-matters';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  FlatList,
  Keyboard,
  LayoutChangeEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LayoutScreen from '../../../common/LayoutScreen';
import ArtistLanguageBS from '../../../common/ArtistLanguageBS';
import {
  LanguagesData,
  MOOD_BROWSE_CHIPS,
} from '../../../constants/constantValues';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import { useTabBarScroll } from '../../../hooks/useTabBarScroll';
import { useTabBarStore } from '../../../zustand/tabBarStore';
import { RBSheetRef } from '../../../type/commonType';
import ArtistBlock from './ArtistBlock';
import LanguageCard from './LanguageCard';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorList } from '../../../constants/colors';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
} from 'react-native-heroicons/outline';
import { useSearchStore } from '../../../zustand/searchStore';
import SongsTab from './tabs/SongsTab';
import AlbumsTab from './tabs/AlbumsTab';
import ArtistTab from './tabs/ArtistTab';
import PlaylistTab from './tabs/PlaylistTab';

const NUM_COLUMNS = 2;
const SEARCH_TABS = [
  { key: 'Songs', title: 'Songs' },
  { key: 'Artist', title: 'Artists' },
  { key: 'Albums', title: 'Albums' },
  { key: 'Playlist', title: 'Playlists' },
] as const;

type SearchTabKey = (typeof SEARCH_TABS)[number]['key'];

const localStyles = StyleSheet.create({
  topHeader: {
    paddingHorizontal: moderateScale(16),
    paddingTop: moderateScale(12),
    paddingBottom: moderateScale(10),
    gap: moderateScale(12),
  },
  headerTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(24),
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  searchBar: {
    height: moderateScale(48),
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: moderateScale(14),
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    backgroundColor: ColorList.surface,
    paddingHorizontal: moderateScale(14),
    gap: moderateScale(10),
  },
  searchInput: {
    flex: 1,
    color: ColorList.textPrimary,
    fontSize: moderateScale(14),
    fontWeight: '500',
    paddingVertical: 0,
  },
  filterBar: {
    flexDirection: 'row',
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(6),
    gap: moderateScale(8),
  },
  filterPill: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(7),
    borderRadius: 999,
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  filterPillActive: {
    backgroundColor: ColorList.accent,
    borderColor: ColorList.accent,
  },
  filterPillText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  filterPillTextActive: {
    color: ColorList.accentText,
    fontWeight: '700',
  },
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: moderateScale(12),
    marginBottom: moderateScale(10),
  },
  sectionTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(18),
    fontWeight: '800',
  },
  clearBtn: {
    color: ColorList.accent,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: moderateScale(8),
  },
  chip: {
    paddingHorizontal: moderateScale(13),
    paddingVertical: moderateScale(7),
    borderRadius: 999,
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
  },
  chipText: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(12),
    fontWeight: '600',
  },
  moodChip: {
    paddingHorizontal: moderateScale(14),
    paddingVertical: moderateScale(8),
    borderRadius: 999,
    backgroundColor: ColorList.accentSoft,
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
  },
  moodChipText: {
    color: ColorList.accent,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  gridContent: {
    gap: moderateScale(10),
    paddingHorizontal: moderateScale(16),
    paddingBottom: moderateScale(145),
  },
});

const SearchSongScreen = () => {
  const insets = useSafeAreaInsets();
  const onScroll = useTabBarScroll();
  const setTabBarHidden = useTabBarStore(state => state.setHidden);
  const navigation = useNavigation<any>();
  const refTrendingSongsBSheet = useRef<RBSheetRef>(null);

  const [selectedLang, setSelectedLang] = useState('');
  const [bottomSheettitle, setBottomSheettitle] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuery, setActiveQuery] = useState('');
  const [activeTab, setActiveTab] = useState<SearchTabKey>('Songs');

  const searchedHistory = useSearchStore(state => state.searchedHistory);
  const setSearchedHistory = useSearchStore(state => state.setSearchedHistory);
  const [selectedArtist, setSelectedArtist] = useState({
    name: '',
    artistImageUrl: '',
  });
  const { width: windowWidth } = useWindowDimensions();
  const [gridWidth, setGridWidth] = useState(windowWidth);

  const handleLanguagePress = useCallback(
    (item: (typeof LanguagesData)[number]) => {
      setSelectedLang(`Top ${item.name} Songs`);
      setBottomSheettitle(`${item.name} Hits`);
      setSelectedArtist({ name: '', artistImageUrl: '' });
      refTrendingSongsBSheet.current?.open();
    },
    [],
  );

  useEffect(() => {
    setTabBarHidden(false);
  }, [activeTab, activeQuery, setTabBarHidden]);

  const handleGridLayout = useCallback((event: LayoutChangeEvent) => {
    setGridWidth(event.nativeEvent.layout.width);
  }, []);

  // Debounced live search right inside Search screen
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setActiveQuery('');
      return;
    }

    const timer = setTimeout(() => {
      setActiveQuery(trimmed);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const commitSearch = useCallback(
    (value: string) => {
      const query = value.trim();
      if (!query) return;
      setSearchQuery(query);
      setActiveQuery(query);
      setSearchedHistory([
        query,
        ...searchedHistory.filter(
          item => item.toLowerCase() !== query.toLowerCase(),
        ),
      ]);
      Keyboard.dismiss();
    },
    [searchedHistory, setSearchedHistory],
  );

  const clearSearch = useCallback(() => {
    setSearchQuery('');
    setActiveQuery('');
    setActiveTab('Songs');
  }, []);

  const recentChips = useMemo(
    () => searchedHistory.slice(0, 8),
    [searchedHistory],
  );

  const renderListHeader = useCallback(
    () => (
      <View>
        {recentChips.length > 0 && (
          <View>
            <View style={localStyles.sectionRow}>
              <Text style={localStyles.sectionTitle}>Recent</Text>
              <Pressable onPress={() => setSearchedHistory([])} hitSlop={8}>
                <Text style={localStyles.clearBtn}>Clear</Text>
              </Pressable>
            </View>
            <View style={localStyles.chipsRow}>
              {recentChips.map((item, idx) => (
                <Pressable
                  key={`rec_${idx}_${item}`}
                  onPress={() => commitSearch(item)}
                  style={localStyles.chip}
                >
                  <Text style={localStyles.chipText} numberOfLines={1}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        <ArtistBlock
          refTrendingSongsBSheet={refTrendingSongsBSheet}
          setSelectedLang={setSelectedLang}
          setBottomSheettitle={setBottomSheettitle}
          setSelectedArtist={setSelectedArtist}
        />

        <View style={localStyles.sectionRow}>
          <Text style={localStyles.sectionTitle}>Moods</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: moderateScale(8) }}
        >
          {MOOD_BROWSE_CHIPS.map(mood => (
            <Pressable
              key={mood.label}
              onPress={() => commitSearch(mood.query)}
              style={localStyles.moodChip}
            >
              <Text style={localStyles.moodChipText}>{mood.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={[localStyles.sectionRow, { marginTop: moderateScale(20) }]}>
          <Text style={localStyles.sectionTitle}>Languages</Text>
        </View>
      </View>
    ),
    [commitSearch, recentChips, setSearchedHistory],
  );

  const itemSize = (gridWidth - moderateScale(12)) / NUM_COLUMNS;

  const renderLanguage = useCallback(
    ({ item }: { item: (typeof LanguagesData)[number] }) => (
      <LanguageCard
        item={item}
        width={itemSize}
        onPress={handleLanguagePress}
      />
    ),
    [handleLanguagePress, itemSize],
  );

  const renderSearchResults = () => {
    switch (activeTab) {
      case 'Songs':
        return <SongsTab searchQuery={activeQuery} />;
      case 'Artist':
        return <ArtistTab navigation={navigation} searchQuery={activeQuery} />;
      case 'Albums':
        return <AlbumsTab navigation={navigation} searchQuery={activeQuery} />;
      case 'Playlist':
        return <PlaylistTab navigation={navigation} searchQuery={activeQuery} />;
    }
  };

  return (
    <LayoutScreen>
      <View style={[styles.safeArea, { backgroundColor: ColorList.bg }]}>
        <LinearGradient
          colors={ColorList.heroGradient}
          locations={[0, 0.45, 1]}
          style={[
            styles.heroGlow,
            { top: -insets.top, height: '110%' },
          ]}
          pointerEvents="none"
        />

        {/* Top Search Bar */}
        <View style={localStyles.topHeader}>
          <Text style={localStyles.headerTitle}>Search</Text>
          <View style={localStyles.searchBar}>
            <MagnifyingGlassIcon
              size={moderateScale(19)}
              color={ColorList.textSecondary}
            />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={({ nativeEvent }) =>
                commitSearch(nativeEvent.text)
              }
              autoFocus={false}
              placeholder="Songs, artists, albums, playlists"
              placeholderTextColor={ColorList.textMuted}
              style={localStyles.searchInput}
              returnKeyType="search"
              autoCorrect={false}
              autoCapitalize="none"
            />
            {searchQuery.length > 0 && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                onPress={clearSearch}
                hitSlop={8}
              >
                <XMarkIcon
                  size={moderateScale(18)}
                  color={ColorList.textSecondary}
                />
              </Pressable>
            )}
          </View>
        </View>

        {activeQuery.length > 0 ? (
          <View style={styles.flexOne}>
            <View style={localStyles.filterBar}>
              {SEARCH_TABS.map(tab => {
                const isSelected = activeTab === tab.key;
                return (
                  <Pressable
                    key={tab.key}
                    onPress={() => {
                      setTabBarHidden(false);
                      setActiveTab(tab.key);
                    }}
                    style={[
                      localStyles.filterPill,
                      isSelected && localStyles.filterPillActive,
                    ]}
                  >
                    <Text
                      style={[
                        localStyles.filterPillText,
                        isSelected && localStyles.filterPillTextActive,
                      ]}
                    >
                      {tab.title}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            {renderSearchResults()}
          </View>
        ) : (
          <FlatList
            style={styles.flexOne}
            data={LanguagesData}
            keyExtractor={(item, index) => `lang_${item.name}_${index}`}
            numColumns={NUM_COLUMNS}
            columnWrapperStyle={styles.languageRow}
            contentContainerStyle={localStyles.gridContent}
            showsVerticalScrollIndicator={false}
            onScroll={onScroll}
            scrollEventThrottle={16}
            onLayout={handleGridLayout}
            ListHeaderComponent={renderListHeader}
            renderItem={renderLanguage}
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
