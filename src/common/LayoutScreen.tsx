/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { ColorList } from '../constants/colors';
import { StatusBar } from 'react-native';

const LayoutScreen = ({
  children,
  edges = ['top', 'left', 'right'],
}: {
  children: React.ReactNode;
  edges?: Edge[];
}) => {
  return (
    <SafeAreaView
      edges={edges}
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
