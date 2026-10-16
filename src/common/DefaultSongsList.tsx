import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import React, { useState } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { RBSheetRef } from '../type/commonType';
import ArtistLanguageBS from './ArtistLanguageBS';
import { moderateScale } from 'react-native-size-matters';

const styles = StyleSheet.create({
  section: {
    gap: moderateScale(13),
  },
  sectionHeader: {
    paddingHorizontal: moderateScale(18),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionEyebrow: {
    color: '#8F8986',
    fontSize: moderateScale(10),
    fontWeight: '700',
    letterSpacing: moderateScale(1.2),
    marginBottom: moderateScale(3),
  },
  sectionTitle: {
    color: ColorList.white,
    fontSize: moderateScale(21),
    fontWeight: '700',
  },
  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(2),
    paddingVertical: moderateScale(8),
    paddingLeft: moderateScale(8),
  },
  list: {
    paddingHorizontal: moderateScale(18),
    gap: moderateScale(14),
  },
  songCard: {
    width: moderateScale(120),
    gap: moderateScale(7),
  },
  albumArt: {
    width: moderateScale(120),
    height: moderateScale(120),
    borderRadius: moderateScale(18),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: '#1A1718',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: moderateScale(7) },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  songName: {
    color: '#F7F2EF',
    fontSize: moderateScale(13),
    fontWeight: '600',
  },
  songArtist: {
    color: '#958983',
    fontSize: moderateScale(11),
  },
  loading: {
    height: moderateScale(180),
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
  refTrendingSongsBSheet,
  onSongPress,
}: {
  title: string;
  bollywoodHits?: SongResponseType[];
  query: string;
  isLoading: boolean;
  showSeeAll: boolean;
  containerStyle?: any;
  refTrendingSongsBSheet: React.RefObject<RBSheetRef | null>;
  onSongPress: (item: SongResponseType) => void;
}) => {
  const [moreBtnClicked, setMoreBtnClicked] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchQueryTitle, setSearchQueryTitle] = useState('');

  const handleMorePressed = () => {
    setSearchQueryTitle(title);
    setSearchQuery(query);
    setMoreBtnClicked(true);
    setTimeout(() => {
      refTrendingSongsBSheet.current?.open();
    }, 0);
  };

  return (
    <View style={[styles.section, containerStyle]}>
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionEyebrow}>EXPLORE</Text>
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>
        {showSeeAll && (
          <Pressable
            onPress={handleMorePressed}
            accessibilityRole="button"
            accessibilityLabel={`See all ${title}`}
            style={({ pressed }) => [
              styles.seeAll,
              { opacity: pressed ? 0.6 : 1 },
            ]}
          >
            <Text style={styles.sectionEyebrow}>SEE ALL</Text>
            <ChevronRightIcon color="#8F8986" size={moderateScale(17)} />
          </Pressable>
        )}
      </View>

      {/* Loader */}
      {isLoading ? (
        <View style={styles.loading}>
          <ActivityIndicator color={ColorList.white} size="small" />
        </View>
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={bollywoodHits}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => onSongPress(item)}
              style={({ pressed }) => [
                styles.songCard,
                { transform: [{ scale: pressed ? 0.96 : 1 }] },
              ]}
            >
              <FastImage
                source={{ uri: item.image?.[2]?.url ?? item.image?.[0]?.url }}
                style={styles.albumArt}
              />
              <View style={{
                gap: moderateScale(3),
                marginStart: moderateScale(4)
              }}>
              <Text style={styles.songName} numberOfLines={1}>
                {item.name.replaceAll('&quot;', '"')}
              </Text>
              <Text style={styles.songArtist} numberOfLines={1}>
                {item.artists?.primary?.map(a => a.name).join(', ') ??
                  'Unknown'}
              </Text>
              </View>
            </Pressable>
          )}
          contentContainerStyle={{
            ...styles.list,
          }}
        />
      )}
      <ArtistLanguageBS
        bsref={refTrendingSongsBSheet}
        searchFor={searchQuery}
        bottomSheettitle={searchQueryTitle}
        startPage={2}
        callAPI={moreBtnClicked}
        setMoreBtnClickedFromHome={setMoreBtnClicked}
      />
    </View>
  );
};

export default DefaultSongsList;
