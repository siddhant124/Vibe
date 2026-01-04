import { Pressable, Text, StyleSheet } from 'react-native';
import { usePlayerStore } from '../../zustand/playerStore';

export const CollapsedMusicPlayer = () => {
  const expand = usePlayerStore(s => s.expand);

  return (
    <Pressable onPress={expand} style={styles.container}>
      <Text style={styles.text}>Now Playing</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 70,
    backgroundColor: '#111',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  text: {
    color: '#fff',
  },
});
