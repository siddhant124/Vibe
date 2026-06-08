import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../../styles/playlist/PlaylistSongsBottomSheet.styles';
import { ColorList } from '../../constants/colors';
import { PlayListState } from '../../zustand/playlistStore';

const SheetHeader = ({ playListData, total }: { playListData: PlayListState | null; total?: number }) => {
  return (
    <View style={styles.sheetHeader}>
      <View>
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
