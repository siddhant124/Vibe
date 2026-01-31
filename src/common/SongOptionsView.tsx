/* eslint-disable react-native/no-inline-styles */
import { Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { ColorList } from '../constants/colors';

const SongOptionsView = ({
  icon,
  title,
  handleOnItemPressed,
}: {
  icon: React.JSX.Element;
  title: string;
  handleOnItemPressed: () => void;
}) => {
  return (
    <TouchableOpacity
      onPress={handleOnItemPressed}
      activeOpacity={0.65}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
      }}
    >
      {icon}
      <Text
        style={{
          color: ColorList.white,
          textAlign: 'center',
          fontWeight: 'semibold',
          fontSize: 16,
        }}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default SongOptionsView;
