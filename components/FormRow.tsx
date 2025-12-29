import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Colors } from '../constants/Colors';

interface FormRowProps {
  label: string;
  required?: boolean;
  value?: string;
  placeholder?: string;
  showSelect?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
}

export function FormRow({
  label,
  required,
  value,
  placeholder,
  showSelect,
  onPress,
  style,
}: FormRowProps) {
  const content = (
    <View style={[styles.container, style]}>
      <View style={styles.labelRow}>
        {required && <Text style={styles.required}>*</Text>}
        <Text style={styles.label}>{label}</Text>
      </View>
      <View style={styles.valueRow}>
        <Text style={[styles.value, !value && styles.placeholder]}>
          {value || placeholder}
        </Text>
        {showSelect && <Text style={styles.selectText}>选择</Text>}
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  labelRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  required: {
    fontSize: 14,
    color: Colors.error,
    marginRight: 4,
  },
  label: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  value: {
    fontSize: 15,
    color: Colors.textPrimary,
    flex: 1,
  },
  placeholder: {
    color: Colors.textPlaceholder,
  },
  selectText: {
    fontSize: 14,
    color: Colors.primary,
    marginLeft: 12,
  },
});
