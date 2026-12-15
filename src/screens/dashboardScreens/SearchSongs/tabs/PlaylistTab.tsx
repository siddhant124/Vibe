import {
  Text,
  FlatList,
  Pressable,
  View,
  ListRenderItem,
  ActivityIndicator,
} from 'react-native';
import { useEffect } from 'react';
import FastImage from '@d11/react-native-fast-image';
import NoSongFoundView from '../../../../common/NoSongFoundView';
import { playlistTabStyles as styles } from '../../../../styles/SearchSongsTabs.styles';
import { Playlist } from '../../../../type/PlaylistSearchRespType';
import { ListFooter } from '../../../../common/ArtistLanguageBS';
import useFetchPlaylist from '../../../../hooks/useFetchPlaylist';
import { ColorList } from '../../../../constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import { decodeHtmlEntities } from '../../../../utils/Utility';
import { ScreenNames } from '../../../../common/ScreenNames';

const renderPlaylistItem =
  (onPress: (playlist: Playlist) => void): ListRenderItem<Playlist> =>
  ({ item }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={`${decodeHtmlEntities(item.name)}, ${item.songCount} songs${item.explicitContent ? ', explicit content' : ''}`}
    android_ripple={{
      color: 'rgba(255, 255, 255, 0.1)',
      borderless: false,
      radius: 300,
    }}
    style={({ pressed }) => [
      styles.playlistCard,
      pressed && styles.playlistCardPressed,
    ]}
    onPress={() => onPress(item)}
  >
    <View style={styles.playlistImageContainer}>
      <FastImage
        source={{ uri: item.image[2]?.url ?? item.image[0]?.url ?? '' }}
        resizeMode="cover"
        style={styles.playlistImage as any}
      />
      <LinearGradient
        colors={['rgba(0,0,0,0.02)', 'rgba(0,0,0,0.72)']}
        locations={[0.4, 1]}
        style={styles.playlistImageGradient}
        pointerEvents="none"
      />
      {item.explicitContent && (
        <View style={styles.explicitBadge}>
          <Text style={styles.explicitText}>E</Text>
        </View>
      )}
      <View style={styles.songCountBadge}>
        <Text style={styles.songCountText}>
          {item.songCount} {item.songCount === 1 ? 'song' : 'songs'}
        </Text>
      </View>
    </View>
    <View style={styles.playlistInfo}>
      <Text style={styles.playlistTitle} numberOfLines={2}>
        {decodeHtmlEntities(item.name)}
      </Text>
      {!!item.language && (
        <View style={styles.languageBadge}>
          <Text style={styles.languageText}>{item.language}</Text>
        </View>
      )}
    </View>
  </Pressable>
);

const PlaylistTab = ({
  navigation,
  searchQuery,
}: {
  navigation: any;
  searchQuery: string;
}) => {
  const { isLoading, totalSongs, fetchPlaylist, playlistResponse } = useFetchPlaylist(searchQuery);

  useEffect(() => {
    fetchPlaylist();
  }, [searchQuery]);

  const handlePlaylistPress = (playlist: Playlist) => {
    navigation.navigate(ScreenNames.PlaylistDetailsScreen, {
      playlistId: playlist.id,
      playlistName: decodeHtmlEntities(playlist.name),
      playlistImage: playlist.image?.[2]?.url ?? playlist.image?.[0]?.url ?? '',
    });
  };

  const loadMore = () => {
    if (isLoading) return;
    if (playlistResponse.length >= totalSongs) return;
    console.log('current page', playlistResponse.length / 10);
    fetchPlaylist(playlistResponse.length / 10 + 1);
  };

  if (!isLoading && !playlistResponse?.length) {
    return (
      <NoSongFoundView
        title={`No Playlists Found`}
      />
    );
  }

  if (isLoading && playlistResponse.length === 0) {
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
        data={playlistResponse}
        style={styles.flatList}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
        columnWrapperStyle={styles.columnWrapper}
        numColumns={2}
        renderItem={renderPlaylistItem(handlePlaylistPress)}
        ListFooterComponent={() =>
          ListFooter({
            loadMoreSongs: loadMore,
            totalPages: Math.ceil(totalSongs / 10),
            currentPage: Math.ceil(playlistResponse.length / 10),
            isLoading,
          })
        }
      />
    </View>
  );
};

export default PlaylistTab;
