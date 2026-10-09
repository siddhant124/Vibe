import { Keyboard, Pressable, Text, TextInput } from 'react-native';
import { ColorList } from '../../constants/colors';
import { styles } from '../../styles/PhoneLoginScreen.styles';

export const OTPInputSection = ({
  rawPhone,
  code,
  setCode,
  onVerify,
  disabled,
  onReset,
  loading,
}: any) => (
  <>
    <Text style={styles.otpInfoText}>
      Enter the 6-digit code sent to {rawPhone}
    </Text>

    <TextInput
      value={code}
      onChangeText={(text: string) => {
        if (text.length === 6) {
          Keyboard.dismiss();
        }
        setCode(text);
      }}
      style={styles.otpInput}
      keyboardType="number-pad"
      maxLength={6}
      placeholder="123456"
      autoFocus={true}
      placeholderTextColor={ColorList.gray2}
    />

    <Pressable
      onPress={onVerify}
      disabled={disabled}
      style={({ pressed }) => [
        styles.verifyBtn,
        {
          transform: [{ scale: pressed ? 0.97 : 1 }],
          backgroundColor: disabled ? ColorList.gray3 : ColorList.white,
        },
      ]}
    >
      <Text style={styles.verifyBtnText}>
        {loading ? 'Verifying...' : 'Verify Code'}
      </Text>
    </Pressable>

    <Pressable
      onPress={onReset}
      style={({ pressed }) => [
        styles.changePhoneBtn,
        {
          transform: [{ scale: pressed ? 0.97 : 1 }],
        },
      ]}
    >
      <Text style={styles.changePhoneText}>Change Phone Number</Text>
    </Pressable>
  </>
);
