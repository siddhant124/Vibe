import { moderateScale } from "react-native-size-matters";
import { View, Text } from 'react-native';
import React from 'react';
import FastImage from '@d11/react-native-fast-image';
import { ColorList } from '../constants/colors';

const NoSongsScreenComponent = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <FastImage
        source={require('../assets/images/app_icon.png')}
        style={{
          width: moderateScale(60),
          height: moderateScale(60),
          opacity: 0.7,
        }}
      />
      <Text
        style={{
          color: ColorList.white,
          fontWeight: 'semibold',
          fontSize: moderateScale(14),
        }}
      >
        Vibe hai
      </Text>
    </View>
  );
};

export default NoSongsScreenComponent;
