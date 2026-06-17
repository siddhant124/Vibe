import { View, Text, TouchableOpacity } from 'react-native';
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

const ActionButton = ({ icon, label, onPress }: any) => (
  <TouchableOpacity
    activeOpacity={0.8}
    onPress={onPress}
    style={{
      alignItems: 'center',
      gap: 8,
    }}
  >
    <View
      style={{
        width: moderateScale(54),
        height: moderateScale(54),
        borderRadius: moderateScale(27),

        backgroundColor: 'rgba(255,255,255,0.06)',

        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',

        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {icon}
    </View>

    <Text
      style={{
        color: ColorList.gray4,
        fontSize: moderateScale(12),
        fontWeight: '600',
      }}
    >
      {label}
    </Text>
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
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginTop: 6,
        paddingHorizontal: 20,
      }}
    >
      <ActionButton
        icon={<HeartIcon size={22} color={ColorList.white} />}
        label="Like"
        onPress={() => {}}
      />

      <ActionButton
        icon={<AddToPlayListIcon size={22} />}
        label="Add to playlist"
        onPress={handleAddPlaylistClicked}
      />

      <ActionButton
        icon={<ArrowTopRightOnSquareIcon size={22} color={ColorList.white} />}
        label="Share"
        onPress={() => handleshareSongClick(songName, album, songId)}
      />

      <ActionButton
        icon={<ArrowDownTrayIcon size={22} color={ColorList.white} />}
        label="Download"
        onPress={() => {}}
      />
    </View>
  );
};

export default LikeShareDownloadComponent;
