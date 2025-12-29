import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';

const REPORT_TYPES = [
  {
    id: 'confirmed',
    label: '确诊病例',
    description: '发现新冠确诊患者',
    icon: '🔴',
    color: Colors.error,
  },
  {
    id: 'suspected',
    label: '疑似病例',
    description: '发现疑似感染人员',
    icon: '🟠',
    color: Colors.epidemicOrange,
  },
  {
    id: 'close_contact',
    label: '密切接触者',
    description: '发现密切接触人员',
    icon: '🟡',
    color: Colors.warning,
  },
  {
    id: 'risk_area',
    label: '风险区域',
    description: '发现疫情风险区域',
    icon: '🔵',
    color: Colors.info,
  },
  {
    id: 'other',
    label: '其他情况',
    description: '其他疫情相关情况',
    icon: '⚪',
    color: Colors.textSecondary,
  },
];

export default function SelectTypeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const handleSelect = (typeId: string) => {
    router.replace({
      pathname: '/epidemic-report',
      params: { type: typeId },
    });
  };

  return (
    <View style={styles.container}>
      {/* 顶部拖拽指示条 */}
      <View style={styles.dragIndicator} />

      {/* 标题 */}
      <View style={styles.header}>
        <Text style={styles.title}>选择上报类型</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.closeButton}>✕</Text>
        </TouchableOpacity>
      </View>

      {/* 类型列表 */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 20 }]}
      >
        {REPORT_TYPES.map((type) => (
          <TouchableOpacity
            key={type.id}
            style={styles.typeItem}
            onPress={() => handleSelect(type.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconContainer, { backgroundColor: type.color + '15' }]}>
              <Text style={styles.icon}>{type.icon}</Text>
            </View>
            <View style={styles.typeContent}>
              <Text style={styles.typeLabel}>{type.label}</Text>
              <Text style={styles.typeDescription}>{type.description}</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  dragIndicator: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 8,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  closeButton: {
    fontSize: 18,
    color: Colors.textTertiary,
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  typeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  typeContent: {
    flex: 1,
  },
  typeLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  typeDescription: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  arrow: {
    fontSize: 20,
    color: Colors.textTertiary,
    marginLeft: 8,
  },
});
