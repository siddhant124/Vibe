import { moderateScale } from 'react-native-size-matters';
import React from 'react';
import { View } from 'react-native';
import {
  ArrowTopRightOnSquareIcon,
  ForwardIcon,
  HeartIcon,
  PlayIcon,
  SparklesIcon,
  UserIcon,
  MusicalNoteIcon,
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
  onPlayNext,
  onAddToQueue,
  onStartRadio,
  onGoToAlbum,
  onGoToArtist,
}: {
  item?: SongResponseType;
  isLiked: boolean;
  onPlay: () => void;
  onLike: () => void;
  onAddToPlaylist: () => void;
  onPlayNext: () => void;
  onAddToQueue: () => void;
  onStartRadio?: () => void;
  onGoToAlbum?: () => void;
  onGoToArtist?: () => void;
}): SongOption[] => {
  const options: SongOption[] = [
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
        <HeartIconSolid color="#FF5C77" />
      ) : (
        <HeartIcon color={ColorList.white} />
      ),
      onPress: onLike,
    },
    {
      id: 'play-next',
      title: 'Play Next',
      icon: (
        <View style={styles.queueIconWrapper}>
          <ForwardIcon color="#F5C98B" size={moderateScale(20)} />
        </View>
      ),
      onPress: onPlayNext,
    },
    {
      id: 'queue',
      title: 'Add to Queue',
      icon: <AddToQueueIcon />,
      onPress: onAddToQueue,
    },
    {
      id: 'playlist',
      title: 'Add to Playlist',
      icon: <AddToPlayListIcon />,
      onPress: onAddToPlaylist,
    },
    {
      id: 'share',
      title: 'Share',
      icon: (
        <ArrowTopRightOnSquareIcon
          color={ColorList.white}
          size={moderateScale(20)}
        />
      ),
      onPress: () =>
        handleshareSongClick(
          item?.name ?? '',
          item?.album?.name ?? '',
          item?.id ?? '',
        ),
    },
  ];

  if (onStartRadio) {
    options.push({
      id: 'radio',
      title: 'Song Radio',
      icon: <SparklesIcon color="#F5C98B" size={moderateScale(20)} />,
      onPress: onStartRadio,
    });
  }

  if (onGoToAlbum && item?.album?.id) {
    options.push({
      id: 'album',
      title: 'View Album',
      icon: <MusicalNoteIcon color={ColorList.white} size={moderateScale(20)} />,
      onPress: onGoToAlbum,
    });
  }

  if (onGoToArtist && item?.artists?.primary?.[0]?.id) {
    options.push({
      id: 'artist',
      title: 'View Artist',
      icon: <UserIcon color={ColorList.white} size={moderateScale(20)} />,
      onPress: onGoToArtist,
    });
  }

  return options;
};
