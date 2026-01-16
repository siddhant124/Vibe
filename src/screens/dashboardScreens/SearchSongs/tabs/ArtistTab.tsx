import { Text, FlatList, Pressable, View, StyleSheet } from 'react-native';
import React from 'react';
import { GlobalSearchArtistType } from '../../../../type/GlobalSearchRespType';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import FastImage from '@d11/react-native-fast-image';
import { ChevronRightIcon } from 'react-native-heroicons/solid';
import { ColorList } from '../../../../constants/colors';

const ArtistTab = ({ data }: { data: GlobalSearchArtistType[] }) => {
  if (!data?.length) {
    return <NoSongFoundView title={'No Artist Found'} />;
  }

  return (
    <FlatList
      nestedScrollEnabled
      data={data}
      contentContainerStyle={style.flatListContent}
      style={style.flatList}
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => [
            style.pressableBase,
            pressed && style.pressed,
          ]}
          onPress={() => {
            console.log('Song pressed:', item.title);
          }}
        >
          <View style={style.artistRow}>
            <FastImage
              source={{ uri: item.image[2].url }}
              style={style.artistImage}
            />
            <View style={style.textContainer}>
              <View style={style.textWrapper}>
                <Text numberOfLines={1} style={style.artistTitle}>
                  {item.title}
                </Text>
                <Text style={style.artistDescription}>{item.description}</Text>
              </View>
              <ChevronRightIcon color={ColorList.white} />
            </View>
          </View>
        </Pressable>
      )}
    />
  );
};

export default ArtistTab;

const style = StyleSheet.create({
  flatListContent: {
    gap: 14,
  },
  flatList: {
    paddingHorizontal: 16,
  },
  pressableBase: {
    transform: [{ scale: 1 }],
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
  artistRow: {
    flexDirection: 'row',
    gap: 10,
  },
  artistImage: {
    width: 50,
    height: 50,
    borderRadius: 999,
  },
  textContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textWrapper: {
    justifyContent: 'flex-start',
    width: '85%',
  },
  artistTitle: {
    color: ColorList.white,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  artistDescription: {
    color: ColorList.white,
  },
});
