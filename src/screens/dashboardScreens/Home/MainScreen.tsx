import { View, Text } from 'react-native';
import React from 'react';
import LayoutScreen from '../../../common/LayoutScreen';
import { ColorList } from '../../../constants/colors';
import { usePlayerStore } from '../../../zustand/playerStore';

const MainScreen = () => {
  const { expand } = usePlayerStore();

  return (
    <LayoutScreen>
      <View>
        <Text
          style={{
            color: ColorList.white,
          }}
          onPress={() => {
            expand();
          }}
        >
          Home Screen
        </Text>
      </View>
    </LayoutScreen>
  );
};

export default MainScreen;
