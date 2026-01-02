import { View, Text } from 'react-native';
import React from 'react';
import LayoutScreen from '../../common/LayoutScreen';
import { ColorList } from '../../constants/colors';

const MainScreen = () => {
  return (
    <LayoutScreen>
      <View>
        <Text
          style={{
            color: ColorList.white,
          }}
        >
          Home Screen
        </Text>
      </View>
    </LayoutScreen>
  );
};

export default MainScreen;
