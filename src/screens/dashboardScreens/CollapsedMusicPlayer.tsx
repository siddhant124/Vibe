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
import { PauseIcon, PlayIcon } from 'react-native-heroicons/solid';
import TextTicker from 'react-native-text-ticker';
import useTrackPlayer from '../../hooks/useTrackPlayer';
import { decodeHtmlEntities } from '../../utils/Utility';

export const CollapsedMusicPlayer = () => {
  const { expand, activeTrack } = usePlayerStore();
  const { isPlaying, togglePlayPause } = useTrackPlayer();
  if (!activeTrack) return null;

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
            uri: activeTrack?.artwork,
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
            {decodeHtmlEntities(activeTrack?.title ?? "")}
          </TextTicker>

          <Text numberOfLines={1} style={styles.artistName}>
            {decodeHtmlEntities(activeTrack?.artist ?? "")}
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
    borderWidth: 0.4,
    borderTopColor: ColorList.gray2,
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
