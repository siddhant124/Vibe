import { View, Text, FlatList, Pressable, ListRenderItem, StyleSheet } from 'react-native';
import React, { Dispatch, SetStateAction } from 'react';
import { useNavigation } from '@react-navigation/native';
import FastImage from '@d11/react-native-fast-image';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import { moderateScale } from 'react-native-size-matters';
import { ArtistsData } from '../../../constants/constantValues';
import { RBSheetRef } from '../../../type/commonType';
import { ScreenNames } from '../../../common/ScreenNames';
import { ColorList } from '../../../constants/colors';

type ArtistItem = (typeof ArtistsData)[number];

const blockStyles = StyleSheet.create({
  container: {
    paddingTop: moderateScale(18),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: moderateScale(10),
  },
  title: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(18),
    fontWeight: '800',
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(2),
    paddingVertical: moderateScale(4),
  },
  seeAllText: {
    color: ColorList.accent,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  listContent: {
    gap: moderateScale(12),
  },
  artistItem: {
    width: moderateScale(78),
    alignItems: 'center',
  },
  artistImage: {
    width: moderateScale(66),
    height: moderateScale(66),
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: ColorList.accentBorder,
    marginBottom: moderateScale(6),
    backgroundColor: ColorList.surface,
  },
  artistName: {
    width: '100%',
    fontSize: moderateScale(11),
    fontWeight: '600',
    color: ColorList.textSecondary,
    textAlign: 'center',
  },
});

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
        blockStyles.artistItem,
        pressed && { opacity: 0.75, transform: [{ scale: 0.96 }] },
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
      <FastImage source={{ uri: item.link }} style={blockStyles.artistImage} />
      <Text style={blockStyles.artistName} numberOfLines={1}>
        {item.name}
      </Text>
    </Pressable>
  );

  return (
    <View style={blockStyles.container}>
      <View style={blockStyles.headerRow}>
        <Text style={blockStyles.title}>Artists</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Explore all artists"
          onPress={() => navigation.navigate(ScreenNames.ArtistsExploreScreen)}
          style={blockStyles.seeAllBtn}
        >
          <Text style={blockStyles.seeAllText}>See all</Text>
          <ChevronRightIcon size={moderateScale(15)} color={ColorList.accent} />
        </Pressable>
      </View>

      <FlatList
        data={ArtistsData.slice(0, 10)}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.name}_${index}`}
        contentContainerStyle={blockStyles.listContent}
        renderItem={renderArtistItem}
      />
    </View>
  );
};

export default ArtistBlock;
