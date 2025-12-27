/* eslint-disable react-native/no-inline-styles */
import { View, Text } from 'react-native';
import React, { useEffect } from 'react';
import Config from 'react-native-config';
import SplashScreen from 'react-native-splash-screen';

const App = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      SplashScreen.hide();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
      }}
    >
      <Text>ENV file: {Config.FIREBASEKEY}</Text>
      <Text>ENV file: {JSON.stringify(Config)}</Text>
    </View>
  );
};

export default App;
