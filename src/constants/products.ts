import type { Product } from '../types';

/**
 * 产品数据
 * 
 * 这是着陆页展示的产品列表
 * 图片路径将在后续任务中从 Figma 下载后更新
 */
export const products: Product[] = [
  {
    id: '1',
    name: 'Syltherine',
    description: 'Stylish cafe chair',
    price: 2500000,
    originalPrice: 3500000,
    image: '/assets/images/image-1.png',
    label: { type: 'discount', value: '-30%' }
  },
  {
    id: '2',
    name: 'Leviosa',
    description: 'Stylish cafe chair',
    price: 2500000,
    image: '/assets/images/image-2.png',
  },
  {
    id: '3',
    name: 'Lolito',
    description: 'Luxury big sofa',
    price: 7000000,
    originalPrice: 14000000,
    image: '/assets/images/image-3.png',
    label: { type: 'discount', value: '-50%' }
  },
  {
    id: '4',
    name: 'Respira',
    description: 'Outdoor bar table and stool',
    price: 500000,
    image: '/assets/images/product-respira.png',
    label: { type: 'new' }
  },
  {
    id: '5',
    name: 'Grifo',
    description: 'Night lamp',
    price: 1500000,
    image: '/assets/images/image-7.png',
  },
  {
    id: '6',
    name: 'Muggo',
    description: 'Small mug',
    price: 150000,
    image: '/assets/images/product-muggo.png',
    label: { type: 'new' }
  },
  {
    id: '7',
    name: 'Pingky',
    description: 'Cute bed set',
    price: 7000000,
    originalPrice: 14000000,
    image: '/assets/images/product-pingky.png',
    label: { type: 'discount', value: '-50%' }
  },
  {
    id: '8',
    name: 'Potty',
    description: 'Minimalist flower pot',
    price: 500000,
    image: '/assets/images/product-potty.png',
    label: { type: 'new' }
  },
];
