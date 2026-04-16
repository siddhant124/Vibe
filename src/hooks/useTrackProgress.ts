import { useProgress } from 'react-native-track-player';

const useTrackProgress = () => {
  const { position: currentDuration, duration: maxDuration } = useProgress();
  return { currentDuration, maxDuration };
};

export default useTrackProgress;