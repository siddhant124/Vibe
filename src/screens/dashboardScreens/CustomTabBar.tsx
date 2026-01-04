/* eslint-disable react-native/no-inline-styles */
import { BottomTabBar } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { usePlayerStore } from '../../zustand/playerStore';
import { CollapsedMusicPlayer } from './CollapsedMusicPlayer';

export const CustomTabBar = (props: any) => {
  const isExpanded = usePlayerStore(s => s.isExpanded);

  return (
    <View>
      <View style={{ height: 65 }}>
        {!isExpanded && <CollapsedMusicPlayer />}
      </View>

      <BottomTabBar {...props} />
    </View>
  );
};
