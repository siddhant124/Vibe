import { moderateScale } from 'react-native-size-matters';
import {
  Animated,
  BackHandler,
  FlatList,
  LayoutChangeEvent,
  Pressable,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import React, {
  Dispatch,
  memo,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ArrowRightIcon,
} from 'react-native-heroicons/solid';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import { ColorList } from '../../../constants/colors';
import { useSearchStore } from '../../../zustand/searchStore';

type SearchHeaderProps = {
  showSearchedSongScreen: boolean;
  setShowSearchedSongScreen: Dispatch<SetStateAction<boolean>>;
  handleSearch: (item: string) => void;
  setIndex: Dispatch<SetStateAction<number>>;
  scrollY: Animated.Value;
  onExpand: () => void;
  onLayout: (event: LayoutChangeEvent) => void;
  collapseDistance: number;
};

type RecentSearchItemProps = {
  item: string;
  onPress: (item: string) => void;
};

const RecentSearchItem = memo(
  ({ item, onPress }: RecentSearchItemProps) => {
    const handlePress = useCallback(() => onPress(item), [item, onPress]);

    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.recentSearchItem,
          pressed && styles.recentSearchPressed,
        ]}
      >
        <Text style={styles.recentSearchText} numberOfLines={1}>
          {item}
        </Text>
      </Pressable>
    );
  },
);

const recentSearchKey = (item: string, index: number) => `${item}_${index}`;

