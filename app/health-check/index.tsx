import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import {
  Header,
  Button,
  FormRow,
  SectionHeader,
  RadioGroup,
  CheckboxGroup,
  SwitchRow
} from '../../components';

// 人员类型选项
const PERSON_TYPE_OPTIONS = [
  { value: 'incoming', label: '来XX人员', description: '非本地常住，2020年1月1日后从外地来XX，暂住旅店或投靠亲友' },
  { value: 'returning', label: '返XX人员', description: '本地常住，2020年1月1日后从外地返回或计划返回XX' },
  { value: 'staying', label: '留XX人员', description: '2020年1月1日后一直在深圳居住的人员' },
];

// 居住属性选项
const RESIDENCE_OPTIONS = [
  { value: 'own', label: '居家自住' },
  { value: 'rent', label: '租住' },
  { value: 'relative', label: '投靠借助' },
  { value: 'hotel', label: '酒店旅店' },
  { value: 'other', label: '其他' },
];

// 症状选项
const SYMPTOM_OPTIONS = [
  { value: 'fever', label: '发热' },
  { value: 'fatigue', label: '乏力' },
  { value: 'cough', label: '干咳' },
  { value: 'congestion', label: '鼻塞' },
  { value: 'runny_nose', label: '流涕' },
  { value: 'diarrhea', label: '腹泻' },
  { value: 'breathing', label: '呼吸困难' },
];

export default function HealthCheckScreen() {
  const router = useRouter();

  // 基本信息
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [idType, setIdType] = useState('身份证');
  const [idNumber, setIdNumber] = useState('');
  const [gender, setGender] = useState('');
  const [birthday, setBirthday] = useState('');
  const [address, setAddress] = useState('');
  const [building, setBuilding] = useState('');
  const [company, setCompany] = useState('');
  const [creditCode, setCreditCode] = useState('');
  const [currentCity, setCurrentCity] = useState('');

  // 人员类型
  const [personType, setPersonType] = useState('');

  // 居家隔离
  const [quarantine, setQuarantine] = useState('');

  // 居住属性
  const [residence, setResidence] = useState('');

  // 症状
  const [symptoms, setSymptoms] = useState<string[]>([]);

  // 开关项
  const [hasFever, setHasFever] = useState(false);
  const [visitedHospital, setVisitedHospital] = useState(true);
  const [needHelp, setNeedHelp] = useState(true);

  // 协议
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = () => {
    console.log('提交健康信息');
  };

  return (
    <View style={styles.container}>
      <Header title="健康信息上报" />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>

          {/* 基本信息 */}
          <SectionHeader title="基本信息" />

          <FormRow
            label="姓名"
            required
            value={name}
            placeholder="请输入您的姓名"
          />

          <FormRow
            label="手机号码"
            required
            value={phone}
            placeholder="请输入您的手机号码"
            showSelect
            onPress={() => { }}
          />

          <FormRow
            label="证件类型"
            required
            value={idType}
            showSelect
            onPress={() => { }}
          />

          <FormRow
            label="证件号码"
            required
            value={idNumber}
            placeholder="请输入您的证件号码"
          />

          <FormRow
            label="性别"
            required
            value={gender}
            placeholder="请选择性别"
          />

          <FormRow
            label="出生日期"
            required
            value={birthday}
            placeholder="请选择出生日期"
            showSelect
            onPress={() => { }}
          />

          <FormRow
            label="居住地址"
            value={address}
            placeholder="请选择居住地址"
            showSelect
            onPress={() => { }}
          />

          <FormRow
            label="楼栋门牌号（或详细住址）"
            required
            value={building}
            placeholder="请输入如小区、单元、楼栋号、门牌号"
          />

          <FormRow
            label="单位（学校）名称"
            value={company}
            placeholder="请输入您的单位（学校）名称"
          />

          <FormRow
            label="统一社会信用代码"
            value={creditCode}
            placeholder="请填写统一社会信用代码"
          />

          <FormRow
            label="目前所在城市"
            required
            value={currentCity}
            placeholder="请输入您目前所在城市"
          />

          {/* 人员类型 */}
          <SectionHeader title="人员类型" required />
          <RadioGroup
            options={PERSON_TYPE_OPTIONS}
            value={personType}
            onChange={setPersonType}
          />

          {/* 是否居家隔离 */}
          <SectionHeader title="是否居家隔离" />
          <Text style={styles.sectionDesc}>
            相关部门已经确认需居家隔离观察人员，且在观察期内
          </Text>
          <FormRow
            label=""
            value={quarantine}
            placeholder="请选择"
            showSelect
            onPress={() => { }}
          />

          {/* 居住属性 */}
          <SectionHeader title="居住属性" required />
          <RadioGroup
            options={RESIDENCE_OPTIONS}
            value={residence}
            onChange={setResidence}
          />

          {/* 是否有如下症状 */}
          <SectionHeader title="是否有如下症状" />
          <CheckboxGroup
            options={SYMPTOM_OPTIONS}
            values={symptoms}
            onChange={setSymptoms}
          />

          {/* 体温 */}
          <SwitchRow
            label="腋下体温是否超过37.3摄氏"
            value={hasFever}
            onChange={setHasFever}
          />

          {/* 其他 */}
          <SectionHeader title="其他" />

          <View style={styles.actionRow}>
            <Text style={styles.actionLabel}>2020年1月1日起本市以外行程</Text>
            <TouchableOpacity onPress={() => router.push('/health-check/add-trip')}>
              <Text style={styles.addButton}>＋ 添加行程</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.actionRow}>
            <Text style={styles.actionLabel}>与确诊或疑似病例密切接触史</Text>
            <TouchableOpacity onPress={() => router.push('/health-check/add-contact')}>
              <Text style={styles.addButton}>＋ 添加接触记录</Text>
            </TouchableOpacity>
          </View>

          <SwitchRow
            label="去过医院做过检查"
            value={visitedHospital}
            onChange={setVisitedHospital}
          />

          <SwitchRow
            label="需要咨询或帮助"
            value={needHelp}
            onChange={setNeedHelp}
          />

          {/* 协议 */}
          <TouchableOpacity
            style={styles.agreementRow}
            onPress={() => setAgreed(!agreed)}
            activeOpacity={0.7}
          >
            <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
              {agreed && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.agreementText}>
              我已阅知本申报所列事项，并保证以上申报内容正确属实
            </Text>
          </TouchableOpacity>

          {/* 提交按钮 */}
          <Button
            title="提交"
            onPress={handleSubmit}
            size="large"
            style={styles.submitButton}
            disabled={!agreed}
          />

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cardBackground,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  sectionDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
    marginTop: 8,
  },
  actionRow: {
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
  },
  actionLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  addButton: {
    fontSize: 15,
    color: Colors.primary,
    fontWeight: '500',
  },
  agreementRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 20,
    marginTop: 8,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 3,
    borderWidth: 1.5,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  checkmark: {
    fontSize: 11,
    color: Colors.cardBackground,
    fontWeight: '600',
  },
  agreementText: {
    flex: 1,
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  submitButton: {
    marginTop: 8,
    backgroundColor: '#1A9B9B',
  },
});
