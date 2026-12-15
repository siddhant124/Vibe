import { useProgress } from 'react-native-track-player';

const useTrackProgress = () => {
  const { position: currentDuration, duration: maxDuration } = useProgress(1000);
  return { currentDuration, maxDuration };
};

export default useTrackProgress;
