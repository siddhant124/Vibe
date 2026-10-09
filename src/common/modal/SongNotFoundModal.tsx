import { moderateScale } from "react-native-size-matters";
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
    paddingHorizontal: moderateScale(24),
  },
  card: {
    width: '100%',
    maxWidth: moderateScale(360),
    backgroundColor: CARD_BG,
    borderRadius: moderateScale(24),
    borderWidth: 0.5,
    borderColor: '#2a2a30',
    overflow: 'hidden',
  },

  // Accent bar — solid purple if no LinearGradient available
  accentBar: {
    height: moderateScale(2),
    backgroundColor: TEAL,
  },

  closeBtn: {
    position: 'absolute',
    top: moderateScale(14),
    right: moderateScale(14),
    width: moderateScale(30),
    height: moderateScale(30),
    borderRadius: moderateScale(15),
    backgroundColor: '#1e1e22',
    borderWidth: 0.5,
    borderColor: '#303038',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  closeBtnText: {
    color: '#888',
    fontSize: moderateScale(13),
    lineHeight: moderateScale(14),
  },

  body: {
    paddingHorizontal: moderateScale(24),
    paddingTop: moderateScale(28),
    paddingBottom: moderateScale(26),
    alignItems: 'center',
  },

  // Icon
  iconRingOuter: {
    width: moderateScale(86),
    height: moderateScale(86),
    borderRadius: moderateScale(43),
    borderWidth: 1,
    borderColor: PURPLE,
    opacity: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconRing: {
    width: moderateScale(80),
    height: moderateScale(80),
    borderRadius: moderateScale(40),
    backgroundColor: '#17171c',
    borderWidth: 0.5,
    borderColor: '#2e2e38',
    justifyContent: 'center',
    alignItems: 'center',
    // nudge it to center inside the outer ring
    position: 'absolute',
  },
  iconEmoji: {
    fontSize: moderateScale(30),
  },

  // Tag pill
  tag: {
    marginTop: moderateScale(18),
    backgroundColor: '#1e1e2a',
    borderWidth: 0.5,
    borderColor: '#3C3489',
    borderRadius: moderateScale(20),
    paddingHorizontal: moderateScale(12),
    paddingVertical: moderateScale(3),
  },
  tagText: {
    color: '#AFA9EC',
    fontSize: moderateScale(10),
    letterSpacing: moderateScale(0.8),
  },

  // Text
  title: {
    marginTop: moderateScale(12),
    color: '#F0EEF8',
    fontSize: moderateScale(20),
    fontWeight: '500',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: moderateScale(8),
    color: '#6b6b7e',
    fontSize: moderateScale(13),
    textAlign: 'center',
    lineHeight: moderateScale(20),
    maxWidth: moderateScale(260),
  },

  // Divider
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: moderateScale(22),
  },
  dividerLine: {
    flex: 1,
    height: moderateScale(0.5),
    backgroundColor: '#222228',
  },
  dividerLabelWrap: {
    paddingHorizontal: moderateScale(10),
    backgroundColor: CARD_BG,
  },
  dividerLabel: {
    color: '#4a4a58',
    fontSize: moderateScale(11),
  },

  // Buttons
  primaryBtn: {
    width: '100%',
    paddingVertical: moderateScale(13),
    borderRadius: moderateScale(14),
    backgroundColor: PURPLE,
    alignItems: 'center',
  },
  primaryBtnPressed: {
    opacity: 0.82,
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: moderateScale(14),
    fontWeight: '600',
  },
  secondaryBtn: {
    marginTop: moderateScale(10),
    width: '100%',
    paddingVertical: moderateScale(11),
    borderRadius: moderateScale(14),
    borderWidth: 0.5,
    borderColor: '#2e2e3a',
    alignItems: 'center',
  },
  secondaryBtnPressed: {
    backgroundColor: '#18181e',
  },
  secondaryBtnText: {
    color: '#7878a0',
    fontSize: moderateScale(13),
  },
});

export default SongNotFoundModal;
