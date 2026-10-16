import { View, Text, FlatList, Pressable, ListRenderItem } from 'react-native';
import React, { Dispatch, SetStateAction } from 'react';
import { useNavigation } from '@react-navigation/native';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import FastImage from '@d11/react-native-fast-image';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import { ArtistsData } from '../../../constants/constantValues';
import { RBSheetRef } from '../../../type/commonType';
import { ScreenNames } from '../../../common/ScreenNames';

type ArtistItem = (typeof ArtistsData)[number];

const ArtistBlock = ({
  refTrendingSongsBSheet,
  setSelectedLang,
  setBottomSheettitle,
  setSelectedArtist,
}: {
  refTrendingSongsBSheet: React.RefObject<RBSheetRef | null>;
  setSelectedLang: Dispatch<SetStateAction<string>>;
  setBottomSheettitle: Dispatch<SetStateAction<string>>;
  setSelectedArtist: React.Dispatch<
    React.SetStateAction<{
      name: string;
      artistImageUrl: string;
    }>
  >;
}) => {
  const navigation = useNavigation<any>();
  const renderArtistItem: ListRenderItem<ArtistItem> = ({ item }) => (
    <Pressable
      style={({ pressed }) => [
        styles.artistItem,
        pressed && styles.artistItemPressed,
      ]}
      onPress={() => {
        setSelectedLang(`Top Hits of ${item.name}`);
        setBottomSheettitle(item.name);
        setSelectedArtist({
          name: item.name,
          artistImageUrl: item.link,
        });
        refTrendingSongsBSheet.current?.open();
      }}
    >
      <FastImage
        source={{ uri: item.link }}
        style={styles.artistImage}
      />
      <Text style={styles.artistName} numberOfLines={1}>
        {item.name}
      </Text>
    </Pressable>
  );

  return (
    <View style={styles.artistContainer}>
      <View style={[styles.sectionHeading, styles.artistSectionHeading]}>
        <View>
          <Text style={styles.sectionEyebrow}>START WITH A FAVORITE</Text>
          <Text style={styles.sectionTitle}>Artists to explore</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Explore all artists"
          onPress={() => navigation.navigate(ScreenNames.ArtistsExploreScreen)}
          style={({ pressed }) => [
            styles.artistExploreButton,
            pressed && styles.artistItemPressed,
          ]}
        >
          <Text style={styles.artistExploreButtonText}>Explore</Text>
          <ChevronRightIcon
            size={16}
            color="#F5C98B"
            strokeWidth={2}
          />
        </Pressable>
      </View>

      <FlatList
        data={ArtistsData.slice(0, 10)}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.name}_${index}`}
        contentContainerStyle={styles.artistFlatList}
        renderItem={renderArtistItem}
      />
    </View>
  );
};

export default ArtistBlock;
