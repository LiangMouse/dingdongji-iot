export const Colors = {
  // 主色调 - 蓝色系
  primary: '#1890FF',
  primaryLight: '#40A9FF',
  primaryDark: '#096DD9',

  // 背景色
  background: '#F5F7FA',
  cardBackground: '#FFFFFF',

  // 文字颜色
  textPrimary: '#333333',
  textSecondary: '#666666',
  textTertiary: '#999999',
  textPlaceholder: '#BFBFBF',

  // 功能色
  success: '#52C41A',
  warning: '#FAAD14',
  error: '#FF4D4F',
  info: '#1890FF',

  // 边框和分割线
  border: '#E8E8E8',
  divider: '#F0F0F0',

  // 特殊色彩 - 基于设计稿
  healthGreen: '#52C41A',
  epidemicRed: '#FF4D4F',
  epidemicOrange: '#FA8C16',

  // 渐变色起止点
  gradientStart: '#1890FF',
  gradientEnd: '#40A9FF',
} as const;

export type ColorKey = keyof typeof Colors;
