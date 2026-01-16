/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ColorList } from '../constants/colors';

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
      {children}
    </SafeAreaView>
  );
};

export default LayoutScreen;
