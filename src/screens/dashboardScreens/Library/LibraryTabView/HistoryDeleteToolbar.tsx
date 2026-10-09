import { moderateScale } from "react-native-size-matters";
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { ChevronLeftIcon, TrashIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../../../../constants/colors';
import { styles } from './HistoryPage.styles';

interface HistoryDeleteToolbarProps {
  selectedCount: number;
  totalCount: number;
  onCancel: () => void;
  onToggleSelectAll: () => void;
  onDeleteSelected: () => void;
}

const HistoryDeleteToolbar = ({
  selectedCount,
  totalCount,
  onCancel,
  onToggleSelectAll,
  onDeleteSelected,
}: HistoryDeleteToolbarProps) => {
  return (
    <View style={styles.deleteToolbar}>
      <View style={styles.deleteToolbarLeft}>
        <ChevronLeftIcon color={ColorList.white} onPress={onCancel} />

        <BouncyCheckbox
          isChecked={selectedCount === totalCount}
          iconImageStyle={styles.checkboxImage}
          size={moderateScale(20)}
          fillColor="#ffffffc4"
          unFillColor="#000"
          iconStyle={styles.checkboxIcon}
          innerIconStyle={styles.checkboxInnerIcon}
          onPress={onToggleSelectAll}
        />

        <Text style={styles.deleteCountText}>Select ({selectedCount})</Text>
      </View>

      {selectedCount > 0 && (
        <Pressable onPress={onDeleteSelected} style={styles.pressableIcon}>
          <TrashIcon color="#EF4444" size={moderateScale(20)} />
        </Pressable>
      )}
    </View>
  );
};

export default HistoryDeleteToolbar;
