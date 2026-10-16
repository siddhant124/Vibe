import { moderateScale } from 'react-native-size-matters';
import {
  Text,
  FlatList,
  Pressable,
  View,
  Image,
  ListRenderItem,
} from 'react-native';
import React from 'react';
import { GlobalSearchAlbumType } from '../../../../type/GlobalSearchRespType';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import { ColorList } from '../../../../constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import { MusicalNoteIcon } from 'react-native-heroicons/solid';
import { albumsTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';

const renderAlbumItem: ListRenderItem<GlobalSearchAlbumType> = ({ item }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={`Album: ${item.title} by ${item.artist}`}
    style={({ pressed }) => [
      styles.albumCard,
      pressed && styles.albumCardPressed,
    ]}
    onPress={() => {
      console.log('Album pressed:', item.title);
    }}
  >
    <View style={styles.imageContainer}>
      <Image
        source={{
          uri: item.image[2]?.url ?? item.image[0]?.url,
        }}
        style={styles.albumImage}
        resizeMode="cover"
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.02)', 'rgba(0,0,0,0.68)']}
        locations={[0.45, 1]}
        style={styles.imageGradient}
        pointerEvents="none"
      />
      {!!item.language && (
        <View style={styles.languageBadge}>
          <Text style={styles.languageText}>{item.language}</Text>
        </View>
      )}
      <View style={styles.coverType}>
        <MusicalNoteIcon
          size={moderateScale(12)}
          color={ColorList.white}
        />
        <Text style={styles.coverTypeText}>{item.type || 'ALBUM'}</Text>
      </View>
    </View>
    <View style={styles.infoContainer}>
      <View pointerEvents="none" style={styles.glassSurface} />
      <Text style={styles.albumTitle} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={styles.albumArtist} numberOfLines={1}>
        {item.artist || item.description}
      </Text>
      {!!item.year && <Text style={styles.albumYear}>{item.year}</Text>}
    </View>
    <View pointerEvents="none" style={styles.glassHighlight} />
  </Pressable>
);

const AlbumsTab = ({ data }: { data: GlobalSearchAlbumType[] }) => {
  if (!data?.length) {
    return <NoSongFoundView title="No Albums found" />;
  }

  return (
    <View style={styles.flexOne}>
      <FlatList
        data={data}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        numColumns={2}
        renderItem={renderAlbumItem}
      />
    </View>
  );
};

export default AlbumsTab;
