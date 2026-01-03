import { supabase } from '../lib/supabase';
import type { AuthError, Session, User } from '@supabase/supabase-js';

/**
 * 认证服务
 * 提供用户注册、登录、登出等认证相关功能
 */
export class AuthService {
  /**
   * 用户注册（邮箱密码）
   */
  static async signUp(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    return data;
  }

  /**
   * 用户登录（邮箱密码）
   */
  static async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw error;
    }

    return data;
  }

  /**
   * 用户登出
   */
  static async signOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw error;
    }
  }

  /**
   * 获取当前会话
   */
  static async getSession(): Promise<Session | null> {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      throw error;
    }

    return data.session;
  }

  /**
   * 获取当前用户
   */
  static async getCurrentUser(): Promise<User | null> {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      throw error;
    }

    return data.user;
  }

  /**
   * 监听认证状态变化
   */
  static onAuthStateChange(
    callback: (event: string, session: Session | null) => void
  ) {
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(event, session);
    });
  }

  /**
   * 发送密码重置邮件
   */
  static async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email);

    if (error) {
      throw error;
    }
  }

  /**
   * 更新用户密码
   */
  static async updatePassword(newPassword: string) {
    const { error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      throw error;
    }
  }

  /**
   * 发送手机验证码（仅支持 +86）
   */
  static async sendPhoneOTP(phone: string) {
    // 确保手机号包含 +86 前缀
    const formattedPhone = phone.startsWith('+86') ? phone : `+86${phone}`;

    const { error } = await supabase.auth.signInWithOtp({
      phone: formattedPhone,
    });

    if (error) {
      throw error;
    }
  }

  /**
   * 使用手机号和验证码登录
   */
  static async signInWithPhone(phone: string, token: string) {
    // 确保手机号包含 +86 前缀
    const formattedPhone = phone.startsWith('+86') ? phone : `+86${phone}`;

    const { data, error } = await supabase.auth.verifyOtp({
      phone: formattedPhone,
      token,
      type: 'sms',
    });

    if (error) {
      throw error;
    }

    return data;
  }
}
