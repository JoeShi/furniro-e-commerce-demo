import type { ProductGridProps } from '../../types';
import { ProductCard } from '../Products/ProductCard';
import styles from './ProductGrid.module.css';

/**
 * ProductGrid 组件
 * 
 * 以网格或列表形式展示产品卡片
 */
export const ProductGrid = ({ products, viewMode, className }: ProductGridProps) => {
  return (
    <div className={`${styles.productGrid} ${styles[viewMode]} ${className || ''}`}>
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  );
};
