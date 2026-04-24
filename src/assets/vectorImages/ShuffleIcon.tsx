import React from 'react';
import Svg, { G, Mask, Path, Rect } from 'react-native-svg';

const ShuffleIcon = ({
  size,
  color,
  opacity,
}: {
  size?: string;
  color?: string;
  opacity?: number;
}) => {
  return (
    <Svg
      width={size ?? '24'}
      height={size ?? '24'}
      viewBox="0 0 24 24"
      fill="none"
    >
      <Mask
        id="mask0_1_2761"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="24"
        height="24"
      >
        <Rect width="24" height="24" fill={color ?? '#D9D9D9'} />
      </Mask>
      <G mask="url(#mask0_1_2761)">
        <Path
          d="M4 7C8 7 10 9 12 12C14 15 16 17 20 17M20 17L17 14M20 17L17 20 M4 17C8 17 10 15 12 12C14 9 16 7 20 7M20 7L17 4M20 7L17 10"
          stroke={color ?? 'white'}
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity={opacity ?? 1}
        />
      </G>
    </Svg>
  );
};

export default ShuffleIcon;
