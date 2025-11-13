import type { BrowseRangeProps } from '../../types';
import { categories } from '../../constants';
import { CategoryCard } from './CategoryCard';
import styles from './BrowseRange.module.css';

/**
 * BrowseRange 组件
 * 
 * 显示"Browse The Range"区域，包含三个房间类别卡片
 * 
 * @param {BrowseRangeProps} props - 组件属性
 * @returns {JSX.Element} BrowseRange 组件
 */
export function BrowseRange({ className }: BrowseRangeProps) {
  return (
    <section className={`${styles.browseRange} ${className || ''}`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Browse The Range</h2>
          <p className={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        
        <div className={styles.categoriesGrid}>
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              image={category.image}
              title={category.name}
              alt={`${category.name} room category`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
