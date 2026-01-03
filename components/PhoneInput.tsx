import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../constants/Colors';
import { formatPhoneDisplay, cleanPhone, validatePhone } from '../utils/phone';

interface PhoneInputProps {
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
}

export function PhoneInput({ value, onChangeText, error }: PhoneInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleChangeText = (text: string) => {
    const cleaned = cleanPhone(text);
    if (cleaned.length <= 11) {
      onChangeText(cleaned);
    }
  };

  const displayValue = formatPhoneDisplay(value);
  const isValid = value.length === 11 && validatePhone(value);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>手机号</Text>
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputContainerFocused,
          error && styles.inputContainerError,
        ]}
      >
        <Text style={styles.prefix}>+86</Text>
        <TextInput
          style={styles.input}
          value={displayValue}
          onChangeText={handleChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="请输入手机号"
          placeholderTextColor={Colors.textPlaceholder}
          keyboardType="phone-pad"
          maxLength={13} // 11位数字 + 2个空格
          autoComplete="tel"
        />
        {isValid && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 16,
    height: 52,
  },
  inputContainerFocused: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  inputContainerError: {
    borderColor: Colors.error,
  },
  prefix: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontWeight: '500',
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
    padding: 0,
  },
  checkmark: {
    fontSize: 20,
    color: Colors.success,
    marginLeft: 8,
  },
  errorText: {
    fontSize: 13,
    color: Colors.error,
    marginTop: 6,
    marginLeft: 4,
  },
});
