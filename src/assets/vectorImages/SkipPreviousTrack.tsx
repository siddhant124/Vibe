import Svg, { Path } from 'react-native-svg';
import React from 'react';

const SkipPreviousTrack = ({ opacity }: { opacity: number }) => {
  return (
    <Svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      opacity={opacity ?? 1}
    >
      <Path
        d="M21 19.3333C21 20.02 20.216 20.412 19.6667 20L9.88889 12.6667C9.44444 12.3333 9.44444 11.6667 9.88889 11.3333L19.6667 4C20.216 3.58798 21 3.97996 21 4.66667L21 19.3333Z"
        fill="white"
      />
      <Path
        d="M6 19.5L6 4.5"
        stroke="white"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export default SkipPreviousTrack;
