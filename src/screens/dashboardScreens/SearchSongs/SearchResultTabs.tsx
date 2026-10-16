import React, { memo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { ChevronLeftIcon, ChevronRightIcon } from 'react-native-heroicons/outline';
import { moderateScale } from 'react-native-size-matters';
import { styles } from '../../../styles/SearchSongsScreeen.styles';

export const SEARCH_ROUTES: { key: string; title: string }[] = [
  { key: 'Songs', title: 'Songs' },
  { key: 'Albums', title: 'Albums' },
  { key: 'Artist', title: 'Artist' },
  { key: 'Playlist', title: 'Playlist' },
];

export type SearchRoute = (typeof SEARCH_ROUTES)[number];

type SearchResultTabsProps = {
  index: number;
  onSelect: (index: number) => void;
};

const SearchResultTabs = ({ index, onSelect }: SearchResultTabsProps) => {
  const isFirstRoute = index === 0;
  const isLastRoute = index === SEARCH_ROUTES.length - 1;

  return (
    <View style={styles.resultTabControls}>
      <Pressable
        onPress={() => onSelect(index - 1)}
        disabled={isFirstRoute}
        accessibilityRole="button"
        accessibilityLabel="Previous result type"
        accessibilityState={{ disabled: isFirstRoute }}
        hitSlop={8}
        style={styles.resultTabArrow}
      >
        <ChevronLeftIcon
          size={moderateScale(18)}
          color={isFirstRoute ? '#55555B' : '#F5C98B'}
        />
      </Pressable>
      <View style={[styles.tab, styles.activeTab, styles.resultTabCard]}>
        <Text
          numberOfLines={1}
          style={[styles.tabText, styles.activeTabText]}
        >
          {SEARCH_ROUTES[index].title.toUpperCase()}
        </Text>
      </View>
      <Pressable
        onPress={() => onSelect(index + 1)}
        disabled={isLastRoute}
        accessibilityRole="button"
        accessibilityLabel="Next result type"
        accessibilityState={{ disabled: isLastRoute }}
        hitSlop={8}
        style={styles.resultTabArrow}
      >
        <ChevronRightIcon
          size={moderateScale(18)}
          color={isLastRoute ? '#55555B' : '#F5C98B'}
        />
      </Pressable>
    </View>
  );
};

export default memo(SearchResultTabs);
