import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import { ArrowLongLeftIcon, PlusIcon } from 'react-native-heroicons/outline';
import { styles } from '../../styles/SongOptionsBottomSheet.styles';
import { ColorList } from '../../constants/colors';
import { PlayListState } from '../../zustand/playlistStore';
import FastImage from '@d11/react-native-fast-image';
import { moderateScale } from 'react-native-size-matters';

interface PlaylistSelectionViewProps {
  playlists: PlayListState[];
  onBack: () => void;
  onCreatePress: () => void;
  onSelectPlaylist: (playlist: PlayListState) => void;
  isLoading: boolean;
  selectedPlaylistId: string;
}

const PlaylistSelectionView = ({
  playlists,
  onBack,
  onCreatePress,
  onSelectPlaylist,
  isLoading,
  selectedPlaylistId,
}: PlaylistSelectionViewProps) => {
  return (
    <View style={styles.playlistScreenContent}>
      <View style={styles.playlistHeader}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBack}
          style={styles.circleButton}
        >
          <ArrowLongLeftIcon size={moderateScale(24)} color={ColorList.white} />
        </TouchableOpacity>

        <Text style={styles.playlistTitle}>Select Playlist</Text>

        <View style={styles.circleButtonPlaceholder} />
      </View>

      <View style={styles.playlistToolbar}>
        <Text style={styles.playlistSectionTitle}>Your Playlists</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onCreatePress}
          style={styles.createButtonRow}
        >
          <PlusIcon size={moderateScale(18)} color={ColorList.white} />
        </TouchableOpacity>
      </View>

      {playlists.length === 0 ? (
        <View style={styles.playlistEmptyState}>
          <Text style={styles.playlistEmptyText}>No Playlist found</Text>
        </View>
      ) : (
        <FlatList
          data={playlists}
          keyExtractor={item => item.id}
          renderItem={({ item }) => {
            const coverUri =
              item.songList.length > 0
                ? item.songList?.[0]?.image?.[2]?.url
                : item.thumbnailImage;
            return (
              <TouchableOpacity
                disabled={isLoading}
                onPress={() => onSelectPlaylist(item)}
                style={styles.playlistItem}
              >
                {coverUri ? (
                  item.songList.length === 0 && item.totalSongs === 0 ? (
                    <View style={styles.decorativeBlob}>
                      <Text style={styles.coverFallback}>🎧</Text>
                    </View>
                  ) : (
                    <FastImage
                      source={{ uri: coverUri }}
                      style={styles.playlistItemCover}
                      resizeMode="cover"
                    />
                  )
                ) : (
                  <View style={styles.decorativeBlob}>
                    <Text style={styles.coverFallback}>🎧</Text>
                  </View>
                )}

                <View style={styles.playlistItemDetails}>
                  <Text style={styles.playlistItemTitle}>
                    {item.playlistName}
                  </Text>
                  <View style={styles.playlistItemMetaBadge}>
                    {isLoading && selectedPlaylistId === item.id ? (
                      <ActivityIndicator size="small" color={ColorList.white} />
                    ) : (
                      <Text style={styles.playlistItemMetaText}>
                        {item.songList.length === 0
                          ? item.totalSongs
                          : item.songList.length}
                      </Text>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default React.memo(PlaylistSelectionView);
