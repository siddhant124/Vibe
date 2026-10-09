import { moderateScale } from "react-native-size-matters";
/* eslint-disable react-native/no-inline-styles */
import { Modal, View, Text, Pressable } from 'react-native';
import { ColorList } from '../constants/colors';
import { styles } from '../styles/CustomModal.styles';
import ExclamationMark from '../assets/vectorImages/ExclamationMark';
import { ArrowRightStartOnRectangleIcon } from 'react-native-heroicons/outline';

export const ErrorModal = ({
  visible,
  title,
  positiveCTATitle,
  message,
  showNegativeCTA = false,
  positiveCTA,
  negativeCTA,
  requiredFor = 'alert',
}: {
  visible: boolean;
  title: string;
  positiveCTATitle: string;
  message: string;
  showNegativeCTA?: boolean;
  positiveCTA: () => void;
  negativeCTA?: () => void;
  requiredFor?: 'alert' | 'signout';
}) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={negativeCTA}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Error Icon */}
          <View style={styles.errorIcon}>
            {requiredFor === 'alert' ? (
              <ExclamationMark size={moderateScale(35)} />
            ) : (
              <ArrowRightStartOnRectangleIcon
                color={ColorList.white}
                size={moderateScale(35)}
              />
            )}
          </View>

          {/* Title */}
          <Text style={styles.title}>{title}</Text>

          {/* Message */}
          <Text style={styles.message}>{message}</Text>

          <View
            style={{
              flexDirection: 'row',
              gap: moderateScale(30),
            }}
          >
            {showNegativeCTA && (
              <Pressable
                onPress={negativeCTA}
                style={({ pressed }) => [
                  styles.negativeActionButton,
                  {
                    transform: [{ scale: pressed ? 0.97 : 1 }],
                  },
                ]}
              >
                <Text style={{ ...styles.buttonText, color: ColorList.white }}>
                  Cancel
                </Text>
              </Pressable>
            )}
            {/* Action Button */}
            <Pressable
              onPress={positiveCTA}
              style={({ pressed }) => [
                styles.positiveActionButton,
                { transform: [{ scale: pressed ? 0.97 : 1 }] },
              ]}
            >
              <Text style={styles.buttonText}>{positiveCTATitle}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
