/* eslint-disable react-native/no-inline-styles */
import { View, Text, FlatList, Pressable } from 'react-native';
import React, { Dispatch, SetStateAction } from 'react';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import FastImage from '@d11/react-native-fast-image';
import { ArtistsData } from '../../../constants/constantValues';
import { RBSheetRef } from '../../../type/commonType';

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
        numColumns={4}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.name}_${index}`}
        columnWrapperStyle={{ gap: 20 }}
        style={{
          ...styles.artistFlatList,
          gap: 24,
        }}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => ({
              ...styles.artistItem,
              transform: [{ scale: pressed ? 0.95 : 1 }],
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
            <FastImage source={{ uri: item.link }} style={styles.artistImage} />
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
