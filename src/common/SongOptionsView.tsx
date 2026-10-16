import { Pressable, Text, View } from 'react-native';
import React from 'react';
import { styles } from '../styles/SongOptionsBottomSheet.styles';

const SongOptionsView = ({
  icon,
  title,
  handleOnItemPressed,
  isDisabled = false,
}: {
  icon: React.ReactNode;
  title: string;
  handleOnItemPressed: () => void;
  isDisabled?: boolean;
}) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      onPress={handleOnItemPressed}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.optionTile,
        (pressed || isDisabled) && styles.optionTilePressed,
      ]}
    >
      <View style={styles.optionIcon}>
        {icon}
      </View>
      <Text
        numberOfLines={2}
        style={styles.optionTitle}
      >
        {title}
      </Text>
    </Pressable>
  );
};

export default React.memo(SongOptionsView);
