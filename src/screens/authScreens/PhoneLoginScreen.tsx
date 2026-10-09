import { moderateScale } from "react-native-size-matters";
import { View, Text, Pressable } from 'react-native';
import React, { useState } from 'react';
import { ChevronLeftIcon } from 'react-native-heroicons/outline';
import { styles } from '../../styles/PhoneLoginScreen.styles';
import { ErrorModal } from '../../common/CustomModal';
import LayoutScreen from '../../common/LayoutScreen';
import { ColorList } from '../../constants/colors';
import { usePhoneAuth } from '../../hooks/usePhoneAuth';
import { OTPInputSection } from './OTPInputSection';
import { PhoneInputSection } from './PhoneInputSection';

const PhoneLoginScreen = ({ navigation }: any) => {
  const [modal, setModal] = useState({
    visible: false,
    title: '',
    message: '',
  });

  const showError = (title: string, message: string) =>
    setModal({ visible: true, title, message });

  const auth = usePhoneAuth(navigation, showError);

  return (
    <LayoutScreen>
      <View style={styles.mainView}>
        <Pressable
          onPress={navigation.goBack}
          style={({ pressed }) => [
            styles.backBtn,
            {
              transform: [{ scale: pressed ? 0.97 : 1 }],
            },
          ]}
        >
          <ChevronLeftIcon size={moderateScale(28)} color={ColorList.white} />
        </Pressable>

        <View style={styles.contentContainer}>
          <Text style={styles.continueText}>Continue with Phone</Text>

          {!auth.confirm ? (
            <PhoneInputSection
              phone={auth.phone}
              onChange={auth.setPhone}
              onSubmit={auth.requestOTP}
              loading={auth.loading}
              disabled={!auth.isPhoneValid || auth.loading}
            />
          ) : (
            <OTPInputSection
              rawPhone={auth.rawPhone}
              code={auth.code}
              setCode={auth.setCode}
              onVerify={auth.verifyOTP}
              loading={auth.loading}
              disabled={!auth.isCodeValid || auth.loading}
              onReset={auth.reset}
            />
          )}
        </View>

        <ErrorModal
          visible={modal.visible}
          title={modal.title}
          positiveCTATitle={'Try again'}
          message={modal.message}
          positiveCTA={() => setModal({ ...modal, visible: false })}
        />
      </View>
    </LayoutScreen>
  );
};

export default PhoneLoginScreen;
