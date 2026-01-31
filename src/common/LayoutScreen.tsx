/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ColorList } from '../constants/colors';
import { StatusBar } from 'react-native';

const LayoutScreen = ({ children }: { children: React.ReactNode }) => {
  return (
    <SafeAreaView
      edges={['top']}
      style={{
        flex: 1,
        backgroundColor: ColorList.black,
        marginTop: 16,
      }}
    >
      <StatusBar backgroundColor={ColorList.black} />

      {children}
    </SafeAreaView>
  );
};

export default LayoutScreen;
