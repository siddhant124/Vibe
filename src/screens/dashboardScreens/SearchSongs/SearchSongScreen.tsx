import { moderateScale } from 'react-native-size-matters';
import React, { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  LayoutChangeEvent,
  Pressable,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LayoutScreen from '../../../common/LayoutScreen';
import ArtistLanguageBS from '../../../common/ArtistLanguageBS';
import { LanguagesData } from '../../../constants/constantValues';
import { ScreenNames } from '../../../common/ScreenNames';
import {
  getSearchHeroGlowLayout,
  styles,
} from '../../../styles/SearchSongsScreeen.styles';
import { useTabBarScroll } from '../../../hooks/useTabBarScroll';
import { RBSheetRef } from '../../../type/commonType';
import ArtistBlock from './ArtistBlock';
import LanguageCard from './LanguageCard';
import LinearGradient from 'react-native-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ColorList } from '../../../constants/colors';
import { MagnifyingGlassIcon } from 'react-native-heroicons/outline';

const GAP = moderateScale(12);
const NUM_COLUMNS = 2;
const languageKeyExtractor = (
  item: (typeof LanguagesData)[number],
  index: number,
) => `language_${item.name}_${index}`;

const SearchSongScreen = () => {
  const insets = useSafeAreaInsets();
  const onScroll = useTabBarScroll();
  const navigation = useNavigation<any>();
  const refTrendingSongsBSheet = useRef<RBSheetRef>(null);
  const [selectedLang, setSelectedLang] = useState('');
  const [bottomSheettitle, setBottomSheettitle] = useState('');
  const [selectedArtist, setSelectedArtist] = useState({
    name: '',
    artistImageUrl: '',
  });
  const { width: windowWidth } = useWindowDimensions();
  const [gridWidth, setGridWidth] = useState(windowWidth);
  const itemSize = (gridWidth - GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

  const handleLanguagePress = useCallback(
    (item: (typeof LanguagesData)[number]) => {
      setSelectedLang(`Top ${item.name} Songs`);
      setBottomSheettitle(`${item.name} Songs`);
      setSelectedArtist({ name: '', artistImageUrl: '' });
      refTrendingSongsBSheet.current?.open();
    },
    [],
  );

  const handleGridLayout = useCallback((event: LayoutChangeEvent) => {
    setGridWidth(event.nativeEvent.layout.width);
  }, []);

  const handleSearchPress = useCallback(() => {
    console.log("Called:")
    navigation.navigate(ScreenNames.SearchExploreScreen);
  }, [navigation]);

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

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open search"
          onPress={handleSearchPress}
          style={({ pressed }) => [
            styles.artistSearchButton,
            pressed && styles.artistItemPressed,
          ]}
        >
          <MagnifyingGlassIcon
            size={moderateScale(24)}
            color={ColorList.black}
            strokeWidth={1.5}
          />
        </Pressable>

        <ArtistBlock
          refTrendingSongsBSheet={refTrendingSongsBSheet}
          setSelectedLang={setSelectedLang}
          setBottomSheettitle={setBottomSheettitle}
          setSelectedArtist={setSelectedArtist}
        />

        <View style={[styles.sectionHeading, styles.languageSectionHeading]}>
          <Text style={styles.sectionEyebrow}>MUSIC WITHOUT BORDERS</Text>
          <Text style={styles.sectionTitle}>Pick a language</Text>
        </View>

        <FlatList
          style={styles.flexOne}
          data={LanguagesData}
          keyExtractor={languageKeyExtractor}
          numColumns={NUM_COLUMNS}
          columnWrapperStyle={styles.languageRow}
          contentContainerStyle={styles.languageGridContent}
          showsVerticalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          onLayout={handleGridLayout}
          renderItem={renderLanguage}
        />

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
