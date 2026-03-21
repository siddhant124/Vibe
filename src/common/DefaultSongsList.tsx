/* eslint-disable react-native/no-inline-styles */
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import React, { useState } from 'react';
import FastImage from '@d11/react-native-fast-image';
import { SongResponseType } from '../type/SearchSongByQueryType';
import { ChevronRightIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { RBSheetRef } from '../type/commonType';
import ArtistLanguageBS from './ArtistLanguageBS';

const MoreSongsCard = ({ onMorePressed }: { onMorePressed: () => void }) => {
  return (
    <View
      style={{
        justifyContent: 'center',
        height: 110,
        gap: 5,
        alignItems: 'center',
      }}
    >
      <Pressable
        onPress={() => {
          onMorePressed();
        }}
        style={({ pressed }) => ({
          borderRadius: 12,
          borderColor: ColorList.disabledGrayBtn,
          borderWidth: 1,
          padding: 5,
          elevation: 5,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        })}
      >
        <ChevronRightIcon color={ColorList.disabledGrayBtn} />
      </Pressable>
      <Text
        style={{
          color: ColorList.white,
          fontSize: 10,
          fontWeight: 'bold',
        }}
      >
        More
      </Text>
    </View>
  );
};

const DefaultSongsList = ({
  title,
  bollywoodHits,
  query,
  isLoading,
  containerStyle,
  refTrendingSongsBSheet,
  onSongPress,
}: {
  title: string;
  bollywoodHits: SongResponseType[];
  query: string;
  isLoading: boolean;
  containerStyle?: any;
  refTrendingSongsBSheet: React.RefObject<RBSheetRef | null>;
  onSongPress: (item: SongResponseType) => void;
}) => {
  const [moreBtnClicked, setMoreBtnClicked] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchQueryTitle, setSearchQueryTitle] = useState('');

  return (
    <View style={[{ gap: 12 }, containerStyle]}>
      {/* Section Title */}
      <Text
        style={{
          color: ColorList.white,
          fontSize: 18,
          fontWeight: '600',
          paddingHorizontal: 16,
        }}
      >
        {title}
      </Text>

      {/* Loader */}
      {isLoading ? (
        <View
          style={{
            alignItems: 'center',
            height: 100,
            justifyContent: 'center',
          }}
        >
          <ActivityIndicator color={ColorList.white} size="small" />
        </View>
      ) : (
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={bollywoodHits}
          keyExtractor={item => item.id}
          ListFooterComponent={
            <MoreSongsCard
              onMorePressed={() => {
                console.log('first', title, ' and ', query);
                setSearchQueryTitle(title);
                setSearchQuery(query);
                setMoreBtnClicked(true);
                setTimeout(() => {
                  refTrendingSongsBSheet.current?.open();
                }, 0);
              }}
            />
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => {
                console.log('song pressed', item.name);
                onSongPress(item);
              }}
              style={({ pressed }) => [
                {
                  width: 110,
                  gap: 6,
                },
                pressed && { transform: [{ scale: 0.97 }] },
              ]}
            >
              {/* Album Art */}
              <FastImage
                source={{
                  uri: item.image[2]?.url ?? item.image[0]?.url,
                }}
                style={{
                  width: 110,
                  height: 110,
                  borderRadius: 12,
                  borderColor: ColorList.gray4,
                  borderWidth: 1,
                }}
              />

              {/* Title */}
              <Text
                style={{
                  color: ColorList.white,
                  fontSize: 13,
                  fontWeight: '500',
                }}
                numberOfLines={1}
              >
                {item.name.replaceAll('&quot;', '"')}
              </Text>

              {/* Artist */}
              <Text
                style={{
                  color: ColorList.gray8,
                  fontSize: 11,
                }}
                numberOfLines={1}
              >
                {item.artists?.primary?.map(a => a.name).join(', ') ??
                  'Unknown'}
              </Text>
            </Pressable>
          )}
          contentContainerStyle={{
            paddingHorizontal: 16,
            gap: 14,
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
