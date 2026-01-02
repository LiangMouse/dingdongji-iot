import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import { AMapSdk } from 'react-native-amap3d';
import { useEffect } from 'react';

export default function RootLayout() {
  // 在应用启动时初始化高德地图SDK（设置隐私合规）
  useEffect(() => {
    // 传入 API Key 以触发隐私合规设置
    AMapSdk.init('b60183008f1eaa6b14601bea91427392');
  }, []);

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
