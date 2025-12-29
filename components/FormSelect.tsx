import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../constants/Colors';

interface FormSelectOption {
  label: string;
  value: string;
}

interface FormSelectProps {
  label: string;
  required?: boolean;
  value?: string;
  placeholder?: string;
  options?: FormSelectOption[];
  onPress: () => void;
  error?: string;
  containerStyle?: ViewStyle;
}

export function FormSelect({
  label,
  required = false,
  value,
  placeholder = '请选择',
  onPress,
  error,
  containerStyle,
}: FormSelectProps) {
  return (
    <View style={[styles.container, containerStyle]}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.selectButton, error ? styles.selectError : null]}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <Text style={[styles.selectText, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        <Text style={styles.arrow}>›</Text>
      </TouchableOpacity>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  labelRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  required: {
    color: Colors.error,
  },
  selectButton: {
    height: 44,
    backgroundColor: Colors.cardBackground,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectError: {
    borderColor: Colors.error,
  },
  selectText: {
    fontSize: 15,
    color: Colors.textPrimary,
  },
  placeholder: {
    color: Colors.textPlaceholder,
  },
  arrow: {
    fontSize: 20,
    color: Colors.textTertiary,
    fontWeight: '300',
  },
  errorText: {
    marginTop: 4,
    fontSize: 12,
    color: Colors.error,
  },
});
