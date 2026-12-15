import React, { memo, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { PressableStateCallbackType } from 'react-native';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import { moderateScale } from 'react-native-size-matters';
import { LanguagesData } from '../../../constants/constantValues';
import { ColorList } from '../../../constants/colors';

type Language = (typeof LanguagesData)[number];

type LanguageCardProps = {
  item: Language;
  width: number;
  onPress: (item: Language) => void;
};

const cardStyles = StyleSheet.create({
  card: {
    width: '48.6%',
    borderRadius: moderateScale(16),
    backgroundColor: ColorList.surface,
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
  },
  glyphBox: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(11),
    backgroundColor: ColorList.accentSoft,
    borderWidth: 1,
    borderColor: ColorList.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyphText: {
    fontSize: moderateScale(17),
    fontWeight: '700',
    color: ColorList.accent,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: moderateScale(13.5),
    fontWeight: '700',
    color: ColorList.textPrimary,
  },
  sub: {
    fontSize: moderateScale(10),
    color: ColorList.textMuted,
    marginTop: moderateScale(2),
  },
});

const LanguageCard = ({ item, onPress }: LanguageCardProps) => {
  const handlePress = useCallback(() => onPress(item), [item, onPress]);
  const getCardStyle = useCallback(
    ({ pressed }: PressableStateCallbackType) => [
      cardStyles.card,
      { transform: [{ scale: pressed ? 0.97 : 1 }], opacity: pressed ? 0.85 : 1 },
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
      <View style={cardStyles.glyphBox}>
        <Text style={cardStyles.glyphText}>{item.char}</Text>
      </View>
      <View style={cardStyles.info}>
        <Text style={cardStyles.name} numberOfLines={1}>
          {item.name}
        </Text>
        <Text style={cardStyles.sub}>Top hits</Text>
      </View>
      <ChevronRightIcon size={moderateScale(15)} color={ColorList.textMuted} />
    </Pressable>
  );
};

export default memo(LanguageCard);
