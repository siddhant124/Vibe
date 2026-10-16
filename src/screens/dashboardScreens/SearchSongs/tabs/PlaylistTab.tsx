import { Text, FlatList, Pressable, View, ListRenderItem } from 'react-native';
import React from 'react';
import { GlobalSearchPlaylistType } from '../../../../type/GlobalSearchRespType';
import FastImage from '@d11/react-native-fast-image';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import { playlistTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';

const renderPlaylistItem: ListRenderItem<GlobalSearchPlaylistType> = ({
  item,
}) => (
  <Pressable
    android_ripple={{
      color: 'rgba(255, 255, 255, 0.1)',
      borderless: false,
      radius: 300,
    }}
    style={({ pressed }) => [
      styles.pressableBase,
      pressed && styles.pressablePressed,
    ]}
    onPress={() => {
      console.log('Song pressed:', item.title);
    }}
  >
    <FastImage
      source={{ uri: item.image[2]?.url ?? item.image[0]?.url }}
      resizeMode="cover"
      style={styles.playlistImage}
    />
    <View style={styles.contentContainer}>
      <Text style={styles.playlistTitle} numberOfLines={2}>
        {item.title.replaceAll('&quot;', '"')}
      </Text>
      <Text style={styles.playlistDescription} numberOfLines={2}>
        {item.description}
      </Text>
      {item.language !== '' && (
        <View style={styles.languageBadge}>
          <Text style={styles.languageText}>{item.language.toUpperCase()}</Text>
        </View>
      )}
    </View>
  </Pressable>
);

const PlaylistTab = ({ data }: { data: GlobalSearchPlaylistType[] }) => {
  if (!data?.length) {
    return <NoSongFoundView title={'No Playlist Found'} />;
  }

  return (
    <View style={styles.flexOne}>
      <FlatList
        nestedScrollEnabled
        data={data}
        style={styles.flatList}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
        columnWrapperStyle={styles.columnWrapper}
        numColumns={2}
        renderItem={renderPlaylistItem}
      />
    </View>
  );
};

export default PlaylistTab;
