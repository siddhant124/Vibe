import React, { Dispatch, SetStateAction } from 'react';
import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';
import BrokenChain from '../../assets/vectorImages/BrokenChain';
import { ColorList } from '../../constants/colors';

const SongNotFoundModal = ({
  showSongNotFoundBanner = false,
  setShowSongNotFoundBanner,
  onPrimaryCTAClick,
  onSecondaryCTAClick
}: {
  showSongNotFoundBanner: boolean;
  setShowSongNotFoundBanner: Dispatch<SetStateAction<boolean>>;
  onPrimaryCTAClick: () => void;
  onSecondaryCTAClick: () => void;
}) => {
  return (
    <Modal
      visible={showSongNotFoundBanner}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={() => setShowSongNotFoundBanner(false)}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* Accent Bar */}
          <View style={styles.accentBar} />

          <View style={styles.body}>
            {/* Icon Ring */}
            <View style={styles.iconRingOuter}>
              <View style={styles.iconRing}>
                {/* Replace with your BrokenChain SVG or any icon */}
                {/* <Text style={styles.iconEmoji}>🔗</Text> */}
                <BrokenChain size='30' color={ColorList.white}/>
              </View>
            </View>

            {/* Pill Tag */}
            <View style={styles.tag}>
              <Text style={styles.tagText}>TRACK UNAVAILABLE</Text>
            </View>

            {/* Title */}
            <Text style={styles.title}>Song not found</Text>

            {/* Subtitle */}
            <Text style={styles.subtitle}>
              This track may have been removed or the shared link has expired.
            </Text>

            {/* Divider with label */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <View style={styles.dividerLabelWrap}>
                <Text style={styles.dividerLabel}>Keep the music going</Text>
              </View>
              <View style={styles.dividerLine} />
            </View>

            {/* Primary CTA */}
            <Pressable
              onPress={onPrimaryCTAClick}
              style={({ pressed }) => [
                styles.primaryBtn,
                pressed && styles.primaryBtnPressed,
              ]}
            >
              <Text style={styles.primaryBtnText}>Explore Vibe</Text>
            </Pressable>

            {/* Secondary CTA */}
            <Pressable
              onPress={onSecondaryCTAClick}
              style={({ pressed }) => [
                styles.secondaryBtn,
                pressed && styles.secondaryBtnPressed,
              ]}
            >
              <Text style={styles.secondaryBtnText}>Dismiss</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const PURPLE = '#7F77DD';
const TEAL = '#5DCAA5';
const CARD_BG = '#111114';

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: CARD_BG,
    borderRadius: 24,
    borderWidth: 0.5,
    borderColor: '#2a2a30',
    overflow: 'hidden',
  },

  // Accent bar — solid purple if no LinearGradient available
  accentBar: {
    height: 2,
    backgroundColor: TEAL,
  },

  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1e1e22',
    borderWidth: 0.5,
    borderColor: '#303038',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  closeBtnText: {
    color: '#888',
    fontSize: 13,
    lineHeight: 14,
  },

  body: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 26,
    alignItems: 'center',
  },

  // Icon
  iconRingOuter: {
    width: 86,
    height: 86,
    borderRadius: 43,
    borderWidth: 1,
    borderColor: PURPLE,
    opacity: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconRing: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#17171c',
    borderWidth: 0.5,
    borderColor: '#2e2e38',
    justifyContent: 'center',
    alignItems: 'center',
    // nudge it to center inside the outer ring
    position: 'absolute',
  },
  iconEmoji: {
    fontSize: 30,
  },

  // Tag pill
  tag: {
    marginTop: 18,
    backgroundColor: '#1e1e2a',
    borderWidth: 0.5,
    borderColor: '#3C3489',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 3,
  },
  tagText: {
    color: '#AFA9EC',
    fontSize: 10,
    letterSpacing: 0.8,
  },

  // Text
  title: {
    marginTop: 12,
    color: '#F0EEF8',
    fontSize: 20,
    fontWeight: '500',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    color: '#6b6b7e',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    maxWidth: 260,
  },

  // Divider
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 22,
  },
  dividerLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: '#222228',
  },
  dividerLabelWrap: {
    paddingHorizontal: 10,
    backgroundColor: CARD_BG,
  },
  dividerLabel: {
    color: '#4a4a58',
    fontSize: 11,
  },

  // Buttons
  primaryBtn: {
    width: '100%',
    paddingVertical: 13,
    borderRadius: 14,
    backgroundColor: PURPLE,
    alignItems: 'center',
  },
  primaryBtnPressed: {
    opacity: 0.82,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryBtn: {
    marginTop: 10,
    width: '100%',
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#2e2e3a',
    alignItems: 'center',
  },
  secondaryBtnPressed: {
    backgroundColor: '#18181e',
  },
  secondaryBtnText: {
    color: '#7878a0',
    fontSize: 13,
  },
});

export default SongNotFoundModal;
