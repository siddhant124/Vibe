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

const SearchHeader = ({
  searchedSong,
  setSearchedSong,
  setSearchHistory,
  searchHistory,
  showSearchedSongScreen,
  setShowSearchedSongScreen,
  handleSearch,
  setIndex,
}: {
  searchedSong: string;
  setSearchedSong: Dispatch<SetStateAction<string>>;
  setSearchHistory: Dispatch<SetStateAction<string[]>>;
  searchHistory: string[];
  showSearchedSongScreen: boolean;
  setShowSearchedSongScreen: Dispatch<SetStateAction<boolean>>;
  handleSearch: (item?: string) => void;
  setIndex: Dispatch<SetStateAction<number>>;
}) => {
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
    setSearchHistory((prev: string[]) => [
      searchedSongName,
      ...prev.filter(
        item => item.toLowerCase() !== searchedSongName.toLowerCase(),
      ),
    ]);

    setSearchedSong(searchedSongName);
    handleSearch(searchedSongName);
  };

  return (
    <View>
      <View style={styles.headerContainer}>
        <View style={styles.searchContainer}>
          <MagnifyingGlassIcon size={18} color={ColorList.textSecondary} />
          <TextInput
            value={searchedSong}
            onChangeText={setSearchedSong}
            placeholder="Search Music, Artist, Albums"
            placeholderTextColor={ColorList.textSecondary}
            style={styles.textInput}
            returnKeyType="search"
            autoCorrect={false}
            onSubmitEditing={({ nativeEvent }) => {
              const query = nativeEvent.text.trim();
              if (query) {
                updateSearchHistory(query);
              }
            }}
          />
          {searchedSong.length > 0 && (
            <Pressable
              onPress={() => {
                setSearchedSong('');
                setShowSearchedSongScreen(false);
                setIndex(0);
              }}
            >
              <XMarkIcon size={18} color={ColorList.textSecondary} />
            </Pressable>
          )}
        </View>

        {searchedSong.length > 0 && (
          <ArrowRightIcon
            size={20}
            color={ColorList.white}
            onPress={() => {
              updateSearchHistory(searchedSong);
            }}
          />
        )}
      </View>

      {/* Recent Searches */}
      {searchHistory.length > 0 && !showSearchedSongScreen && (
        <View style={styles.recentSearchesContainer}>
          <FlatList
            data={searchHistory}
            keyExtractor={(item, index) => `${item}_${index.toString()}`}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => {
                  updateSearchHistory(item);
                }}
                style={({ pressed }) => [
                  styles.recentSearchItem,
                  { transform: [{ scale: pressed ? 0.95 : 1 }] },
                ]}
              >
                <Text style={styles.recentSearchText}>{item}</Text>
              </Pressable>
            )}
            contentContainerStyle={styles.flatListContent}
            style={styles.flatList}
          />
          <View style={styles.separator} />
        </View>
      )}
    </View>
  );
};

export default SearchHeader;
