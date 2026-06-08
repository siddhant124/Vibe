/* eslint-disable react-native/no-inline-styles */
import { BottomTabBar } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { usePlayerStore } from '../../zustand/playerStore';
import { CollapsedMusicPlayer } from './CollapsedMusicPlayer';
import { useQueueStore } from '../../zustand/queueStore';

export const CustomTabBar = (props: any) => {
  const { isExpanded } = usePlayerStore();
  const { songsQueue } = useQueueStore();

  return (
    <View>
      {songsQueue.length > 0 && (
        <View style={{ height: 60 }}>
          {!isExpanded && <CollapsedMusicPlayer />}
        </View>
      )}

      <BottomTabBar {...props} />
    </View>
  );
};
