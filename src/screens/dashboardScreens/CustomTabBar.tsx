import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import { useEffect, useRef } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { usePlayerStore } from '../../zustand/playerStore';
import { CollapsedMusicPlayer } from './CollapsedMusicPlayer';
import { useQueueStore } from '../../zustand/queueStore';
import { ColorList } from '../../constants/colors';
import { useTabBarStore } from '../../zustand/tabBarStore';

export const CustomTabBar = (props: any) => {
  const { isExpanded, activeTrack } = usePlayerStore();
  const { songsQueue } = useQueueStore();
  const isHidden = useTabBarStore(state => state.isHidden);
  const setHidden = useTabBarStore(state => state.setHidden);
  const { state, descriptors, navigation } = props;
  const [homeRoute, libraryRoute, searchRoute] = state.routes;
  const activeTabAnimation = useRef(new Animated.Value(1)).current;
  const visibilityAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    activeTabAnimation.setValue(0.92);
    Animated.spring(activeTabAnimation, {
      toValue: 1,
      damping: 16,
      stiffness: 180,
      mass: 0.7,
      useNativeDriver: true,
    }).start();
  }, [activeTabAnimation, state.index]);

  useEffect(() => {
    setHidden(false);
  }, [setHidden, state.index]);

  useEffect(() => {
    Animated.timing(visibilityAnimation, {
      toValue: isHidden || isExpanded ? 1 : 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [isExpanded, isHidden, visibilityAnimation]);

  const renderTab = (
    route: any,
    showBubble = true,
    showLabelInsideBubble = false,
  ) => {
    const options = descriptors[route.key].options;
    const focused = state.index === state.routes.indexOf(route);
    const color = focused
      ? options.tabBarActiveTintColor || ColorList.white
      : options.tabBarInactiveTintColor || ColorList.gray5;
    const label =
      typeof options.tabBarLabel === 'string'
        ? options.tabBarLabel
        : options.title || route.name;

    return (
      <Pressable
        key={route.key}
        accessibilityRole="tab"
        accessibilityState={focused ? { selected: true } : {}}
        onPress={() => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        }}
        style={({ pressed }) => ({
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          gap: moderateScale(3),
          backgroundColor: ColorList.black3,
          opacity: pressed ? 0.7 : 1,
          borderRadius: showLabelInsideBubble ? 29 : 22,
        })}
      >
        {showBubble ? (
          <Animated.View
            style={{
              alignSelf: 'stretch',
              height: showLabelInsideBubble ? 58 : 44,
              borderRadius: showLabelInsideBubble ? 29 : 22,
              alignItems: 'center',
              justifyContent: 'center',
              gap: showLabelInsideBubble ? 1 : 0,
              backgroundColor: focused
                ? ColorList.surfaceGlass
                : ColorList.black3,
              borderWidth: 0.5,
              borderColor: focused ? ColorList.gray3 : ColorList.borderSubtle,
              transform: focused ? [{ scale: activeTabAnimation }] : [],
            }}
          >
            {options.tabBarIcon?.({ focused, color, size: 22 })}
            {showLabelInsideBubble && (
              <Text style={{ color, fontSize: moderateScale(8) }}>{label}</Text>
            )}
          </Animated.View>
        ) : (
          <Animated.View
            style={{
              flex: 1,
              alignSelf: 'stretch',
              alignItems: 'center',
              justifyContent: 'center',
              gap: moderateScale(2),
              borderRadius: moderateScale(26),
              backgroundColor: focused ? ColorList.surfaceGlass : 'transparent',
              borderWidth: focused ? 0.5 : 0,
              borderColor: ColorList.gray3,
              transform: focused ? [{ scale: activeTabAnimation }] : [],
            }}
          >
            {options.tabBarIcon?.({ focused, color, size: 22 })}
            <Text style={{ color, fontSize: moderateScale(9) }}>{label}</Text>
          </Animated.View>
        )}
      </Pressable>
    );
  };

  return (
    <Animated.View
      pointerEvents={isExpanded || isHidden ? 'none' : 'auto'}
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: moderateScale(12),
        backgroundColor: 'transparent',
        opacity: visibilityAnimation.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 0],
        }),
        transform: [
          {
            translateY: visibilityAnimation.interpolate({
              inputRange: [0, 1],
              outputRange: [0, moderateScale(90)],
            }),
          },
        ],
      }}
    >
      <View
        style={{
          height: moderateScale(58),
          flexDirection: 'row',
          alignItems: 'center',
          gap: moderateScale(4),
          paddingHorizontal: moderateScale(8),
        }}
      >
        {renderTab(homeRoute, true, true)}
        {songsQueue.length > 0 && activeTrack && !isExpanded && (
          <View style={{ flex: 2, height: moderateScale(58), marginEnd: moderateScale(4) }}>
            <CollapsedMusicPlayer />
          </View>
        )}
        <View
          style={{
            flex: 2,
            height: moderateScale(58),
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: ColorList.surface,
            borderWidth: 0.6,
            borderColor: ColorList.borderSubtle,
            borderRadius: moderateScale(29),
            overflow: 'hidden',
          }}
        >
          {renderTab(libraryRoute, false)}
          {renderTab(searchRoute, false)}
        </View>
      </View>
    </Animated.View>
  );
};
