import Svg, { Path } from 'react-native-svg';
import React from 'react';

const SkipNextTrack = ({ opacity }: { opacity: number }) => {
  return (
    <Svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      opacity={opacity ?? 1}
    >
      <Path
        d="M3 4.66667C3 3.97996 3.78397 3.58798 4.33333 4L14.1111 11.3333C14.5556 11.6667 14.5556 12.3333 14.1111 12.6667L4.33333 20C3.78397 20.412 3 20.02 3 19.3333V4.66667Z"
        fill="white"
      />
      <Path
        d="M18 4.5V19.5"
        stroke="white"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default SkipNextTrack;
