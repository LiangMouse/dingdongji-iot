/**
 * 手机号工具函数
 */

/**
 * 验证手机号格式（11位数字）
 */
export function validatePhone(phone: string): boolean {
  const phoneRegex = /^1[3-9]\d{9}$/;
  return phoneRegex.test(phone);
}

/**
 * 格式化手机号显示（344格式：138 1234 5678）
 */
export function formatPhoneDisplay(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');

  if (cleaned.length <= 3) {
    return cleaned;
  } else if (cleaned.length <= 7) {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
  } else {
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 7)} ${cleaned.slice(7, 11)}`;
  }
}

/**
 * 清理手机号（移除所有非数字字符）
 */
export function cleanPhone(phone: string): string {
  return phone.replace(/\D/g, '');
}

/**
 * 验证验证码格式（6位数字）
 */
export function validateOTP(otp: string): boolean {
  const otpRegex = /^\d{6}$/;
  return otpRegex.test(otp);
}

/**
 * 添加 +86 前缀
 */
export function addCountryCode(phone: string): string {
  const cleaned = cleanPhone(phone);
  return `+86${cleaned}`;
}
