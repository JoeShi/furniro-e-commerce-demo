import { useState, memo } from 'react';
import type { ProductCardProps } from '../../types';
import styles from './ProductCard.module.css';

/**
 * ProductCard 组件
 * 
 * 显示单个产品的卡片，包含图片、名称、描述、价格和交互覆盖层
 * 
 * 使用 React.memo 优化性能，避免不必要的重渲染
 */
export const ProductCard = memo(({
  id,
  image,
  name,
  description,
  price,
  originalPrice,
  label,
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  // 格式化价格显示（印尼盾格式）
  const formatPrice = (amount: number) => {
    return `Rp ${amount.toLocaleString('id-ID')}`;
  };

  return (
    <div
      className={styles.productCard}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-product-id={id}
    >
      {/* 产品图片容器 */}
      <div className={styles.imageContainer}>
        <img 
          src={image} 
          alt={name} 
          className={styles.productImage}
          loading="lazy"
        />
        
        {/* 产品标签（New 或折扣徽章） */}
        {label && (
          <div
            className={`${styles.badge} ${
              label.type === 'new' ? styles.badgeNew : styles.badgeDiscount
            }`}
          >
            {label.type === 'new' ? 'New' : label.value}
          </div>
        )}

        {/* 悬停覆盖层 */}
        {isHovered && (
          <div className={styles.overlay}>
            <button className={styles.addToCartBtn}>Add to cart</button>
            <div className={styles.actions}>
              <button className={styles.actionBtn}>
                <img src="/assets/icons/share-icon.svg" alt="" />
                Share
              </button>
              <button className={styles.actionBtn}>
                <img src="/assets/icons/compare-icon.svg" alt="" />
                Compare
              </button>
              <button className={styles.actionBtn}>
                <img src="/assets/icons/heart-icon.svg" alt="" />
                Like
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 产品信息 */}
      <div className={styles.productInfo}>
        <h3 className={styles.productName}>{name}</h3>
        <p className={styles.productDescription}>{description}</p>
        <div className={styles.priceContainer}>
          <span className={styles.price}>{formatPrice(price)}</span>
          {originalPrice && (
            <span className={styles.originalPrice}>{formatPrice(originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
});

// 设置 displayName 以便在 React DevTools 中识别
ProductCard.displayName = 'ProductCard';
