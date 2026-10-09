import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-hooks/exhaustive-deps */
import {
  View,
  Text,
  FlatList,
  Pressable,
  TextInput,
  BackHandler,
} from 'react-native';
import React, { Dispatch, SetStateAction, useEffect } from 'react';
import {
  MagnifyingGlassIcon,
  XMarkIcon,
  ArrowRightIcon,
} from 'react-native-heroicons/solid';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import { ColorList } from '../../../constants/colors';
import { useSearchStore } from '../../../zustand/searchStore';

const SearchHeader = ({
  searchedSong,
  setSearchedSong,
  showSearchedSongScreen,
  setShowSearchedSongScreen,
  handleSearch,
  setIndex,
}: {
  searchedSong: string;
  setSearchedSong: Dispatch<SetStateAction<string>>;
  showSearchedSongScreen: boolean;
  setShowSearchedSongScreen: Dispatch<SetStateAction<boolean>>;
  handleSearch: (item?: string) => void;
  setIndex: Dispatch<SetStateAction<number>>;
}) => {
  const { setSearchedHistory, searchedHistory } = useSearchStore();

  const backAction = () => {
    console.log('first: showSearchedSongScreen: ', showSearchedSongScreen);
    if (showSearchedSongScreen) {
      setShowSearchedSongScreen(false);
      setSearchedSong('');
      return true;
    }
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove(); // Cleanup the listener
  }, [showSearchedSongScreen]);

  const updateSearchHistory = (searchedSongName: string) => {
    console.log('searched song: ', searchedSongName);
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
  };

  return (
    <View>
      <View style={styles.searchHeaderContainer}>
        <View style={styles.searchHeadingBlock}>
          <Text style={styles.searchEyebrow}>VIBE / DISCOVER</Text>
          <Text style={styles.searchHeading}>Search</Text>
        </View>

        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <MagnifyingGlassIcon
              size={moderateScale(18)}
              color={ColorList.textSecondary}
            />
            <TextInput
              value={searchedSong}
              onChangeText={setSearchedSong}
              placeholder="Songs, artists, albums"
              placeholderTextColor={ColorList.textSecondary}
              style={styles.textInput}
              returnKeyType="search"
              autoCorrect={false}
              onSubmitEditing={({ nativeEvent }) => {
                const query = nativeEvent.text.trim();
                if (query) updateSearchHistory(query);
              }}
            />
            {searchedSong.length > 0 && (
              <Pressable
                onPress={() => {
                  setSearchedSong('');
                  setShowSearchedSongScreen(false);
                  setIndex(0);
                }}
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
          </View>

          {searchedSong.length > 0 && (
            <Pressable
              onPress={() => updateSearchHistory(searchedSong)}
              style={styles.searchSubmitButton}
              accessibilityRole="button"
              accessibilityLabel="Search"
              hitSlop={6}
            >
              <ArrowRightIcon
                size={moderateScale(20)}
                color={ColorList.black}
              />
            </Pressable>
          )}
        </View>
      </View>

      {searchedHistory.length > 0 && !showSearchedSongScreen && (
        <View style={styles.recentSearchesContainer}>
          <Text style={styles.recentSearchesLabel}>RECENT SEARCHES</Text>
          <FlatList
            horizontal
            data={searchedHistory}
            keyExtractor={(item, index) => `${item}_${index.toString()}`}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => updateSearchHistory(item)}
                style={({ pressed }) => [
                  styles.recentSearchItem,
                  pressed && { opacity: 0.7 },
                ]}
              >
                <Text style={styles.recentSearchText} numberOfLines={1}>
                  {item}
                </Text>
              </Pressable>
            )}
            contentContainerStyle={styles.recentSearchListContent}
          />
        </View>
      )}
    </View>
  );
};

export default SearchHeader;
