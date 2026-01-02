/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ColorList } from '../constants/colors';

const LayoutScreen = ({ children }: { children: React.ReactNode }) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: ColorList.black,
        }}
      >
        {children}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default LayoutScreen;
