/* eslint-disable react-native/no-inline-styles */
import { View, Text } from 'react-native';
import React from 'react';
import { ColorList } from '../constants/colors';

const UserProfileInfo = ({
  label,
  value,
}: {
  label: string;
  value: string;
}) => {
  return (
    <View>
      <Text
        style={{
          opacity: 0.8,
          marginTop: 10,
          fontSize: 16,
          color: ColorList.white,
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          fontSize: 16,
          color: ColorList.white,
          fontWeight: 'bold',
        }}
      >
        {value}
      </Text>
    </View>
  );
};

export default UserProfileInfo;
