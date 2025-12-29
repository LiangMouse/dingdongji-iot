import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// 功能卡片数据
const FEATURE_CARDS = [
  {
    id: 'health-check',
    title: '健康自查上报',
    description: '普查所有市民健康状况，针对特定症状，社区将根据情况安排相关服务',
    iconBg: '#4ECDC4',
    iconContent: '✚',
    route: '/health-check',
  },
  {
    id: 'epidemic-report',
    title: '疫情线索上报',
    description: '如发现身边与新冠病毒疫情相关线索，请如实上报详细事件情况',
    iconBg: '#45B7D1',
    iconContent: '❗',
    route: '/epidemic-report',
  },
  {
    id: 'epidemic-map',
    title: '宣城疫情地图',
    description: '本市疫情分布地图',
    iconBg: '#5FB3B3',
    iconContent: '◉',
    route: '/epidemic-report', // 暂时复用 TODO
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* 头部区域 - 蓝色渐变背景 + 图片 */}
      <ImageBackground
        source={require('../assets/图片 3 yiWbCiw@1x_副本.png')}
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

      {/* 内容区域 */}
      <View style={styles.contentContainer}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 功能卡片列表 */}
          {FEATURE_CARDS.map((card) => (
            <TouchableOpacity
              key={card.id}
              style={styles.card}
              activeOpacity={0.9}
              onPress={() => router.push(card.route as never)}
            >
              {/* 右上角蓝色角标 */}
              <View style={styles.cardBadge} />

              {/* 图标 */}
              <View style={[styles.iconContainer, { backgroundColor: card.iconBg }]}>
                <Text style={styles.iconText}>{card.iconContent}</Text>
              </View>

              {/* 文字内容 */}
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>{card.title}</Text>
                <Text style={styles.cardDesc} numberOfLines={2}>
                  {card.description}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 底部 Tab 导航 */}
      <View style={[styles.tabBar, { paddingBottom: insets.bottom || 16 }]}>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIconActive}>🏠</Text>
          <Text style={styles.tabLabelActive}>首页</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Text style={styles.tabIcon}>👤</Text>
          <Text style={styles.tabLabel}>我的</Text>
        </TouchableOpacity>
      </View>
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
    height: 220,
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
  // 内容区域
  contentContainer: {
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
    padding: 16,
    paddingTop: 24,
  },
  // 功能卡片
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  cardBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 20,
    height: 20,
    backgroundColor: Colors.primary,
    borderBottomLeftRadius: 12,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  iconText: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  cardContent: {
    flex: 1,
    paddingRight: 16,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 6,
  },
  cardDesc: {
    fontSize: 13,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  // 底部 Tab 导航
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.cardBackground,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: Colors.border,
    paddingTop: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    fontSize: 22,
    marginBottom: 2,
    opacity: 0.5,
  },
  tabIconActive: {
    fontSize: 22,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 11,
    color: Colors.textTertiary,
  },
  tabLabelActive: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: '500',
  },
});
