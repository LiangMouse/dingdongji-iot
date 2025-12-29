import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { Header, Button, Card, FormInput, FormSelect } from '../../components';

const RELATION_OPTIONS = ['家人', '同事', '朋友', '同学', '其他'];

export default function AddContactScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relation, setRelation] = useState('');
  const [contactTime, setContactTime] = useState('');
  const [location, setLocation] = useState('');
  const [remark, setRemark] = useState('');

  const handleSave = () => {
    if (!name || !phone) {
      Alert.alert('提示', '请填写必要信息');
      return;
    }

    // 保存逻辑
    console.log('保存接触记录', { name, phone, relation, contactTime, location, remark });
    router.back();
  };

  const handleSelectRelation = () => {
    // 简化处理：循环选择关系
    const currentIndex = RELATION_OPTIONS.indexOf(relation);
    const nextIndex = (currentIndex + 1) % RELATION_OPTIONS.length;
    setRelation(RELATION_OPTIONS[nextIndex]);
  };

  return (
    <View style={styles.container}>
      <Header title="添加接触记录" />

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Card style={styles.formCard}>
          <FormInput
            label="姓名"
            required
            placeholder="请输入接触人姓名"
            value={name}
            onChangeText={setName}
          />

          <FormInput
            label="联系电话"
            required
            placeholder="请输入手机号码"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <FormSelect
            label="关系"
            value={relation}
            placeholder="请选择与您的关系"
            onPress={handleSelectRelation}
          />

          <FormInput
            label="接触时间"
            placeholder="请输入接触时间，如 2024-01-15 14:00"
            value={contactTime}
            onChangeText={setContactTime}
          />

          <FormInput
            label="接触地点"
            placeholder="请输入接触地点"
            value={location}
            onChangeText={setLocation}
          />

          <FormInput
            label="备注"
            placeholder="其他需要说明的情况"
            value={remark}
            onChangeText={setRemark}
            multiline
            numberOfLines={3}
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
