/* eslint-disable react-native/no-inline-styles */
import { View, Text } from 'react-native';
import React from 'react';
import LayoutScreen from '../../../common/LayoutScreen';
import FastImage from '@d11/react-native-fast-image';
import { ColorList } from '../../../constants/colors';

const LikedSongsPage = () => {
  return (
    <LayoutScreen>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <FastImage
          source={require('../../../assets/images/app_icon.png')}
          style={{
            width: 60,
            height: 60,
            opacity: 0.7,
          }}
        />
        <Text
          style={{
            color: ColorList.white,
            fontWeight: 'semibold',
            fontSize: 14,
          }}
        >
          Vibe hai
        </Text>
      </View>
    </LayoutScreen>
  );
};

export default LikedSongsPage;
