import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { Header, Button, Card, FormInput, FormSelect } from '../../components';

const TRANSPORT_OPTIONS = ['高铁', '飞机', '汽车', '公交', '地铁', '出租车', '步行', '其他'];

export default function AddTripScreen() {
  const router = useRouter();

  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [arrivalDate, setArrivalDate] = useState('');
  const [transport, setTransport] = useState('');
  const [showTransportPicker, setShowTransportPicker] = useState(false);

  const handleSave = () => {
    if (!origin || !destination || !departureDate) {
      Alert.alert('提示', '请填写必要信息');
      return;
    }

    // 保存逻辑
    console.log('保存行程', { origin, destination, departureDate, arrivalDate, transport });
    router.back();
  };

  const handleSelectTransport = () => {
    // 简化处理：循环选择交通方式
    const currentIndex = TRANSPORT_OPTIONS.indexOf(transport);
    const nextIndex = (currentIndex + 1) % TRANSPORT_OPTIONS.length;
    setTransport(TRANSPORT_OPTIONS[nextIndex]);
  };

  return (
    <View style={styles.container}>
      <Header title="添加行程" />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card style={styles.formCard}>
          <FormInput
            label="出发地"
            required
            placeholder="请输入出发城市"
            value={origin}
            onChangeText={setOrigin}
          />

          <FormInput
            label="目的地"
            required
            placeholder="请输入到达城市"
            value={destination}
            onChangeText={setDestination}
          />

          <FormInput
            label="出发日期"
            required
            placeholder="请选择日期，如 2024-01-15"
            value={departureDate}
            onChangeText={setDepartureDate}
          />

          <FormInput
            label="到达日期"
            placeholder="请选择日期"
            value={arrivalDate}
            onChangeText={setArrivalDate}
          />

          <FormSelect
            label="交通工具"
            value={transport}
            placeholder="请选择交通工具"
            onPress={handleSelectTransport}
          />
        </Card>

        <View style={styles.buttonGroup}>
          <Button
            title="取消"
            variant="outline"
            onPress={() => router.back()}
            style={styles.cancelButton}
          />
          <Button
            title="保存"
            onPress={handleSave}
            style={styles.saveButton}
          />
        </View>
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
  formCard: {
    marginBottom: 24,
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
  },
  saveButton: {
    flex: 1,
  },
});
