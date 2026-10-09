import { moderateScale } from "react-native-size-matters";
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { ChevronLeftIcon, TrashIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../../constants/colors';

const DeleteToolbar = ({
  count,
  onCancel,
  onDelete,
}: {
  count: number;
  onCancel: () => void;
  onDelete: () => void;
}) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', margin: moderateScale(14) }}>
    <View style={{ flexDirection: 'row', gap: moderateScale(8) }}>
      <ChevronLeftIcon color={ColorList.white} onPress={onCancel} />

      <Text style={{ color: ColorList.white, fontSize: moderateScale(18), fontWeight: '700' }}>{`(${count})`}</Text>
    </View>

    {count > 0 && (
      <Pressable onPress={onDelete} style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
        <TrashIcon color="#FFF" />
      </Pressable>
    )}
  </View>
);

export default DeleteToolbar;
