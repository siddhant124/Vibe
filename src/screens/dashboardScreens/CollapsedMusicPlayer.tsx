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
import { moderateScale } from 'react-native-size-matters';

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
            {decodeHtmlEntities(activeTrack?.title ?? '')}
          </TextTicker>

          <Text numberOfLines={1} style={styles.artistName}>
            {decodeHtmlEntities(activeTrack?.artist ?? '')}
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
    height: moderateScale(58),
    backgroundColor: ColorList.surface,
    justifyContent: 'center',
    paddingHorizontal: moderateScale(8),
    borderWidth: 0.6,
    borderColor: ColorList.borderSubtle,
    borderRadius: moderateScale(29),
    shadowColor: ColorList.black,
    shadowOffset: { width: 0, height: moderateScale(5) },
    shadowOpacity: 0.45,
    shadowRadius: 7,
    elevation: 8,
  },
  songContainer: {
    flexDirection: 'row',
    gap: moderateScale(8),
    alignItems: 'center',
  },
  albumArt: {
    width: moderateScale(35),
    height: moderateScale(35),
    borderWidth: 1,
    borderColor: ColorList.gray4,
    borderRadius: moderateScale(99),
  },
  textContainer: {
    flex: 1,
  },
  songTitle: {
    color: ColorList.white,
    fontWeight: 'bold',
    fontSize: moderateScale(12)
  },
  artistName: {
    color: ColorList.gray4,
    fontWeight: 'thin',
    width: '95%',
    fontSize: moderateScale(10),
  },
  text: {
    color: ColorList.white,
  },
});
