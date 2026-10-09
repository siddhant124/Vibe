import { View, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import {
  HeartIcon,
  ArrowTopRightOnSquareIcon,
  ArrowDownTrayIcon,
} from 'react-native-heroicons/outline';
import { ColorList } from '../../constants/colors';
import { handleshareSongClick } from '../../utils/Utility';
import AddToPlayListIcon from '../../assets/vectorImages/AddToPlayListIcon';
import { moderateScale } from 'react-native-size-matters';

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(10),
    marginTop: moderateScale(10),
  },
  actionButton: {
    width: moderateScale(44),
    alignItems: 'center',
    paddingVertical: moderateScale(2),
    borderRadius: moderateScale(14),
  },
  iconContainer: {
    width: moderateScale(34),
    height: moderateScale(34),
    borderRadius: moderateScale(99),
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.17)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const ActionButton = ({ icon, label, onPress }: any) => (
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={onPress}
    style={styles.actionButton}
    accessibilityRole="button"
    accessibilityLabel={label}
  >
    <View style={styles.iconContainer}>
      {icon}
    </View>
  </TouchableOpacity>
);

const LikeShareDownloadComponent = ({
  songName,
  songId,
  album,
  handleAddPlaylistClicked,
}: {
  songName: string;
  songId: string;
  album: string;
  handleAddPlaylistClicked: () => void;
}) => {
  return (
    <View style={styles.actions}>

      <ActionButton
        icon={<AddToPlayListIcon size={moderateScale(22)} />}
        label="Add to playlist"
        onPress={handleAddPlaylistClicked}
      />

      <ActionButton
        icon={<ArrowTopRightOnSquareIcon size={moderateScale(22)} color={ColorList.white} />}
        label="Share"
        onPress={() => handleshareSongClick(songName, album, songId)}
      />

      <ActionButton
        icon={<ArrowDownTrayIcon size={moderateScale(22)} color={ColorList.white} />}
        label="Download"
        onPress={() => {}}
      />
    </View>
  );
};

export default LikeShareDownloadComponent;
