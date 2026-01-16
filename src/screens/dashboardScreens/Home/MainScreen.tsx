import { View, Text } from 'react-native';
import React from 'react';
import LayoutScreen from '../../../common/LayoutScreen';
import { ColorList } from '../../../constants/colors';
import { globalSearch, searchSongs } from '../../../services/searchService';

const MainScreen = () => {
  return (
    <LayoutScreen>
      <View>
        <Text
          style={{
            color: ColorList.white,
          }}
          onPress={() => {
            searchSongs('cubicles tvf');
            globalSearch('cubicles tvf');
          }}
        >
          Home Screen
        </Text>
        <Text
          style={{
            color: ColorList.white,
          }}
          onPress={() => {
            searchSongs('cubicles tvf');
          }}
        >
          Home Screen
        </Text>
      </View>
    </LayoutScreen>
  );
};

export default MainScreen;
