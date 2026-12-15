import { moderateScale } from 'react-native-size-matters';
/* eslint-disable react-native/no-inline-styles */
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePlayerStore } from '../../zustand/playerStore';
import { CollapsedMusicPlayer } from './CollapsedMusicPlayer';
import { useQueueStore } from '../../zustand/queueStore';
import { ColorList } from '../../constants/colors';
import { useTabBarStore } from '../../zustand/tabBarStore';

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: moderateScale(16),
    right: moderateScale(16),
    gap: moderateScale(8),
  },
  tabDock: {
    height: moderateScale(56),
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    borderRadius: moderateScale(22),
    paddingHorizontal: moderateScale(6),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: moderateScale(8) },
    shadowOpacity: 0.45,
    shadowRadius: 14,
    elevation: 12,
  },
  tabPressable: {
    flex: 1,
    height: moderateScale(44),
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabInner: {
    width: '100%',
    height: '100%',
    borderRadius: moderateScale(16),
    alignItems: 'center',
    justifyContent: 'center',
    gap: moderateScale(2),
  },
  tabInnerActive: {
    backgroundColor: ColorList.accentSoft,
  },
  tabLabel: {
    fontSize: moderateScale(10),
    fontWeight: '600',
  },
  tabLabelActive: {
    fontWeight: '700',
  },
});

export const CustomTabBar = (props: any) => {
  const insets = useSafeAreaInsets();
  const activeTrack = usePlayerStore(s => s.activeTrack);
  const songsQueue = useQueueStore(s => s.songsQueue);
  const isHidden = useTabBarStore(state => state.isHidden);
  const setHidden = useTabBarStore(state => state.setHidden);
  const { state, descriptors, navigation } = props;

  const activeTabAnimation = useRef(new Animated.Value(1)).current;
  const visibilityAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    activeTabAnimation.setValue(0.94);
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
      toValue: isHidden ? 1 : 0,
      duration: 180,
      useNativeDriver: true,
    }).start();
  }, [isHidden, visibilityAnimation]);

  const showMiniPlayer = songsQueue.length > 0 && !!activeTrack;
  const tabDockShift = moderateScale(64);

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.wrapper,
        {
          bottom: Math.max(insets.bottom, moderateScale(10)),
        },
      ]}
    >
      {showMiniPlayer && (
        <Animated.View
          pointerEvents="auto"
          style={{
            transform: [
              {
                translateY: visibilityAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, tabDockShift],
                }),
              },
            ],
          }}
        >
          <CollapsedMusicPlayer />
        </Animated.View>
      )}

      <Animated.View
        pointerEvents={isHidden ? 'none' : 'auto'}
        style={[
          styles.tabDock,
          {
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
          },
        ]}
      >
        {state.routes.map((route: any, idx: number) => {
          const options = descriptors[route.key].options;
          const focused = state.index === idx;
          const color = focused ? ColorList.accent : ColorList.textMuted;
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
              style={({ pressed }) => [
                styles.tabPressable,
                { opacity: pressed ? 0.75 : 1 },
              ]}
            >
              <Animated.View
                style={[
                  styles.tabInner,
                  focused && styles.tabInnerActive,
                  focused ? { transform: [{ scale: activeTabAnimation }] } : undefined,
                ]}
              >
                {options.tabBarIcon?.({ focused, color, size: 20 })}
                <Text
                  style={[
                    styles.tabLabel,
                    { color },
                    focused && styles.tabLabelActive,
                  ]}
                >
                  {label}
                </Text>
              </Animated.View>
            </Pressable>
          );
        })}
      </Animated.View>
    </View>
  );
};
