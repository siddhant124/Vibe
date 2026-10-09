import { moderateScale } from "react-native-size-matters";
import React, { useState } from 'react';
import {
  Animated,
  View,
  TouchableOpacity,
  Text,
  TextInput,
} from 'react-native';
import { ArrowLongLeftIcon } from 'react-native-heroicons/outline';
import { ColorList } from '../../constants/colors';
import { styles } from '../../styles/SongOptionsBottomSheet.styles';

interface CreatePlaylistScreenProps {
  playlistName: string;
  setPlaylistName: (value: string) => void;
  createSlideAnim: Animated.Value;
  onBack: () => void;
  onCreate: () => void;
  disabled: boolean;
}

const CreatePlaylistScreen = ({
  playlistName,
  setPlaylistName,
  createSlideAnim,
  onBack,
  onCreate,
  disabled,
}: CreatePlaylistScreenProps) => {
  const [error, setError] = useState('');
  const handlePlaylistNameChange = (text: string) => {
    if (text.length >= 30) {
      setError(`Maximum 30 characters allowed`);
    } else {
      setError('');
    }
    setPlaylistName(text);
  };

  return (
    <Animated.View
      style={[
        styles.createOverlay,
        { transform: [{ translateX: createSlideAnim }] },
      ]}
    >
      <View style={styles.createHeader}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onBack}
          style={styles.circleButton}
        >
          <ArrowLongLeftIcon size={moderateScale(24)} color={ColorList.white} />
        </TouchableOpacity>

        <Text style={styles.createTitle}>New Playlist</Text>

        <View style={styles.circleButtonPlaceholder} />
      </View>

      <TextInput
        placeholder="New playlist name"
        placeholderTextColor={ColorList.gray2}
        value={playlistName}
        maxLength={30}
        onChangeText={handlePlaylistNameChange}
        style={[
          styles.createTextInput,
          error && {
            borderColor: '#FF6B6B',
            borderWidth: 1,
          },
        ]}
      />

      {error && (
        <Text
          style={{
            color: '#FF6B6B',
            fontSize: moderateScale(12),
          }}
        >
          {error}
        </Text>
      )}

      <View style={styles.createActionRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onCreate}
          disabled={disabled}
          style={[
            styles.createActionButton,
            disabled && styles.createActionButtonDisabled,
          ]}
        >
          <Text style={styles.createActionButtonText}>Create</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

export default React.memo(CreatePlaylistScreen);