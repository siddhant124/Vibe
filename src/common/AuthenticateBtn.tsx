import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import React from 'react';
import { ColorList } from '../constants/colors';
import { LoadingDataFor } from '../type/authentication/authTypes';
import { moderateScale } from 'react-native-size-matters';

export const AuthenticateBtn = ({
  Icon,
  label,
  onPress,
  disabled = false,
  showLoaderFor,
}: {
  Icon: React.ComponentType<{ size: number; color: string }>;
  label: string;
  onPress: () => void;
  disabled?: boolean;
  showLoaderFor: LoadingDataFor;
}) => {
  const shouldShowLoader =
    disabled &&
    ((label === 'Google' && showLoaderFor === LoadingDataFor.GOOGLE) ||
      (label === 'Phone' && showLoaderFor === LoadingDataFor.PHONE));

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.pressableBtnStyle,
        {
          backgroundColor: disabled
            ? ColorList.disabledGrayBtn
            : ColorList.white,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
      ]}
    >
      <Icon size={moderateScale(20)} color={ColorList.black} />
      <View style={styles.container}>
        {shouldShowLoader ? (
          <ActivityIndicator size="small" color={ColorList.black} />
        ) : (
          <Text style={styles.text}>{`Continue with ${label}`}</Text>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressableBtnStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
    borderRadius: moderateScale(10),
    width: '100%',
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(20),
  },
  container: {
    flex: 1,
    marginRight: moderateScale(30),
  },
  text: {
    fontSize: moderateScale(12),
    flex: 1,
    color: ColorList.black,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default AuthenticateBtn;
