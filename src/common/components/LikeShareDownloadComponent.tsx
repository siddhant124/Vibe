import { View, TouchableOpacity, StyleSheet, Text, ActivityIndicator } from 'react-native';
import React from 'react';
import {
  ArrowTopRightOnSquareIcon,
  ClockIcon,
  FilmIcon,
  InformationCircleIcon,
  SparklesIcon,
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
    marginTop: moderateScale(12),
    flexWrap: 'wrap',
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    minWidth: moderateScale(36),
    height: moderateScale(36),
    paddingHorizontal: moderateScale(8),
    borderRadius: moderateScale(99),
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.17)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(4),
  },
  iconContainerActive: {
    backgroundColor: 'rgba(245, 201, 139, 0.16)',
    borderColor: 'rgba(245, 201, 139, 0.5)',
  },
  pillText: {
    color: ColorList.white,
    fontSize: moderateScale(10),
    fontWeight: '700',
  },
  pillTextActive: {
    color: '#F5C98B',
  },
});

const ActionButton = ({
  icon,
  label,
  onPress,
  active = false,
  badgeText,
  disabled = false,
}: {
  icon?: React.ReactNode;
  label: string;
  onPress: () => void;
  active?: boolean;
  badgeText?: string;
  disabled?: boolean;
}) => (
  <TouchableOpacity
    activeOpacity={0.8}
    disabled={disabled}
    onPress={onPress}
    style={styles.actionButton}
    accessibilityRole="button"
    accessibilityLabel={label}
  >
    <View
      style={[
        styles.iconContainer,
        active && styles.iconContainerActive,
      ]}
    >
      {icon}
      {!!badgeText && (
        <Text
          style={[
            styles.pillText,
            active && styles.pillTextActive,
          ]}
        >
          {badgeText}
        </Text>
      )}
    </View>
  </TouchableOpacity>
);

const LikeShareDownloadComponent = ({
  songName,
  songId,
  album,
  handleAddPlaylistClicked,
  onOpenSleepTimer,
  sleepTimerLabel,
  onOpenSpeedModal,
  playbackRate = 1,
  onStartRadio,
  isLoadingRadio = false,
  onOpenSongInfo,
  onWatchVideo,
}: {
  songName: string;
  songId: string;
  album: string;
  handleAddPlaylistClicked: () => void;
  onOpenSleepTimer?: () => void;
  sleepTimerLabel?: string | null;
  onOpenSpeedModal?: () => void;
  playbackRate?: number;
  onStartRadio?: () => void;
  isLoadingRadio?: boolean;
  onOpenSongInfo?: () => void;
  onWatchVideo?: () => void;
}) => {
  return (
    <View style={styles.actions}>
      <ActionButton
        icon={<AddToPlayListIcon size={moderateScale(18)} />}
        label="Add to playlist"
        onPress={handleAddPlaylistClicked}
      />

      {onWatchVideo && (
        <ActionButton
          icon={<FilmIcon size={moderateScale(17)} color="#F5C98B" />}
          label="Watch MP4 video"
          badgeText="MP4"
          active
          onPress={onWatchVideo}
        />
      )}

      {onStartRadio && (
        <ActionButton
          icon={
            isLoadingRadio ? (
              <ActivityIndicator size="small" color="#F5C98B" />
            ) : (
              <SparklesIcon size={moderateScale(17)} color="#F5C98B" />
            )
          }
          label="Queue similar songs"
          badgeText="Radio"
          active
          disabled={isLoadingRadio}
          onPress={onStartRadio}
        />
      )}

      {onOpenSleepTimer && (
        <ActionButton
          icon={
            <ClockIcon
              size={moderateScale(17)}
              color={sleepTimerLabel ? '#F5C98B' : ColorList.white}
            />
          }
          label="Sleep timer"
          badgeText={sleepTimerLabel ?? undefined}
          active={!!sleepTimerLabel}
          onPress={onOpenSleepTimer}
        />
      )}

      {onOpenSpeedModal && (
        <ActionButton
          label="Playback speed"
          badgeText={`${playbackRate}x`}
          active={playbackRate !== 1}
          onPress={onOpenSpeedModal}
        />
      )}

      <ActionButton
        icon={
          <ArrowTopRightOnSquareIcon
            size={moderateScale(17)}
            color={ColorList.white}
          />
        }
        label="Share"
        onPress={() => handleshareSongClick(songName, album, songId)}
      />

      {onOpenSongInfo && (
        <ActionButton
          icon={
            <InformationCircleIcon
              size={moderateScale(18)}
              color={ColorList.white}
            />
          }
          label="Song info"
          onPress={onOpenSongInfo}
        />
      )}
    </View>
  );
};

export default LikeShareDownloadComponent;
