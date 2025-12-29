import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../constants/Colors';

interface SectionHeaderProps {
  title: string;
  required?: boolean;
  style?: ViewStyle;
}

export function SectionHeader({ title, required, style }: SectionHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      {required && <Text style={styles.required}>（必选）</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 24,
    paddingBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  required: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
});
