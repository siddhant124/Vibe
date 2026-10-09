import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import { View, Text, Image } from 'react-native';
import React from 'react';
import { ColorList } from '../constants/colors';

const NoSongFoundView = ({ title }: { title: string }) => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: moderateScale(8),
      }}
    >
      <Image
        source={require('../assets/images/app_icon.png')}
        style={{
          width: moderateScale(40),
          height: moderateScale(40),
        }}
      />
      <Text style={{ color: ColorList.white }}>{title}</Text>
    </View>
  );
};

export default NoSongFoundView;
