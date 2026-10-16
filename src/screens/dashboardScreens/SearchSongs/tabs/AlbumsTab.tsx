import {
  Text,
  FlatList,
  Pressable,
  View,
  Image,
  ActivityIndicator,
} from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import React, { useEffect } from 'react';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import { ListFooter } from '../../../../common/ArtistLanguageBS';
import { ColorList } from '../../../../constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import { MusicalNoteIcon } from 'react-native-heroicons/solid';
import { albumsTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';
import useFetchAlbums from '../../../../hooks/useFetchAlbums';
import { AllAlbums } from '../../../../type/SearchAlbumsRespType';
import { decodeHtmlEntities, getArtistsName } from '../../../../utils/Utility';
import { ScreenNames } from '../../../../common/ScreenNames';

const formatPlayCount = (playCount: number) =>
  `${new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(playCount)} plays`;

const renderAlbumItem = ({ item, handleAlbumPress }: { item: AllAlbums; handleAlbumPress: (album: AllAlbums) => void }) => {
  const artistName = getArtistsName(item.artists) || item.description;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Album: ${decodeHtmlEntities(item.name)}${artistName ? ` by ${artistName}` : ''}`}
      style={({ pressed }) => [
        styles.albumCard,
        pressed && styles.albumCardPressed,
      ]}
      onPress={() => handleAlbumPress(item)}
    >
      <View style={styles.albumCover}>
        <Image
          source={{
            uri: item.image[2]?.url ?? item.image[0]?.url ?? '',
          }}
          style={styles.albumImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(0,0,0,0.18)', 'transparent', 'rgba(0,0,0,0.52)']}
          locations={[0, 0.45, 1]}
          style={styles.coverOverlay}
          pointerEvents="none"
        />
        <View style={styles.albumTypeBadge}>
          <MusicalNoteIcon size={moderateScale(10)} color={ColorList.white} />
          <Text style={styles.albumTypeText} numberOfLines={1}>
            {item.language || ''}
          </Text>
        </View>
        {item.explicitContent && (
          <View style={styles.explicitBadge}>
            <Text style={styles.explicitText}>E</Text>
          </View>
        )}
        {item.playCount != null && (
          <View style={styles.playCountBadge}>
            <Text style={styles.playCountText}>
              {formatPlayCount(item.playCount)}
            </Text>
          </View>
        )}
      </View>
      <View style={styles.albumInfo}>
        <Text style={styles.albumTitle} numberOfLines={2}>
          {decodeHtmlEntities(item.name)}
        </Text>
        <Text style={styles.albumArtist} numberOfLines={1}>
          {artistName || 'Various artists'}
        </Text>
        <View style={styles.albumMetadata}>
          {!!item.year && (
            <Text style={styles.albumMetadataText}>{item.year}</Text>
          )}
        </View>
      </View>
    </Pressable>
  )
};


const AlbumsTab = ({ navigation, searchQuery }: { navigation: any; searchQuery: string }) => {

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

  const handleAlbumPress = (album: AllAlbums) => {
    navigation.navigate(ScreenNames.AlbumDetailsScreen, { albumId: album.id });
  };

  return (
    <View style={styles.flexOne}>
      <FlatList
        data={albumResponse ?? []}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
        columnWrapperStyle={styles.columnWrapper}
        numColumns={2}
        renderItem={({ item }) => renderAlbumItem({ item, handleAlbumPress })}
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
