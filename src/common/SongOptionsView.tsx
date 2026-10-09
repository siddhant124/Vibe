import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { ColorList } from '../constants/colors';

const SongOptionsView = ({
  icon,
  title,
  handleOnItemPressed,
  isDisabled = false,
}: {
  icon: React.ReactNode;
  title: string;
  handleOnItemPressed: () => void;
  isDisabled?: boolean;
}) => {
  return (
    <TouchableOpacity
      onPress={handleOnItemPressed}
      disabled={isDisabled}
      activeOpacity={0.65}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: moderateScale(14),
        opacity: isDisabled ? 0.5 : 1
      }}
    >
      {icon}
      <Text
        style={{
          color: ColorList.white,
          textAlign: 'center',
          fontWeight: 'semibold',
          fontSize: moderateScale(16),
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default React.memo(SongOptionsView);
