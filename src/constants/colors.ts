/**
 * 设计令牌 - 颜色常量
 * 
 * 这些颜色值来自 Figma 设计稿，用于保持整个应用的视觉一致性
 */
export const colors = {
  // 主品牌色
  primary: '#B88E2F',
  
  // 字体颜色
  fontColor: '#333333',
  fontColor1: '#666666',
  
  // 背景色
  lightBg: '#F4F5F7',
  creamBg: '#FFF3E3',
  inspirationBg: '#FCF8F3',
  white: '#FFFFFF',
  
  // 灰度色
  gray1: '#3A3A3A',
  gray2: '#616161',
  gray3: '#898989',
  gray4: '#B0B0B0',
  gray5: '#D8D8D8',
  
  // 强调色
  redAccent: '#E97171',
  greenAccent: '#2EC1AC',
} as const;

/**
 * 颜色类型
 */
export type ColorKey = keyof typeof colors;
