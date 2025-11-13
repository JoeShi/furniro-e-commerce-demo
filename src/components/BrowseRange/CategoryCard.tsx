import { memo } from 'react';
import type { CategoryCardProps } from '../../types';
import styles from './BrowseRange.module.css';

/**
 * CategoryCard 组件
 * 
 * 显示单个房间类别卡片，包含图片和类别标签
 * 
 * 使用 React.memo 优化性能
 * 
 * @param {CategoryCardProps} props - 组件属性
 * @returns {JSX.Element} 类别卡片组件
 */
export const CategoryCard = memo(({ image, title, alt }: CategoryCardProps) => {
  const handleClick = () => {
    // Placeholder for future navigation functionality
    console.log(`Navigate to ${title} category`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  };

  return (
    <div 
      className={styles.categoryCard}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`Browse ${title} category`}
    >
      <div className={styles.categoryImageWrapper}>
        <img 
          src={image} 
          alt={alt}
          className={styles.categoryImage}
          loading="lazy"
        />
      </div>
      <h3 className={styles.categoryTitle}>{title}</h3>
    </div>
  );
});

// 设置 displayName 以便在 React DevTools 中识别
CategoryCard.displayName = 'CategoryCard';
