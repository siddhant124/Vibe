import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  Image,
  FlatList,
} from 'react-native';
import { ArrowLongLeftIcon, PlusIcon } from 'react-native-heroicons/outline';
import { styles } from '../../styles/SongOptionsBottomSheet.styles';
import { ColorList } from '../../constants/colors';
import { PlayListState } from '../../zustand/playlistStore';

interface PlaylistSelectionViewProps {
  playlists: PlayListState[];
  onBack: () => void;
  onCreatePress: () => void;
  onSelectPlaylist: (playlist: PlayListState) => void;
}

const PlaylistSelectionView = ({
  playlists,
  onBack,
  onCreatePress,
  onSelectPlaylist,
}: PlaylistSelectionViewProps) => {
  return (
    <View style={styles.playlistScreenContent}>
      <View style={styles.playlistHeader}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBack}
          style={styles.circleButton}
        >
          <ArrowLongLeftIcon size={24} color={ColorList.white} />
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
          <PlusIcon size={18} color={ColorList.white} />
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
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => onSelectPlaylist(item)}
              style={styles.playlistItem}
            >
              <Image
                source={{ uri: item.songList[0]?.image?.[2]?.url }}
                style={styles.playlistItemCover}
              />

              <View style={styles.playlistItemDetails}>
                <Text style={styles.playlistItemTitle}>
                  {item.playlistName}
                </Text>
                <View style={styles.playlistItemMetaBadge}>
                  <Text style={styles.playlistItemMetaText}>
                    {item.totalSongs} tracks
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          )}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

export default React.memo(PlaylistSelectionView);