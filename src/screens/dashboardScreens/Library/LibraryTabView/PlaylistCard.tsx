import { View, Text, TouchableOpacity } from 'react-native';
import React, { Dispatch, SetStateAction } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { PlayIcon } from 'react-native-heroicons/outline';
import ShuffleIcon from '../../../../assets/vectorImages/ShuffleIcon';
import { ColorList } from '../../../../constants/colors';
import { styles } from './PlayListPage.styles';
import { PlayListState } from '../../../../zustand/playlistStore';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

interface PlaylistCardProps {
  playlist: PlayListState;
  onSelect: () => void;
  onShuffle: () => void;
  onPlay: () => void;
  enableDeletePlaylist: boolean;
  deletePlaylistItems: string[];
  handleAddItemsToDelete: () => void;
  handlePlaylistLongPess: () => void;
}

const PlaylistCard = ({
  playlist,
  onSelect,
  onShuffle,
  onPlay,
  enableDeletePlaylist,
  deletePlaylistItems,
  handleAddItemsToDelete,
  handlePlaylistLongPess,
}: PlaylistCardProps) => {
  const coverUri = playlist.songList?.[0]?.image?.[2]?.url;

  return (
    <View
      style={{
        flexDirection: 'row',
      }}
    >
      {enableDeletePlaylist && (
        <View
          style={{ width: 36, justifyContent: 'center', alignItems: 'center' }}
        >
          <BouncyCheckbox
            isChecked={deletePlaylistItems.includes(playlist.id)}
            iconImageStyle={{ tintColor: 'black' }}
            size={20}
            fillColor="#FFF"
            unFillColor="#000"
            iconStyle={{ borderColor: 'red' }}
            innerIconStyle={{ borderWidth: 2 }}
            onPress={handleAddItemsToDelete}
          />
        </View>
      )}

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onSelect}
        style={[styles.card]}
        onLongPress={handlePlaylistLongPess}
      >
        <View style={styles.coverWrapper}>
          <View style={styles.decorativeBlob} />
          {coverUri ? (
            <FastImage
              source={{ uri: coverUri }}
              style={styles.coverImage}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.coverFallback}>🎧</Text>
          )}
        </View>

        <View style={styles.cardBody}>
          <Text numberOfLines={1} style={styles.playlistTitle}>
            {playlist.playlistName}
          </Text>
          <View style={styles.metaRow}>
            <View style={styles.trackBadge}>
              <Text style={styles.trackBadgeText}>
                {playlist.totalSongs} tracks
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onShuffle}
            disabled={enableDeletePlaylist}
            style={styles.iconButton}
          >
            <ShuffleIcon />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onPlay}
            disabled={enableDeletePlaylist}
            style={styles.iconButton}
          >
            <PlayIcon color={ColorList.white} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(PlaylistCard);
