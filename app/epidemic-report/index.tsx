import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { Header, Button, Card, FormInput, FormSelect } from '../../components';

const REPORT_TYPES: Record<string, { label: string; color: string }> = {
  'confirmed': { label: '确诊病例', color: Colors.error },
  'suspected': { label: '疑似病例', color: Colors.epidemicOrange },
  'close_contact': { label: '密切接触者', color: Colors.warning },
  'risk_area': { label: '风险区域', color: Colors.info },
  'other': { label: '其他情况', color: Colors.textSecondary },
};

export default function EpidemicReportScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ type?: string }>();

  const [reportType, setReportType] = useState(params.type || '');
  const [location, setLocation] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const [contactPhone, setContactPhone] = useState('');

  const handleSelectType = () => {
    router.push('/epidemic-report/select-type');
  };

  const handleSubmit = () => {
    if (!reportType || !location || !description) {
      Alert.alert('提示', '请填写必要信息');
      return;
    }

    Alert.alert('提交成功', '感谢您的上报，我们会尽快处理', [
      { text: '确定', onPress: () => router.back() }
    ]);
  };

  const selectedType = REPORT_TYPES[reportType];

  return (
    <View style={styles.container}>
      <Header title="疫情信息上报" />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {/* 警示提示 */}
        <View style={styles.warningBanner}>
          <Text style={styles.warningIcon}>⚠️</Text>
          <Text style={styles.warningText}>
            请如实填写信息，虚假上报将承担法律责任
          </Text>
        </View>

        <Card style={styles.formCard}>
          {/* 上报类型 */}
          <TouchableOpacity style={styles.typeSelector} onPress={handleSelectType}>
            <Text style={styles.typeLabel}>上报类型 <Text style={styles.required}>*</Text></Text>
            <View style={styles.typeValue}>
              {selectedType ? (
                <View style={[styles.typeBadge, { backgroundColor: selectedType.color + '20' }]}>
                  <Text style={[styles.typeBadgeText, { color: selectedType.color }]}>
                    {selectedType.label}
                  </Text>
                </View>
              ) : (
                <Text style={styles.placeholder}>请选择上报类型</Text>
              )}
              <Text style={styles.arrow}>›</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          <FormInput
            label="发现地点"
            required
            placeholder="请输入详细地址"
            value={location}
            onChangeText={setLocation}
          />

          <FormInput
            label="发现时间"
            placeholder="请输入时间，如 2024-01-15 14:00"
            value={time}
            onChangeText={setTime}
          />

          <FormInput
            label="详细描述"
            required
            placeholder="请详细描述您发现的情况"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
          />

          <FormInput
            label="联系电话"
            placeholder="方便我们联系您核实信息"
            value={contactPhone}
            onChangeText={setContactPhone}
            keyboardType="phone-pad"
          />
        </Card>

        {/* 提交按钮 */}
        <Button
          title="提交上报"
          onPress={handleSubmit}
          size="large"
          style={styles.submitButton}
        />

        {/* 底部说明 */}
        <Text style={styles.footerNote}>
          您提交的信息将被严格保密，仅用于疫情防控
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7E6',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  warningIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    color: Colors.epidemicOrange,
    lineHeight: 18,
  },
  formCard: {
    marginBottom: 24,
  },
  typeSelector: {
    marginBottom: 16,
  },
  typeLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginBottom: 8,
  },
  required: {
    color: Colors.error,
  },
  typeValue: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 44,
    backgroundColor: Colors.background,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
  },
  typeBadgeText: {
    fontSize: 14,
    fontWeight: '500',
  },
  placeholder: {
    fontSize: 15,
    color: Colors.textPlaceholder,
  },
  arrow: {
    fontSize: 20,
    color: Colors.textTertiary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginBottom: 16,
  },
  submitButton: {
    marginBottom: 16,
  },
  footerNote: {
    fontSize: 12,
    color: Colors.textTertiary,
    textAlign: 'center',
    lineHeight: 18,
  },
});
