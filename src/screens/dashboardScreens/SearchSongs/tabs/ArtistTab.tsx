import { Text, FlatList, Pressable, View, ListRenderItem } from 'react-native';
import React from 'react';
import { GlobalSearchArtistType } from '../../../../type/GlobalSearchRespType';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import FastImage from '@d11/react-native-fast-image';
import { ChevronRightIcon } from 'react-native-heroicons/solid';
import { ColorList } from '../../../../constants/colors';
import { artistTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';

const renderArtistItem: ListRenderItem<GlobalSearchArtistType> = ({ item }) => (
  <Pressable
    style={({ pressed }) => [
      styles.pressableBase,
      pressed && styles.pressed,
    ]}
    onPress={() => {
      console.log('Song pressed:', item.title);
    }}
  >
    <View style={styles.artistRow}>
      <FastImage
        source={{ uri: item.image[2].url }}
        style={styles.artistImage}
      />
      <View style={styles.textContainer}>
        <View style={styles.textWrapper}>
          <Text numberOfLines={1} style={styles.artistTitle}>
            {item.title}
          </Text>
          <Text style={styles.artistDescription}>{item.description}</Text>
        </View>
        <ChevronRightIcon color={ColorList.white} />
      </View>
    </View>
  </Pressable>
);

const ArtistTab = ({ data }: { data: GlobalSearchArtistType[] }) => {
  if (!data?.length) {
    return <NoSongFoundView title={'No Artist Found'} />;
  }

  return (
    <View style={styles.flexOne}>
      <FlatList
        nestedScrollEnabled
        data={data}
        contentContainerStyle={styles.flatListContent}
        style={styles.flatList}
        renderItem={renderArtistItem}
      />
    </View>
  );
};

export default ArtistTab;
