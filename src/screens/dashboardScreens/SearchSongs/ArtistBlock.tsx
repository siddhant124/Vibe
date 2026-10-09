/* eslint-disable react-native/no-inline-styles */
import { View, Text, FlatList, Pressable } from 'react-native';
import React, { Dispatch, SetStateAction } from 'react';
import { styles } from '../../../styles/SearchSongsScreeen.styles';
import FastImage from '@d11/react-native-fast-image';
import { moderateScale } from 'react-native-size-matters';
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
      <View style={styles.sectionHeading}>
        <Text style={styles.sectionEyebrow}>YOUR NEXT FAVORITE</Text>
        <Text style={styles.sectionTitle}>Popular artists</Text>
      </View>

      <FlatList
        data={ArtistsData}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.name}_${index}`}
        contentContainerStyle={styles.artistFlatList}
        renderItem={({ item }) => (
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
        )}
      />
      <View style={[styles.sectionHeading, styles.languageSectionHeading]}>
        <Text style={styles.sectionEyebrow}>EXPLORE BY MOOD</Text>
        <Text style={styles.sectionTitle}>Browse by language</Text>
      </View>
    </View>
  );
};

export default ArtistBlock;
