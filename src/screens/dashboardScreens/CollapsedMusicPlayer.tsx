import {
  Pressable,
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
} from 'react-native';
import { usePlayerStore } from '../../zustand/playerStore';
import { ColorList } from '../../constants/colors';
import FastImage from '@d11/react-native-fast-image';
import { getArtistsName } from '../../utils/Utility';
import { PauseIcon, PlayIcon } from 'react-native-heroicons/solid';
import TextTicker from 'react-native-text-ticker';
import useTrackPlayer from '../../hooks/useTrackPlayer';

export const CollapsedMusicPlayer = () => {
  const { expand, songRespData } = usePlayerStore();
  const { isPlaying, togglePlayPause } = useTrackPlayer();

  return (
    <Pressable
      onPress={() => {
        expand();
      }}
      style={styles.container}
    >
      <View style={styles.songContainer}>
        <FastImage
          source={{
            uri: songRespData?.image[2].url ?? songRespData?.image[0].url,
          }}
          style={styles.albumArt}
        />
        <View style={styles.textContainer}>
          <TextTicker
            duration={9000}
            loop
            bounce={false}
            repeatSpacer={50}
            marqueeDelay={1000}
            style={styles.songTitle}
          >
            {songRespData?.name?.replaceAll?.('&quot;', '"') ?? ''}
          </TextTicker>

          <Text numberOfLines={1} style={styles.artistName}>
            {songRespData && getArtistsName(songRespData.artists)}
          </Text>
        </View>
        <TouchableOpacity activeOpacity={0.65} onPress={togglePlayPause}>
          {isPlaying ? (
            <PauseIcon color={ColorList.white} />
          ) : (
            <PlayIcon color={ColorList.white} />
          )}
        </TouchableOpacity>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: ColorList.black,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    borderTopColor: ColorList.surface,
  },
  songContainer: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  albumArt: {
    width: 45,
    height: 45,
    borderWidth: 1,
    borderColor: ColorList.gray4,
    borderRadius: 8,
  },
  textContainer: {
    flex: 1,
    gap: 2,
  },
  songTitle: {
    color: ColorList.white,
    fontWeight: 'bold',
  },
  artistName: {
    color: ColorList.gray4,
    fontWeight: 'thin',
    width: '95%',
    fontSize: 12,
  },
  text: {
    color: ColorList.white,
  },
});
