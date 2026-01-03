import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../constants/Colors';

interface VerificationCodeInputProps {
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  length?: number;
}

export function VerificationCodeInput({
  value,
  onChangeText,
  error,
  length = 6,
}: VerificationCodeInputProps) {
  const inputRefs = useRef<(TextInput | null)[]>([]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

  const digits = value.split('');

  const handleChangeText = (text: string, index: number) => {
    // 只允许数字
    const cleaned = text.replace(/\D/g, '');

    if (cleaned.length === 0) {
      // 删除当前数字
      const newValue = digits.filter((_, i) => i !== index).join('');
      onChangeText(newValue);

      // 聚焦到前一个输入框
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (cleaned.length === 1) {
      // 输入单个数字
      const newDigits = [...digits];
      newDigits[index] = cleaned;
      onChangeText(newDigits.join(''));

      // 自动聚焦到下一个输入框
      if (index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    } else if (cleaned.length > 1) {
      // 粘贴多个数字
      const pastedDigits = cleaned.slice(0, length).split('');
      onChangeText(pastedDigits.join(''));

      // 聚焦到最后一个输入框
      const lastIndex = Math.min(pastedDigits.length - 1, length - 1);
      inputRefs.current[lastIndex]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>验证码</Text>
      <View style={styles.inputsContainer}>
        {Array.from({ length }).map((_, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              inputRefs.current[index] = ref;
            }}
            style={[
              styles.input,
              focusedIndex === index && styles.inputFocused,
              error && styles.inputError,
              digits[index] && styles.inputFilled,
            ]}
            value={digits[index] || ''}
            onChangeText={(text) => handleChangeText(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            onFocus={() => setFocusedIndex(index)}
            onBlur={() => setFocusedIndex(null)}
            keyboardType="number-pad"
            maxLength={1}
            selectTextOnFocus
          />
        ))}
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
  inputsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  input: {
    width: 48,
    height: 52,
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  inputFocused: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  inputError: {
    borderColor: Colors.error,
  },
  inputFilled: {
    backgroundColor: '#F0F8FF',
    borderColor: Colors.primary,
  },
  errorText: {
    fontSize: 13,
    color: Colors.error,
    marginTop: 6,
    marginLeft: 4,
  },
});
