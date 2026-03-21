/* eslint-disable react-native/no-inline-styles */
import { View, Text, FlatList, Pressable, Dimensions } from 'react-native';
import React, { Dispatch, SetStateAction } from 'react';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import FastImage from '@d11/react-native-fast-image';
import { ArtistsData } from '../../../constants/constantValues';
import { RBSheetRef } from '../../../type/commonType';
import { ColorList } from '../../../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Calculate responsive item size for 4 columns
const HORIZONTAL_PADDING = 32; // Total horizontal padding (16 * 2)
const GAP = 16; // Gap between items
const NUM_COLUMNS = 4;
const ITEM_SIZE =
  (SCREEN_WIDTH - HORIZONTAL_PADDING - GAP * (NUM_COLUMNS - 1)) / NUM_COLUMNS;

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
  return (
    <View style={styles.artistContainer}>
      {/* Artists */}
      <Text style={styles.sectionTitle}>Popular Artists</Text>

      <FlatList
        data={ArtistsData}
        numColumns={NUM_COLUMNS}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.name}_${index}`}
        columnWrapperStyle={{ gap: GAP }}
        contentContainerStyle={{}}
        style={styles.artistFlatList}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => ({
              transform: [{ scale: pressed ? 0.97 : 1 }],
            })}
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
              style={{
                width: ITEM_SIZE,
                height: ITEM_SIZE,
                borderRadius: ITEM_SIZE / 2,
                borderWidth: 1,
                borderColor: ColorList.gray6,
              }}
            />
          </Pressable>
        )}
      />
      <Text style={[styles.sectionTitle, styles.browseTitle]}>
        Browse by Language
      </Text>
    </View>
  );
};

export default ArtistBlock;
