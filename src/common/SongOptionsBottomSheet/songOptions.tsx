import { moderateScale } from "react-native-size-matters";
import React from 'react';
import { View } from 'react-native';
import {
  ArrowTopRightOnSquareIcon,
  HeartIcon,
  PlayIcon,
} from 'react-native-heroicons/outline';
import { HeartIcon as HeartIconSolid } from 'react-native-heroicons/solid';
import AddToPlayListIcon from '../../assets/vectorImages/AddToPlayListIcon';
import AddToQueueIcon from '../../assets/vectorImages/AddToQueueIcon';
import { ColorList } from '../../constants/colors';
import { styles } from '../../styles/SongOptionsBottomSheet.styles';
import { SongResponseType } from '../../type/SearchSongByQueryType';
import { handleshareSongClick } from '../../utils/Utility';

type SongOption = {
  id: string;
  title: string;
  icon: React.ReactNode;
  onPress: () => void;
};

export const buildSongOptions = ({
  item,
  isLiked,
  onPlay,
  onLike,
  onAddToPlaylist,
  onAddToQueue,
}: {
  item?: SongResponseType;
  isLiked: boolean;
  onPlay: () => void;
  onLike: () => void;
  onAddToPlaylist: () => void;
  onAddToQueue: () => void;
}): SongOption[] => [
  {
    id: 'play',
    title: 'Play',
    icon: <PlayIcon color={ColorList.white} />,
    onPress: onPlay,
  },
  {
    id: 'like',
    title: isLiked ? 'Liked' : 'Like',
    icon: isLiked ? (
      <HeartIconSolid color="red" />
    ) : (
      <HeartIcon color={ColorList.white} />
    ),
    onPress: onLike,
  },
  {
    id: 'share',
    title: 'Share',
    icon: <ArrowTopRightOnSquareIcon color={ColorList.white} size={moderateScale(20)} />,
    onPress: () => handleshareSongClick(item?.name ?? '', item?.album?.name ?? "", item?.id ?? ''),
  },
  {
    id: 'playlist',
    title: 'Add to Playlist',
    icon: <AddToPlayListIcon />,
    onPress: onAddToPlaylist,
  },
  {
    id: 'play-next',
    title: 'Play Next',
    icon: (
      <View style={styles.queueIconWrapper}>
        <AddToQueueIcon />
      </View>
    ),
    onPress: () => undefined,
  },
  {
    id: 'queue',
    title: 'Add to Queue',
    icon: <AddToQueueIcon />,
    onPress: onAddToQueue,
  },
];
