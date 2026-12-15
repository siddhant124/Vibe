import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import React from 'react';
import FastImage from '@d11/react-native-fast-image';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { moderateScale } from 'react-native-size-matters';
import {
  decodeHtmlEntities,
  getArtistsName,
  getSongArtworkUrl,
} from '../utils/Utility';

const styles = StyleSheet.create({
  section: {
    gap: moderateScale(12),
  },
  sectionHeader: {
    paddingHorizontal: moderateScale(16),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(19),
    fontWeight: '800',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(2),
    paddingVertical: moderateScale(6),
    paddingLeft: moderateScale(8),
  },
  seeAllText: {
    color: ColorList.accent,
    fontSize: moderateScale(12),
    fontWeight: '700',
  },
  list: {
    paddingHorizontal: moderateScale(16),
    gap: moderateScale(12),
  },
  songCard: {
    width: moderateScale(124),
    gap: moderateScale(7),
  },
  albumArt: {
    width: moderateScale(124),
    height: moderateScale(124),
    borderRadius: moderateScale(16),
    borderWidth: 1,
    borderColor: ColorList.borderSubtle,
    backgroundColor: ColorList.surface,
  },
  songName: {
    color: ColorList.textPrimary,
    fontSize: moderateScale(12.5),
    fontWeight: '600',
  },
  songArtist: {
    color: ColorList.textSecondary,
    fontSize: moderateScale(10.5),
  },
  loading: {
    height: moderateScale(168),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const DefaultSongsList = ({
  title,
  bollywoodHits = [],
  query,
  isLoading,
  showSeeAll,
  containerStyle,
  onSeeAllPress,
  onSongPress,
  onSongLongPress,
}: {
  title: string;
  bollywoodHits?: SongResponseType[];
  query: string;
  isLoading: boolean;
  showSeeAll: boolean;
  containerStyle?: any;
  onSeeAllPress?: (title: string, query: string) => void;
  onSongPress: (item: SongResponseType) => void;
  onSongLongPress?: (item: SongResponseType) => void;
}) => {
  return (
    <View style={[styles.section, containerStyle]}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {showSeeAll && onSeeAllPress && (
          <Pressable
            onPress={() => onSeeAllPress(title, query)}
            accessibilityRole="button"
            accessibilityLabel={`See all ${title}`}
            style={({ pressed }) => [
              styles.seeAll,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={styles.seeAllText}>See all</Text>
            <ChevronRightIcon color={ColorList.accent} size={moderateScale(15)} />
          </Pressable>
        )}
      </View>

      {isLoading ? (
        <View style={styles.loading}>
          <ActivityIndicator color={ColorList.accent} size="small" />
        </View>
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={bollywoodHits}
          keyExtractor={item => item.id}
          initialNumToRender={4}
          maxToRenderPerBatch={4}
          windowSize={3}
          removeClippedSubviews
          renderItem={({ item }) => (
            <Pressable
              onPress={() => onSongPress(item)}
              onLongPress={() => onSongLongPress?.(item)}
              style={({ pressed }) => [
                styles.songCard,
                { transform: [{ scale: pressed ? 0.96 : 1 }] },
              ]}
            >
              <FastImage
                source={{ uri: getSongArtworkUrl(item.image) }}
                style={styles.albumArt}
              />
              <View style={{ gap: moderateScale(2) }}>
                <Text style={styles.songName} numberOfLines={1}>
                  {decodeHtmlEntities(item.name)}
                </Text>
                <Text style={styles.songArtist} numberOfLines={1}>
                  {getArtistsName(item.artists)}
                </Text>
              </View>
            </Pressable>
          )}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

export default React.memo(DefaultSongsList);
