/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ColorList } from '../constants/colors';
import { StatusBar } from 'react-native';

const LayoutScreen = ({ children }: { children: React.ReactNode }) => {
  return (
    <SafeAreaView
      edges={['top', 'left', 'right']}
      style={{
        flex: 1,
        backgroundColor: ColorList.black,
      }}
    >
      <StatusBar animated barStyle="light-content" />
      {children}
    </SafeAreaView>
  );
};

export default LayoutScreen;