const SearchHeader = ({
  showSearchedSongScreen,
  setShowSearchedSongScreen,
  handleSearch,
  setIndex,
  scrollY,
  onExpand,
  onLayout,
  collapseDistance,
}: SearchHeaderProps) => {
  const { setSearchedHistory, searchedHistory } = useSearchStore();
  const [searchedSong, setSearchedSong] = useState('');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const isCollapsedRef = useRef(false);
  const [headingHeight, setHeadingHeight] = useState(0);
  const [recentSearchesHeight, setRecentSearchesHeight] = useState(0);
  const { width } = useWindowDimensions();
  const [searchRowWidth, setSearchRowWidth] = useState(
    width - moderateScale(40),
  );
  const searchProgress = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, collapseDistance],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      }),
    [collapseDistance, scrollY],
  );
  const headingCollapse = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, collapseDistance],
        outputRange: [headingHeight + moderateScale(16), 0],
        extrapolate: 'clamp',
      }),
    [collapseDistance, headingHeight, scrollY],
  );
  const recentSearchesCollapse = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, collapseDistance],
        outputRange: [recentSearchesHeight + moderateScale(10), 0],
        extrapolate: 'clamp',
      }),
    [collapseDistance, recentSearchesHeight, scrollY],
  );
  const expandedSearchWidth =
    searchRowWidth -
    (searchedSong.length > 0 ? moderateScale(64) : 0);
  const searchWidth = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, collapseDistance],
        outputRange: [expandedSearchWidth, moderateScale(48)],
        extrapolate: 'clamp',
      }),
    [collapseDistance, expandedSearchWidth, scrollY],
  );
  const searchHeight = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, collapseDistance],
        outputRange: [moderateScale(54), moderateScale(48)],
        extrapolate: 'clamp',
      }),
    [collapseDistance, scrollY],
  );
  const searchRadius = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, collapseDistance],
        outputRange: [moderateScale(16), moderateScale(24)],
        extrapolate: 'clamp',
      }),
    [collapseDistance, scrollY],
  );
  const searchPadding = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, collapseDistance],
        outputRange: [moderateScale(16), 0],
        extrapolate: 'clamp',
      }),
    [collapseDistance, scrollY],
  );
  const iconSlotWidth = useMemo(
    () =>
      scrollY.interpolate({
        inputRange: [0, collapseDistance],
        outputRange: [moderateScale(22), moderateScale(48)],
        extrapolate: 'clamp',
      }),
    [collapseDistance, scrollY],
  );
  const fieldOpacity = useMemo(
    () =>
      searchProgress.interpolate({
        inputRange: [0, 0.65, 1],
        outputRange: [1, 0, 0],
      }),
    [searchProgress],
  );
  const compactIconOpacity = useMemo(
    () =>
      searchProgress.interpolate({
        inputRange: [0.65, 1],
        outputRange: [0, 1],
        extrapolate: 'clamp',
      }),
    [searchProgress],
  );
  const fullIconScale = useMemo(
    () =>
      searchProgress.interpolate({
        inputRange: [0, 1],
        outputRange: [1, 0.82],
      }),
    [searchProgress],
  );
  const submitOpacity = useMemo(
    () =>
      searchProgress.interpolate({
        inputRange: [0, 0.6],
        outputRange: [1, 0],
        extrapolate: 'clamp',
      }),
    [searchProgress],
  );

  useEffect(() => {
    const listenerId = scrollY.addListener(({ value }) => {
      const collapsed = value >= collapseDistance;
      if (isCollapsedRef.current === collapsed) return;

      isCollapsedRef.current = collapsed;
      setIsCollapsed(collapsed);
    });

    return () => scrollY.removeListener(listenerId);
  }, [collapseDistance, scrollY]);

  useEffect(() => {
    isCollapsedRef.current = false;
    setIsCollapsed(false);
  }, [showSearchedSongScreen]);

  const handleHeadingLayout = useCallback((event: LayoutChangeEvent) => {
    setHeadingHeight(event.nativeEvent.layout.height);
  }, []);
  const handleRecentSearchesLayout = useCallback((event: LayoutChangeEvent) => {
    setRecentSearchesHeight(event.nativeEvent.layout.height);
  }, []);
  const handleSearchRowLayout = useCallback((event: LayoutChangeEvent) => {
    setSearchRowWidth(event.nativeEvent.layout.width);
  }, []);
  const backAction = useCallback(() => {
    if (showSearchedSongScreen) {
      setShowSearchedSongScreen(false);
      setSearchedSong('');
      return true;
    }
    return false;
  }, [setSearchedSong, setShowSearchedSongScreen, showSearchedSongScreen]);
  const updateSearchHistory = useCallback(
    (searchedSongName: string) => {
      setShowSearchedSongScreen(true);
      if (!searchedSongName.trim()) return;

      const updatedHistory = [
        searchedSongName,
        ...searchedHistory.filter(
          item => item.toLowerCase() !== searchedSongName.toLowerCase(),
        ),
      ];

      setSearchedHistory(updatedHistory);
      setSearchedSong(searchedSongName);
      handleSearch(searchedSongName);
    },
    [
      handleSearch,
      searchedHistory,
      setSearchedHistory,
      setSearchedSong,
      setShowSearchedSongScreen,
    ],
  );
  const clearSearch = useCallback(() => {
    setSearchedSong('');
    setShowSearchedSongScreen(false);
    setIndex(0);
  }, [setIndex, setSearchedSong, setShowSearchedSongScreen]);
  const submitSearch = useCallback(() => {
    updateSearchHistory(searchedSong);
  }, [searchedSong, updateSearchHistory]);
  const submitInputSearch = useCallback(
    (query: string) => {
      if (query.trim()) updateSearchHistory(query.trim());
    },
    [updateSearchHistory],
  );
  const renderRecentSearch = useCallback(
    ({ item }: { item: string }) => (
      <RecentSearchItem item={item} onPress={updateSearchHistory} />
    ),
    [updateSearchHistory],
  );

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [backAction]);

  return (
    <View
      style={!showSearchedSongScreen && styles.searchHeaderOverlay}
      onLayout={onLayout}
    >
      <View style={styles.searchHeaderContainer}>
        <Animated.View
          style={[
            styles.collapsibleHeader,
            {
              height: headingCollapse,
              opacity: searchProgress.interpolate({
                inputRange: [0, 0.8, 1],
                outputRange: [1, 0, 0],
                extrapolate: 'clamp',
              }),
            },
          ]}
        >
          <View
            style={styles.searchHeadingBlock}
            onLayout={handleHeadingLayout}
          >
            <Text style={styles.searchEyebrow}>VIBE  /  DISCOVER</Text>
            <Text style={styles.searchHeading}>Search</Text>
            <Text style={styles.searchSubheading}>
              Find a song for every mood.
            </Text>
          </View>
        </Animated.View>

        <View style={styles.searchRow} onLayout={handleSearchRowLayout}>
          <Animated.View
            style={[
              styles.searchContainer,
              {
                width: searchWidth,
                height: searchHeight,
                borderRadius: searchRadius,
                paddingHorizontal: searchPadding,
              },
            ]}
          >
            <Animated.View
              style={[
                styles.searchIconSlot,
                {
                  width: iconSlotWidth,
                  opacity: fieldOpacity,
                  transform: [{ scale: fullIconScale }],
                },
              ]}
            >
              <MagnifyingGlassIcon
                size={moderateScale(18)}
                color={ColorList.textSecondary}
              />
            </Animated.View>
            <Animated.View
              style={[styles.searchInputSlot, { opacity: fieldOpacity }]}
              pointerEvents={isCollapsed ? 'none' : 'auto'}
            >
              <TextInput
                value={searchedSong}
                onChangeText={setSearchedSong}
                placeholder="Songs, artists, albums"
                placeholderTextColor={ColorList.textSecondary}
                style={styles.textInput}
                returnKeyType="search"
                autoCorrect={false}
                editable={!isCollapsed}
                onSubmitEditing={({ nativeEvent }) =>
                  submitInputSearch(nativeEvent.text)
                }
              />
              {searchedSong.length > 0 && !isCollapsed && (
                <Pressable
                  onPress={clearSearch}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                  hitSlop={8}
                >
                  <XMarkIcon
                    size={moderateScale(18)}
                    color={ColorList.textSecondary}
                  />
                </Pressable>
              )}
            </Animated.View>
            {isCollapsed && (
              <Pressable
                style={styles.compactSearchButton}
                onPress={onExpand}
                accessibilityRole="button"
                accessibilityLabel="Expand search"
              >
                <Animated.View style={{ opacity: compactIconOpacity }}>
                  <MagnifyingGlassIcon
                    size={moderateScale(20)}
                    color={ColorList.white}
                  />
                </Animated.View>
              </Pressable>
            )}
          </Animated.View>

          {searchedSong.length > 0 && (
            <Animated.View
              style={[
                styles.searchSubmitContainer,
                {
                  width: submitOpacity.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, moderateScale(54)],
                  }),
                  opacity: submitOpacity,
                },
              ]}
            >
              <Pressable
                onPress={submitSearch}
                style={styles.searchSubmitButton}
                accessibilityRole="button"
                accessibilityLabel="Search"
                hitSlop={6}
                disabled={isCollapsed}
              >
                <ArrowRightIcon
                  size={moderateScale(20)}
                  color={ColorList.black}
                />
              </Pressable>
            </Animated.View>
          )}
        </View>
      </View>

      {searchedHistory.length > 0 && !showSearchedSongScreen && (
        <Animated.View
          style={[
            styles.collapsibleHeader,
            {
              height: recentSearchesCollapse,
              opacity: searchProgress.interpolate({
                inputRange: [0, 0.6, 1],
                outputRange: [1, 0, 0],
                extrapolate: 'clamp',
              }),
            },
          ]}
        >
          <View
            style={styles.recentSearchesContainer}
            onLayout={handleRecentSearchesLayout}
          >
            <Text style={styles.recentSearchesLabel}>RECENT SEARCHES</Text>
            <FlatList
              horizontal
              data={searchedHistory}
              keyExtractor={recentSearchKey}
              showsHorizontalScrollIndicator={false}
              renderItem={renderRecentSearch}
              contentContainerStyle={styles.recentSearchListContent}
            />
          </View>
        </Animated.View>
      )}
    </View>
  );
};

export default memo(SearchHeader);
