import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { XMarkIcon } from 'react-native-heroicons/outline';
import { styles } from '../../styles/playlist/PlaylistSongsBottomSheet.styles';
import { ColorList } from '../../constants/colors';
import { PlayListState } from '../../zustand/playlistStore';

const SheetHeader = ({
  playListData,
  total,
  onClose,
}: {
  playListData: PlayListState | null;
  total?: number;
  onClose: () => void;
}) => {
  return (
    <View style={styles.sheetHeaderRow}>
      <View style={styles.sheetHeader}>
        <Text style={styles.sheetTitle} numberOfLines={1}>
          {playListData?.playlistName ?? 'Playlist'}
        </Text>

        <Text style={styles.sheetSubtitle} numberOfLines={1}>
          {playListData ? `${total ?? playListData.totalSongs} tracks` : 'No songs yet'}
        </Text>
      </View>
    </View>
  );
};

export default SheetHeader;
