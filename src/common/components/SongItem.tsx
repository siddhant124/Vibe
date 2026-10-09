import { moderateScale } from "react-native-size-matters";
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import FastImage from '@d11/react-native-fast-image';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { styles as songStyles } from '../../styles/ArtistLangBS.styles';
import { SongResponseType } from '../../type/SearchSongByQueryType';
import { decodeHtmlEntities } from '../../utils/Utility';

const SongItem = ({
  item,
  onPress,
  showCheckBox,
  isChecked,
  deleteIndexList,
  setDeleteIndexList,
  handleLongPress,
}: {
  item: SongResponseType;
  onPress: (item: SongResponseType) => void;
  showCheckBox: boolean;
  isChecked: boolean;
  deleteIndexList: string[];
  setDeleteIndexList: (v: string[]) => void;
  handleLongPress: () => void;
}) => {
  const imageUri = item.image?.[2]?.url ?? item.image?.[0]?.url;
  const songName = item?.name?.replaceAll?.('&quot;', '"') || 'Unknown Song';

  const handleCheckPress = () => {
    if (deleteIndexList.some(i => i === item.id)) {
      setDeleteIndexList(deleteIndexList.filter(i => i !== item.id));
    } else {
      setDeleteIndexList([...deleteIndexList, item.id]);
    }
  };

  return (
    <Pressable
      onPress={() => (showCheckBox ? handleCheckPress() : onPress(item))}
      style={({ pressed }) => [
        songStyles.songItemContainer,
        { transform: [{ scale: pressed ? 0.97 : 1 }] },
      ]}
      onLongPress={handleLongPress}
    >
      {showCheckBox && (
        <View
          style={{ width: moderateScale(36), justifyContent: 'center', alignItems: 'center' }}
        >
          <BouncyCheckbox
            isChecked={isChecked}
            iconImageStyle={{ tintColor: 'black' }}
            size={moderateScale(20)}
            fillColor="#ffffffc4"
            unFillColor="#000"
            iconStyle={{ borderColor: 'red' }}
            innerIconStyle={{ borderWidth: 2 }}
            onPress={handleCheckPress}
          />
        </View>
      )}

      <FastImage source={{ uri: imageUri }} style={songStyles.songImage} />

      <View style={songStyles.songTextContainer}>
        <Text numberOfLines={1} style={songStyles.songName}>
          {decodeHtmlEntities(songName)}
        </Text>
        <Text numberOfLines={1} style={songStyles.songArtist}>
          {item.artists.primary.map(a => a.name).join(', ')}
        </Text>
      </View>
    </Pressable>
  );
};

export default React.memo(SongItem);
