import React, { useMemo, useRef, useState } from 'react';
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  ChevronLeftIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from 'react-native-heroicons/outline';
import FastImage from '@d11/react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { moderateScale } from 'react-native-size-matters';
import LayoutScreen from '../../../common/LayoutScreen';
import ArtistLanguageBS from '../../../common/ArtistLanguageBS';
import { ArtistsData } from '../../../constants/constantValues';
import { ColorList } from '../../../constants/colors';
import { RBSheetRef } from '../../../type/commonType';
import {
  getSearchHeroGlowLayout,
  styles,
} from '../../../styles/SearchSongsScreeen.styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ALL_LANGUAGES = 'All';
const COMPACT_LAYOUT_MAX_WIDTH = 359;
const WIDE_LAYOUT_MIN_WIDTH = 600;

const ArtistsExploreScreen = () => {
  const insets = useSafeAreaInsets();
  const { width: screenWidth } = useWindowDimensions();
  const navigation = useNavigation<any>();
  const artistSheetRef = useRef<RBSheetRef>(null);
  const [selectedLanguage, setSelectedLanguage] = useState(ALL_LANGUAGES);
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [selectedArtist, setSelectedArtist] = useState({
    name: '',
    artistImageUrl: '',
  });
  const numColumns =
    screenWidth >= WIDE_LAYOUT_MIN_WIDTH
      ? 4
      : screenWidth <= COMPACT_LAYOUT_MAX_WIDTH
        ? 2
        : 3;

  const languages = useMemo(
    () =>
      Array.from(
        new Set(
          ArtistsData.flatMap(artist =>
            Array.isArray(artist.language)
              ? artist.language
              : [artist.language],
          ),
        ),
      ).sort((first, second) => first.localeCompare(second)),
    [],
  );

  const visibleArtists = useMemo(
    () =>
      ArtistsData.filter(artist => {
        const matchesLanguage =
          selectedLanguage === ALL_LANGUAGES ||
          (Array.isArray(artist.language)
            ? artist.language
            : [artist.language]
          ).includes(selectedLanguage);
        const matchesSearch = artist.name
          .toLowerCase()
          .includes(searchText.trim().toLowerCase());

        return matchesLanguage && matchesSearch;
      }),
    [searchText, selectedLanguage],
  );

  const toggleSearch = () => {
    if (searchVisible) {
      setSearchText('');
    }
    setSearchVisible(!searchVisible);
  };

  const openArtist = (artist: (typeof ArtistsData)[number]) => {
    setSelectedArtist({
      name: artist.name,
      artistImageUrl: artist.link,
    });
    artistSheetRef.current?.open();
  };

  const renderArtist = ({ item }: { item: (typeof ArtistsData)[number] }) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Explore ${item.name}`}
      onPress={() => openArtist(item)}
      style={({ pressed }) => [
        styles.artistExploreCard,
        { width: `${100 / numColumns}%` },
        pressed && styles.artistItemPressed,
      ]}
    >
      <FastImage
        source={{ uri: item.link }}
        style={styles.artistExploreImage}
      />
      <Text
        style={styles.artistExploreName}
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {item.name}
      </Text>
    </Pressable>
  );

  const renderEmptyArtists = () => (
    <Text style={styles.artistExploreEmpty}>
      No artists found. Try a different search.
    </Text>
  );

  return (
    <LayoutScreen>
      <View style={styles.safeArea}>
        <LinearGradient
          colors={['#24170F', '#120F12', '#0B0B0B']}
          locations={[0, 0.42, 1]}
          style={[
            styles.heroGlow,
            getSearchHeroGlowLayout(insets.top),
          ]}
          pointerEvents="none"
        />
        <View style={styles.artistExploreHeader}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => navigation.goBack()}
            style={styles.artistExploreBackButton}
          >
            <ChevronLeftIcon
              size={moderateScale(24)}
              color={ColorList.white}
            />
          </Pressable>
          <View style={styles.artistExploreHeading}>
            <Text style={styles.sectionEyebrow}>THE ARTIST COLLECTION</Text>
            <Text style={styles.artistExploreTitle}>Find your sound</Text>
            <Text style={styles.artistExploreSubtitle}>
              {ArtistsData.length} artists, across {languages.length} languages
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={searchVisible ? 'Close artist search' : 'Search artists'}
            accessibilityState={{ expanded: searchVisible }}
            onPress={toggleSearch}
            style={styles.artistExploreSearchButton}
          >
            {searchVisible ? (
              <XMarkIcon size={moderateScale(21)} color={ColorList.white} />
            ) : (
              <MagnifyingGlassIcon
                size={moderateScale(21)}
                color={ColorList.white}
              />
            )}
          </Pressable>
        </View>

        {searchVisible && (
          <View style={styles.artistExploreSearchInputContainer}>
            <MagnifyingGlassIcon
              size={moderateScale(19)}
              color="#92929A"
            />
            <TextInput
              autoFocus
              value={searchText}
              onChangeText={setSearchText}
              placeholder="Search artists"
              placeholderTextColor="#777780"
              style={styles.artistExploreSearchInput}
              accessibilityLabel="Search artists"
              returnKeyType="search"
            />
            {!!searchText && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Clear artist search"
                onPress={() => setSearchText('')}
                hitSlop={8}
              >
                <XMarkIcon size={moderateScale(18)} color="#92929A" />
              </Pressable>
            )}
          </View>
        )}

        <ScrollView
          horizontal
          style={styles.artistLanguageFilterScroll}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.artistLanguageFilters}
        >
          {[ALL_LANGUAGES, ...languages].map(language => {
            const isSelected = selectedLanguage === language;
            const count =
              language === ALL_LANGUAGES
                ? ArtistsData.length
                : ArtistsData.filter(artist =>
                  (Array.isArray(artist.language)
                    ? artist.language
                    : [artist.language]
                  ).includes(language),
                ).length;

            return (
              <Pressable
                key={language}
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                onPress={() => setSelectedLanguage(language)}
                style={[
                  styles.artistLanguageChip,
                  isSelected && styles.artistLanguageChipSelected,
                ]}
              >
                <Text
                  style={[
                    styles.artistLanguageChipText,
                    isSelected && styles.artistLanguageChipTextSelected,
                  ]}
                >
                  {language}
                </Text>
                <Text
                  style={[
                    styles.artistLanguageCount,
                    isSelected && styles.artistLanguageCountSelected,
                  ]}
                >
                  {count}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <FlatList
          style={styles.flexOne}
          key={`${selectedLanguage}_${numColumns}`}
          data={visibleArtists}
          numColumns={numColumns}
          keyExtractor={(artist, index) => `${artist.name}_${index}`}
          columnWrapperStyle={styles.artistExploreRow}
          contentContainerStyle={styles.artistExploreList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={renderEmptyArtists}
          renderItem={renderArtist}
        />

        <ArtistLanguageBS
          bsref={artistSheetRef}
          searchFor={
            selectedArtist.name
              ? `Top Hits of ${selectedArtist.name}`
              : ''
          }
          bottomSheettitle={selectedArtist.name}
          isArtist={selectedArtist.name.length > 0}
          artistImageUrl={selectedArtist.artistImageUrl}
        />
      </View>
    </LayoutScreen>
  );
};

export default ArtistsExploreScreen;
