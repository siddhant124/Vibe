/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Pressable,
  Animated,
  Dimensions,
  StyleSheet,
  BackHandler,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePlayerStore } from '../../zustand/playerStore';
import { ColorList } from '../../constants/colors';

const { height } = Dimensions.get('window');

export const ExpandedMusicPlayer = () => {
  const collapse = usePlayerStore(s => s.collapse);
  const translateY = useRef(new Animated.Value(height)).current;

  const insets = useSafeAreaInsets(); // 👈 MANUAL CONTROL

  useEffect(() => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleCollapse = () => {
    Animated.timing(translateY, {
      toValue: height,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      collapse();
    });
  };

  const backAction = () => {
    handleCollapse();
    return true;
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove(); // Cleanup the listener
  }, []);

  return (
    <View pointerEvents="box-none" style={StyleSheet.absoluteFill}>
      <Animated.View
        style={[styles.container, { transform: [{ translateY }] }]}
      >
        {/* MANUAL SAFE AREA */}
        <View style={{ paddingTop: insets.top }}>
          <Pressable onPress={handleCollapse} style={styles.close}>
            <Text style={styles.closeText}>↓</Text>
          </Pressable>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Full Player</Text>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0, // 👈 true fullscreen
    backgroundColor: ColorList.black,
  },
  close: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  closeText: {
    color: ColorList.white,
    fontSize: 22,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: ColorList.white,
    fontSize: 18,
  },
});
