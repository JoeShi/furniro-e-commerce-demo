import type { ProductsProps } from '../../types';
import { products } from '../../constants/products';
import { ProductCard } from './ProductCard';
import styles from './Products.module.css';

/**
 * Products 组件
 * 
 * 显示产品网格和"Show More"按钮
 */
export const Products = ({ className }: ProductsProps) => {
  return (
    <section className={`${styles.products} ${className || ''}`}>
      <div className={styles.container}>
        {/* 标题 */}
        <h2 className={styles.title}>Our Products</h2>

        {/* 产品网格 */}
        <div className={styles.productGrid}>
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Show More 按钮 */}
        <div className={styles.showMoreContainer}>
          <button className={styles.showMoreBtn}>Show More</button>
        </div>
      </div>
    </section>
  );
};
