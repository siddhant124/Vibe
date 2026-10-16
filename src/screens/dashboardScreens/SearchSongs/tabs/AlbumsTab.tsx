import { moderateScale } from 'react-native-size-matters';
import {
  Text,
  FlatList,
  Pressable,
  View,
  Image,
  ListRenderItem,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect } from 'react';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import { ListFooter } from '../../../../common/ArtistLanguageBS';
import { ColorList } from '../../../../constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import { MusicalNoteIcon } from 'react-native-heroicons/solid';
import { albumsTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';
import useFetchAlbums from '../../../../hooks/useFetchAlbums';
import { AllAlbums } from '../../../../type/SearchAlbumsRespType';
import { getArtistsName } from '../../../../utils/Utility';

const renderAlbumItem: ListRenderItem<AllAlbums> = ({ item }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={`Album: ${item.name} by ${item.artists}`}
    style={({ pressed }) => [
      styles.albumCard,
      pressed && styles.albumCardPressed,
    ]}
    onPress={() => {
      console.log('Album pressed:', item.name);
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
        {item.name}
      </Text>
      <Text style={styles.albumArtist} numberOfLines={1}>
        {getArtistsName(item.artists) || item.description}
      </Text>
      {!!item.year && <Text style={styles.albumYear}>{item.year}</Text>}
    </View>
    <View pointerEvents="none" style={styles.glassHighlight} />
  </Pressable>
);


const AlbumsTab = ({ searchQuery }: { searchQuery: string }) => {

  const { isLoading, totalSongs, albumResponse, fetchAlbums } = useFetchAlbums(searchQuery);

  useEffect(() => {
    fetchAlbums();
  }, [searchQuery]);

  const loadMore = () => {
    if (isLoading) return;
    if (albumResponse.length >= totalSongs) return;
    console.log('current page', albumResponse.length / 10);
    fetchAlbums(albumResponse.length / 10 + 1);
  };

  if (!isLoading && !albumResponse?.length) {
    return (
      <NoSongFoundView
        title={`No Albums Found`}
      />
    );
  }

  if (isLoading && albumResponse.length === 0) {
    return (
      <View style={styles.initialLoader}>
        <ActivityIndicator color={ColorList.white} size={'large'} />
      </View>
    );
  }

  return (
    <View style={styles.flexOne}>
      <FlatList
        data={albumResponse ?? []}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        numColumns={2}
        renderItem={renderAlbumItem}
        ListFooterComponent={() =>
          ListFooter({
            loadMoreSongs: loadMore,
            totalPages: Math.ceil(totalSongs / 10),
            currentPage: Math.ceil(albumResponse.length / 10),
            isLoading,
          })
        }
      />
    </View>
  );
};

export default AlbumsTab;
