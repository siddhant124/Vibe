import {
  Text,
  FlatList,
  Pressable,
  View,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect } from 'react';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import FastImage from '@d11/react-native-fast-image';
import { ChevronRightIcon } from 'react-native-heroicons/solid';
import { UserIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../../../../constants/colors';
import { artistTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';
import useFetchArtist from '../../../../hooks/useFetchArtist';
import { ArtistDataType } from '../../../../type/SearchSongByQueryType';
import { ListFooter } from '../../../../common/ArtistLanguageBS';
import { decodeHtmlEntities } from '../../../../utils/Utility';
import { ScreenNames } from '../../../../common/ScreenNames';

const renderArtistItem = (
  item: ArtistDataType,
  handleAlbumPress: (artist: ArtistDataType) => () => void,
) => {
  const name = decodeHtmlEntities(item.name);
  const imageUrl = item.image[2]?.url ?? item.image[0]?.url;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${name}${item.role ? `, ${item.role}` : ''}`}
      style={({ pressed }) => [
        styles.artistCard,
        pressed && styles.artistCardPressed,
      ]}
      onPress={handleAlbumPress(item)}
    >
      <View style={styles.artistRow}>
        <View style={styles.artistImageFrame}>
          {imageUrl ? (
            <FastImage
              source={{ uri: imageUrl }}
              resizeMode="cover"
              style={styles.artistImage}
            />
          ) : (
            <View style={styles.artistImagePlaceholder}>
              <UserIcon size={26} color="#A7A7B0" />
            </View>
          )}
        </View>
        <View style={styles.artistDetails}>
          <Text numberOfLines={1} style={styles.artistTitle}>
            {name}
          </Text>
          <View style={styles.artistMetadata}>
            {!!item.type && (
              <View style={styles.artistTypeBadge}>
                <Text style={styles.artistTypeText}>{item.type}</Text>
              </View>
            )}
          </View>
        </View>
        <View style={styles.artistChevron}>
          <ChevronRightIcon size={18} color={ColorList.white} />
        </View>
      </View>
    </Pressable>
  );
};

const ArtistTab = ({navigation, searchQuery }: { navigation: any; searchQuery: string }) => {
  const {
    artistResponse,
    isLoading,
    totalSongs,
    fetchArtist,
  } = useFetchArtist(searchQuery);

  useEffect(() => {
    fetchArtist();
  }, [searchQuery]);

  const handleAlbumPress = (artist: ArtistDataType) => () => {
    navigation.navigate(ScreenNames.ArtistDetailsScreen, {
      artistId: artist.id,
      artistName: decodeHtmlEntities(artist.name),
      artistImage: artist.image?.[2]?.url ?? artist.image?.[0]?.url ?? '',
    });
  };

  const loadMore = () => {
    if (isLoading) return;
    if (artistResponse.length >= totalSongs) return;
    console.log('current page', artistResponse.length / 10);
    fetchArtist(artistResponse.length / 10 + 1);
  };

  if (!isLoading && !artistResponse?.length) {
    return <NoSongFoundView title="No Artists Found" />;
  }

  if (isLoading && artistResponse.length === 0) {
    return (
      <View style={styles.initialLoader}>
        <ActivityIndicator color={ColorList.white} size={'large'} />
      </View>
    );
  }

  return (
    <View style={styles.flexOne}>
      <FlatList
        nestedScrollEnabled
        data={artistResponse ?? []}
        contentContainerStyle={styles.flatListContent}
        style={styles.flatList}
        renderItem={({ item }) => renderArtistItem(item, handleAlbumPress)}
        ListFooterComponent={() =>
          ListFooter({
            loadMoreSongs: loadMore,
            totalPages: Math.ceil(totalSongs / 10),
            currentPage: Math.ceil(artistResponse.length / 10),
            isLoading,
          })
        }
      />
    </View>
  );
};

export default ArtistTab;
