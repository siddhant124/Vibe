import React, { memo, useCallback } from 'react';
import { Pressable, Text, View } from 'react-native';
import type { PressableStateCallbackType } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import { moderateScale } from 'react-native-size-matters';
import { LanguagesData } from '../../../constants/constantValues';
import { styles } from '../../../styles/SearchSongsScreeen.styles';

type Language = (typeof LanguagesData)[number];

type LanguageCardProps = {
  item: Language;
  width: number;
  onPress: (item: Language) => void;
};

const LanguageCard = ({ item, onPress }: LanguageCardProps) => {
  const handlePress = useCallback(() => onPress(item), [item, onPress]);
  const getCardStyle = useCallback(
    ({ pressed }: PressableStateCallbackType) => [
      styles.languageCard,
      {width: '48%',  transform: [{ scale: pressed ? 0.97 : 1 }] },
    ],
    [],
  );

  return (
    <Pressable
      style={getCardStyle}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${item.name} songs`}
      onPress={handlePress}
    >
      <LinearGradient
        colors={[item.color, item.darkColor]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.languageCardContent}>
          <View style={styles.languageGlyph}>
            <Text style={styles.languageChar}>{item.char}</Text>
          </View>
          <View style={styles.languageCardInfo}>
            <Text style={styles.languageName} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.languageCaption}>Top hits</Text>
          </View>
          <View style={styles.languageArrow}>
            <ChevronRightIcon size={moderateScale(16)} color="#FFFFFF" />
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
};

export default memo(LanguageCard);
