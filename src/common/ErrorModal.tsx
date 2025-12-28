import { Modal, TouchableOpacity, View, Text } from 'react-native';
import {
  XMarkIcon,
  ExclamationTriangleIcon,
} from 'react-native-heroicons/outline';
import { ColorList } from '../constants/colors';
import { styles } from '../styles/ErrorModal.styles';

export const ErrorModal = ({
  visible,
  title,
  message,
  onClose,
}: {
  visible: boolean;
  title: string;
  message: string;
  onClose: () => void;
}) => {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <XMarkIcon size={24} color={ColorList.gray2} />
          </TouchableOpacity>

          {/* Error Icon */}
          <View style={styles.errorIcon}>
            <ExclamationTriangleIcon size={40} color={ColorList.white} />
          </View>

          {/* Title */}
          <Text style={styles.title}>{title}</Text>

          {/* Message */}
          <Text style={styles.message}>{message}</Text>

          {/* Action Button */}
          <TouchableOpacity onPress={onClose} style={styles.actionButton}>
            <Text style={styles.buttonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};
