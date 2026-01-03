import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { AMapSdk } from 'react-native-amap3d';
import { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function RootLayout() {
  const { isAuthenticated, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  // 在应用启动时初始化高德地图SDK（设置隐私合规）
  useEffect(() => {
    // 传入 API Key 以触发隐私合规设置
    try {
      AMapSdk?.init(process.env.GOOGLE_MAPS_API_KEY ?? '');
    } catch (error) {
      console.warn('Failed to initialize AMap SDK:', error);
    }
  }, []);

  // 认证状态路由保护
  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === 'login';

    if (!isAuthenticated && !inAuthGroup) {
      // 未登录且不在登录页，跳转到登录页
      router.replace('/login');
    } else if (isAuthenticated && inAuthGroup) {
      // 已登录且在登录页，跳转到首页
      router.replace('/');
    }
  }, [isAuthenticated, loading, segments]);

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: Colors.background },
            animation: 'slide_from_right',
          }}
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
