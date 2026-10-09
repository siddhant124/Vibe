import { View, Text, TextInput, Pressable, Keyboard } from 'react-native';
import { ColorList } from '../../constants/colors';
import { styles } from '../../styles/PhoneLoginScreen.styles';

export const PhoneInputSection = ({
  phone,
  onChange,
  onSubmit,
  disabled,
  loading,
}: any) => (
  <>
    <View style={styles.phoneInputContainer}>
      <Text style={styles.countryCodeText}>+91 | </Text>
      <TextInput
        value={phone}
        onChangeText={(text: string) => {
          if(text.length === 10){
            Keyboard.dismiss();
          }
          onChange(text)
        }}
        style={styles.phoneInput}
        keyboardType="phone-pad"
        maxLength={10}
        autoFocus={true}
        placeholder="95XXX XXXXX"
        placeholderTextColor={ColorList.gray2}
      />
    </View>

    <Pressable
      onPress={onSubmit}
      disabled={disabled}
      style={({ pressed }) => [
        styles.getCodeBtn,
        {
          transform: [{ scale: pressed ? 0.97 : 1 }],
          backgroundColor: disabled ? ColorList.gray3 : ColorList.white,
        },
      ]}
    >
      <Text style={styles.getCodeBtnText}>
        {loading ? 'Sending...' : 'Get Code'}
      </Text>
    </Pressable>
  </>
);
