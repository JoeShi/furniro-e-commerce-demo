import type { InspirationRoom } from '../types';

/**
 * 灵感房间数据
 * 
 * 用于 Inspiration 组件的轮播展示
 * 图片路径将在后续任务中从 Figma 下载后更新
 */
export const inspirationRooms: InspirationRoom[] = [
  {
    id: '1',
    image: '/assets/images/inspiration-1.png',
    roomType: 'Bed Room',
    title: 'Inner Peace',
  },
  {
    id: '2',
    image: '/assets/images/inspiration-2.png',
    roomType: 'Living Room',
    title: 'Comfort Zone',
  },
  {
    id: '3',
    image: '/assets/images/inspiration-3.png',
    roomType: 'Dining Room',
    title: 'Family Time',
  },
];
