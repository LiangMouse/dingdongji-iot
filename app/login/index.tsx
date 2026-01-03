import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';
import { PhoneInput } from '../../components/PhoneInput';
import { VerificationCodeInput } from '../../components/VerificationCodeInput';
import { AuthService } from '../../services/auth.service';
import { validatePhone, validateOTP } from '../../utils/phone';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // 倒计时
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // 发送验证码
  const handleSendOTP = async () => {
    // 验证手机号
    if (!validatePhone(phone)) {
      setPhoneError('请输入正确的手机号');
      return;
    }

    setPhoneError('');
    setLoading(true);

    try {
      await AuthService.sendPhoneOTP(phone);
      setOtpSent(true);
      setCountdown(60);
      Alert.alert('验证码已发送', '请查收短信验证码');
    } catch (error: any) {
      console.error('发送验证码失败:', error);
      Alert.alert(
        '发送失败',
        error.message || '验证码发送失败，请稍后重试'
      );
    } finally {
      setLoading(false);
    }
  };

  // 登录
  const handleLogin = async () => {
    // 验证手机号
    if (!validatePhone(phone)) {
      setPhoneError('请输入正确的手机号');
      return;
    }

    // 验证验证码
    if (!validateOTP(otp)) {
      setOtpError('请输入6位验证码');
      return;
    }

    setPhoneError('');
    setOtpError('');
    setLoading(true);

    try {
      await AuthService.signInWithPhone(phone, otp);
      // 登录成功，跳转到首页
      router.replace('/');
    } catch (error: any) {
      console.error('登录失败:', error);
      setOtpError('验证码错误或已过期');
      Alert.alert('登录失败', error.message || '验证码错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  const canSendOTP = validatePhone(phone) && countdown === 0 && !loading;
  const canLogin = validatePhone(phone) && validateOTP(otp) && !loading;

  return (
    <View style={styles.container}>
      {/* 头部区域 - 蓝色渐变背景 */}
      <ImageBackground
        source={require('../../assets/图片 3 yiWbCiw@1x_副本.png')}
        style={[styles.headerBg, { paddingTop: insets.top }]}
        resizeMode="cover"
      >
        {/* 渐变遮罩 */}
        <View style={styles.headerOverlay} />

        {/* 头部内容 */}
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>平安宣城</Text>
          <Text style={styles.headerSlogan}>众志成城 共抗疫情</Text>
        </View>
      </ImageBackground>

      {/* 登录表单区域 */}
      <KeyboardAvoidingView
        style={styles.formContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* 登录卡片 */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>手机号登录</Text>
            <Text style={styles.cardSubtitle}>
              请使用手机号验证码登录
            </Text>

            {/* 手机号输入 */}
            <PhoneInput
              value={phone}
              onChangeText={(text) => {
                setPhone(text);
                setPhoneError('');
              }}
              error={phoneError}
            />

            {/* 验证码输入 */}
            {otpSent && (
              <VerificationCodeInput
                value={otp}
                onChangeText={(text) => {
                  setOtp(text);
                  setOtpError('');
                }}
                error={otpError}
              />
            )}

            {/* 发送验证码按钮 */}
            {!otpSent && (
              <TouchableOpacity
                style={[
                  styles.button,
                  styles.primaryButton,
                  !canSendOTP && styles.buttonDisabled,
                ]}
                onPress={handleSendOTP}
                disabled={!canSendOTP}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>获取验证码</Text>
                )}
              </TouchableOpacity>
            )}

            {/* 重新发送验证码 */}
            {otpSent && (
              <TouchableOpacity
                style={[
                  styles.button,
                  styles.secondaryButton,
                  countdown > 0 && styles.buttonDisabled,
                ]}
                onPress={handleSendOTP}
                disabled={countdown > 0 || loading}
              >
                <Text
                  style={[
                    styles.buttonText,
                    styles.secondaryButtonText,
                    countdown > 0 && styles.buttonTextDisabled,
                  ]}
                >
                  {countdown > 0
                    ? `重新发送 (${countdown}s)`
                    : '重新发送验证码'}
                </Text>
              </TouchableOpacity>
            )}

            {/* 登录按钮 */}
            {otpSent && (
              <TouchableOpacity
                style={[
                  styles.button,
                  styles.primaryButton,
                  !canLogin && styles.buttonDisabled,
                ]}
                onPress={handleLogin}
                disabled={!canLogin}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>登录</Text>
                )}
              </TouchableOpacity>
            )}

            {/* 提示文字 */}
            <Text style={styles.hint}>
              登录即表示同意《用户协议》和《隐私政策》
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  // 头部背景
  headerBg: {
    width: '100%',
    height: 240,
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(64, 158, 255, 0.85)',
  },
  headerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 16,
  },
  headerSlogan: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 4,
  },
  // 表单区域
  formContainer: {
    flex: 1,
    marginTop: -40,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: Colors.background,
    overflow: 'hidden',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 32,
  },
  // 登录卡片
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 32,
  },
  // 按钮
  button: {
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  secondaryButtonText: {
    color: Colors.primary,
  },
  buttonTextDisabled: {
    color: Colors.textTertiary,
  },
  // 提示文字
  hint: {
    fontSize: 12,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
});
