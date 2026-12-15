import { useCallback, useRef } from 'react';
import { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { useTabBarStore } from '../zustand/tabBarStore';

const SCROLL_DIRECTION_THRESHOLD = 8;

export const useTabBarScroll = () => {
  const lastOffset = useRef(0);
  const accumulatedDelta = useRef(0);
  const previousDirection = useRef(0);
  const setHidden = useTabBarStore(state => state.setHidden);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset, contentSize, layoutMeasurement } = event.nativeEvent;
      const maxScrollable = Math.max(
        0,
        (contentSize?.height ?? 0) - (layoutMeasurement?.height ?? 0),
      );

      if (maxScrollable <= 16) {
        setHidden(false);
        accumulatedDelta.current = 0;
        previousDirection.current = 0;
        lastOffset.current = 0;
        return;
      }

      const offset = Math.max(0, contentOffset.y);
      const delta = offset - lastOffset.current;

      if (offset <= 0) {
        setHidden(false);
        accumulatedDelta.current = 0;
        previousDirection.current = 0;
      } else if (delta !== 0) {
        const direction = Math.sign(delta);
        if (direction !== previousDirection.current) {
          accumulatedDelta.current = delta;
          previousDirection.current = direction;
        } else {
          accumulatedDelta.current += delta;
        }

        if (accumulatedDelta.current >= SCROLL_DIRECTION_THRESHOLD) {
          setHidden(true);
          accumulatedDelta.current = 0;
        } else if (accumulatedDelta.current <= -SCROLL_DIRECTION_THRESHOLD) {
          setHidden(false);
          accumulatedDelta.current = 0;
        }
      }

      lastOffset.current = offset;
    },
    [setHidden],
  );

  return onScroll;
};
