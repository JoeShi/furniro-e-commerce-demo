import type { Category } from '../types';

/**
 * 房间类别数据
 * 
 * 用于 BrowseRange 组件展示的三个主要类别
 * 图片路径将在后续任务中从 Figma 下载后更新
 */
export const categories: Category[] = [
  {
    id: 'dining',
    name: 'Dining',
    image: '/assets/images/image-106.png',
  },
  {
    id: 'living',
    name: 'Living',
    image: '/assets/images/image-100.png',
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    image: '/assets/images/image-101.png',
  },
];
