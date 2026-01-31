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
          d="M14 20V18H16.6L13.425 14.825L14.85 13.4L18 16.55V14H20V20H14ZM5.4 20L4 18.6L16.6 6H14V4H20V10H18V7.4L5.4 20ZM9.175 10.575L4 5.4L5.4 4L10.575 9.175L9.175 10.575Z"
          fill="white"
          fillOpacity={opacity ?? 1}
        />
      </G>
    </Svg>
  );
};

export default ShuffleIcon;
