import { useState, useEffect } from 'react';
import { AuthService } from '../services/auth.service';
import type { Session, User } from '@supabase/supabase-js';

/**
 * 认证 Hook
 * 提供认证状态和用户信息
 */
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 获取初始会话
    AuthService.getSession()
      .then((session) => {
        setSession(session);
        setUser(session?.user ?? null);
      })
      .catch((error) => {
        console.error('获取会话失败:', error);
      })
      .finally(() => {
        setLoading(false);
      });

    // 监听认证状态变化
    const { data: authListener } = AuthService.onAuthStateChange(
      (event, session) => {
        console.log('认证状态变化:', event);
        setSession(session);
        setUser(session?.user ?? null);
      }
    );

    // 清理监听器
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    try {
      const data = await AuthService.signUp(email, password);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      const data = await AuthService.signIn(email, password);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    try {
      await AuthService.signOut();
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string) => {
    setLoading(true);
    try {
      await AuthService.resetPassword(email);
    } finally {
      setLoading(false);
    }
  };

  const sendPhoneOTP = async (phone: string) => {
    setLoading(true);
    try {
      await AuthService.sendPhoneOTP(phone);
    } finally {
      setLoading(false);
    }
  };

  const signInWithPhone = async (phone: string, token: string) => {
    setLoading(true);
    try {
      const data = await AuthService.signInWithPhone(phone, token);
      return data;
    } finally {
      setLoading(false);
    }
  };

  return {
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    resetPassword,
    sendPhoneOTP,
    signInWithPhone,
    isAuthenticated: !!user,
  };
}
