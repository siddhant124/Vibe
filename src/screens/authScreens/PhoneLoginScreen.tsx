import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { ChevronLeftIcon } from 'react-native-heroicons/outline';
import { styles } from '../../styles/PhoneLoginScreen.styles';
import FastImage from '@d11/react-native-fast-image';
import {
  handleRequestOTP,
  verifyOTPAndLogin,
} from '../../utils/PhoneAuthManager';
import { ErrorModal } from '../../common/ErrorModal';
import LayoutScreen from '../../common/LayoutScreen';
import { ColorList } from '../../constants/colors';

const PhoneLoginScreen = ({ navigation }: { navigation: any }) => {
  const [phone, setPhone] = useState('');
  const [confirm, setConfirm] = useState<any>(null);
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  // const dispatch = useDispatch();

  // Modal states
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [modalTitle, setModalTitle] = useState<string>('');
  const [modalMessage, setModalMessage] = useState<string>('');

  const rawPhone = '+91' + phone.replace(/\s/g, '');

  // Function to show error modal
  const showErrorModal = (title: string, message: string) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalVisible(true);
  };

  const onPhoneNumEntered = (text: string) => {
    const numericText = text.replace(/[^\d]/g, '');

    let formatted = '';
    if (numericText.length > 5) {
      formatted = numericText.slice(0, 5) + ' ' + numericText.slice(5, 10);
    } else {
      formatted = numericText;
    }
    setPhone(formatted);
  };

  return (
    <LayoutScreen>
      <View style={styles.mainView}>
        <TouchableOpacity
          activeOpacity={0.65}
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <ChevronLeftIcon size={28} color={ColorList.white} />
        </TouchableOpacity>

        <View style={styles.contentContainer}>
          <Text style={styles.continueText}>Continue with Phone</Text>

          {!confirm ? (
            <>
              <View style={styles.phoneInputContainer}>
                <Text style={styles.countryCodeText}>{'+91 | '}</Text>
                <TextInput
                  value={phone}
                  onChangeText={onPhoneNumEntered}
                  style={styles.phoneInput}
                  keyboardType="phone-pad"
                  maxLength={11}
                  inputMode="numeric"
                  placeholder="95XXX XXXXX"
                  placeholderTextColor={ColorList.gray2}
                />
              </View>

              <TouchableOpacity
                onPress={() =>
                  handleRequestOTP({
                    rawPhone,
                    showErrorModal,
                    setLoading,
                    setConfirm,
                  })
                }
                activeOpacity={0.65}
                disabled={loading || phone.replace(/\s/g, '').length !== 10}
                style={[
                  styles.getCodeBtn,
                  {
                    backgroundColor:
                      loading || phone.replace(/\s/g, '').length !== 10
                        ? ColorList.gray3
                        : ColorList.white,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.getCodeBtnText,
                    {
                      color:
                        loading || phone.replace(/\s/g, '').length !== 10
                          ? ColorList.gray4
                          : ColorList.black,
                    },
                  ]}
                >
                  {loading ? 'Sending...' : 'Get Code'}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.otpInfoText}>
                Enter the 6-digit code sent to {rawPhone}
              </Text>

              <TextInput
                value={code}
                onChangeText={setCode}
                style={styles.otpInput}
                keyboardType="number-pad"
                maxLength={6}
                placeholder="123456"
                placeholderTextColor={ColorList.gray2}
              />

              <TouchableOpacity
                onPress={() =>
                  verifyOTPAndLogin({
                    code,
                    showErrorModal,
                    setLoading,
                    confirm,
                    navigation,
                  })
                }
                activeOpacity={0.65}
                disabled={loading || code.length !== 6}
                style={[
                  styles.verifyBtn,
                  {
                    backgroundColor:
                      loading || code.length !== 6
                        ? ColorList.gray3
                        : ColorList.white,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.verifyBtnText,
                    {
                      color:
                        loading || code.length !== 6
                          ? ColorList.gray4
                          : ColorList.black,
                    },
                  ]}
                >
                  {loading ? 'Verifying...' : 'Verify Code'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setConfirm(null);
                  setCode('');
                }}
                style={styles.changePhoneBtn}
              >
                <Text style={styles.changePhoneText}>Change Phone Number</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <View style={styles.brandContainer}>
          <FastImage
            source={require('../../assets/images/app_icon.png')}
            style={styles.appIcon}
          />
          <Text style={styles.brandText}>Suno</Text>
        </View>

        {/* Error Modal Overlay */}
        {modalVisible && <View style={styles.modalOverlay} />}
        <ErrorModal
          visible={modalVisible}
          title={modalTitle}
          message={modalMessage}
          onClose={() => setModalVisible(false)}
        />
      </View>
    </LayoutScreen>
  );
};

export default PhoneLoginScreen;
