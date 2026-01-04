import { View, Text } from 'react-native';
import React from 'react';
import LayoutScreen from '../../../common/LayoutScreen';
import { ColorList } from '../../../constants/colors';

const SearchSongScreen = () => {
  return (
    <LayoutScreen>
      <View>
        <Text
          style={{
            color: ColorList.white,
          }}
        >
          SearchSongScreen
        </Text>
      </View>
    </LayoutScreen>
  );
};

export default SearchSongScreen;
