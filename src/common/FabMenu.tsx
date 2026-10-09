import { moderateScale } from "react-native-size-matters";
import React, { useRef, useState } from 'react';
import { View, Animated, StyleSheet, Pressable } from 'react-native';
import {
  PlusIcon,
} from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';

const SPACING = 15;

export type FabItemsType = {
  icon: React.JSX.Element;
  onPress: () => void;
};

export default function FabMenu({
  fabBtnBgColor,
  items = [],
}: {
  fabBtnBgColor: string;
  items: FabItemsType[];
}) {
  const [open, setOpen] = useState(false);

  const animation = useRef(new Animated.Value(0)).current;

  const getItemStyle = (index: number) => ({
    transform: [
      {
        translateY: animation.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -SPACING],
        }),
      },
    ],
    opacity: animation,
  });

  const toggleMenu = () => {
    Animated.timing(animation, {
      toValue: open ? 0 : 1,
      duration: 250,
      useNativeDriver: true,
    }).start();

    setOpen(!open);
  };

  // Rotation interpolation
  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '45deg'], // + becomes ×
  });

  return (
    <View style={styles.container}>
      {/* Items */}
      {items.map((item, index) => (
        <Pressable
          key={index}
          onPress={() => {
            item.onPress()
            toggleMenu()
          }}
          style={({ pressed }) => [
            {paddingVertical: moderateScale(8), transform: [{ scale: pressed ? 0.95 : 1 }] },
          ]}
        >
          <Animated.View style={[styles.item, getItemStyle(index)]}>
            {item.icon}
          </Animated.View>
        </Pressable>
      ))}

      <Pressable
        onPress={toggleMenu}
        style={({ pressed }) => [
          { transform: [{ scale: pressed ? 0.95 : 1 }] },
        ]}
      >
        <Animated.View
          style={[
            styles.fab,
            { backgroundColor: fabBtnBgColor, transform: [{ rotate }] },
          ]}
        >
          <PlusIcon size={moderateScale(30)} color={ColorList.black} strokeWidth={2} />
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: moderateScale(90),
    right: moderateScale(16),
    alignItems: 'center',
  },
  fab: {
    width: moderateScale(42),
    height: moderateScale(42),
    borderRadius: moderateScale(15),
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  item: {
    backgroundColor: '#2E2E2E',
    width: moderateScale(35),
    height: moderateScale(35),
    borderRadius: moderateScale(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
