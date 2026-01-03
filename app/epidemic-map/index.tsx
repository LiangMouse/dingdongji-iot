import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { WebView } from 'react-native-webview';
import { HTML_TEMPLATE } from './webview_template';
import { Colors } from '../../constants/Colors';
import { generateMockEpidemicData, getEpidemicStats, XUANCHENG_DISTRICTS } from './mockEpidemicData';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AMapSdk } from 'react-native-amap3d';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

/**
 * 宣城市中心坐标 (宣州区)
 */
const XUANCHENG_CENTER = {
  latitude: 30.9405,
  longitude: 118.7589,
};

import Constants from 'expo-constants';

// ... (imports)

export default function EpidemicMapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [points, setPoints] = useState(generateMockEpidemicData());
  const [showHeatMap, setShowHeatMap] = useState(true);
  const [updateTime, setUpdateTime] = useState(new Date().toLocaleString());

  const stats = useMemo(() => getEpidemicStats(points), [points]);

  const isExpoGo = Constants.appOwnership === 'expo';

  const handleRefresh = () => {
    setPoints(generateMockEpidemicData());
    setUpdateTime(new Date().toLocaleString());
  };

  if (Platform.OS === 'web') {
    // ... (web check code)
  }

  return (
    <View style={styles.container}>
      {/* 顶部标题栏 */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>宣城疫情分布热力图</Text>
        <TouchableOpacity onPress={handleRefresh} style={styles.refreshButton}>
          <Text style={styles.refreshIcon}>🔄</Text>
        </TouchableOpacity>
      </View>

      {/* 地图区域 */}
      <WebView
        style={styles.map}
        originWhitelist={['*']}
        source={{
          html: HTML_TEMPLATE.replace(
            process.env.EXPO_PUBLIC_AMAP_KEY || '',
            process.env.EXPO_PUBLIC_AMAP_KEY_B || '',
          ),
        }}
        onMessage={(event) => {
          // Handle messages from WebView if needed (e.g. LOADED)
          try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.type === 'LOADED') {
              // Initial data load
              // console.log('WebView Loaded');
            }
          } catch (e) {
            // ignore
          }
        }}
        injectedJavaScript={`
          // Inject data mechanism. In real-world, we might use postMessage
          // But here we can also just use a global variable or listen for messages
          true;
        `}
        ref={(webview) => {
          if (webview && points) {
            // Post message to update data whenever points change
            // We need to wait for load, but repeated calls are safe if handled in JS
            setTimeout(() => {
              webview.postMessage(JSON.stringify({
                type: 'UPDATE_DATA',
                payload: points
              }));
            }, 1000); // Simple delay to ensure load, can be optimized with onLoadEnd
          }
        }}
      />

      {/* 疫情统计卡片 */}

      {/* 疫情统计卡片 */}
      <View style={[styles.statsContainer, { bottom: insets.bottom + 20 }]}>
        <View style={styles.statsCard}>
          <View style={styles.statsHeader}>
            <Text style={styles.statsTitle}>宣城市疫情实时统计</Text>
            <Text style={styles.updateTime}>更新时间: {updateTime}</Text>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statsItem}>
              <Text style={[styles.statsValue, { color: Colors.error }]}>{stats.confirmed}</Text>
              <Text style={styles.statsLabel}>确诊病例</Text>
            </View>
            <View style={styles.statsItem}>
              <Text style={[styles.statsValue, { color: Colors.epidemicOrange }]}>{stats.suspected}</Text>
              <Text style={styles.statsLabel}>疑似病例</Text>
            </View>
            <View style={styles.statsItem}>
              <Text style={[styles.statsValue, { color: Colors.warning }]}>{stats.close_contact}</Text>
              <Text style={styles.statsLabel}>密接人员</Text>
            </View>
            <View style={styles.statsItem}>
              <Text style={[styles.statsValue, { color: Colors.primary }]}>{stats.total}</Text>
              <Text style={styles.statsLabel}>累计线索</Text>
            </View>
          </View>
        </View>

        {/* 控制按钮组 */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.controlBtn}
            onPress={() => setShowHeatMap(!showHeatMap)}
          >
            <Text style={styles.controlBtnText}>{showHeatMap ? '隐藏热力' : '显示热力'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    fontSize: 32,
    color: Colors.textPrimary,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  refreshButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  refreshIcon: {
    fontSize: 20,
  },
  map: {
    flex: 1,
  },
  statsContainer: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 10,
  },
  statsCard: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.divider,
    paddingBottom: 10,
  },
  statsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
  },
  updateTime: {
    fontSize: 11,
    color: Colors.textTertiary,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statsItem: {
    alignItems: 'center',
  },
  statsValue: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  statsLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  controlBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    borderBottomColor: Colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  controlBtnText: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '500',
  },
});
