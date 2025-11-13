import type { FeatureCardProps } from '../../types';
import styles from './FeatureCard.module.css';

/**
 * FeatureCard 组件
 * 
 * 显示单个服务特性（图标、标题、描述）
 */
export const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className={styles.featureCard}>
      <img src={icon} alt={title} className={styles.icon} />
      <div className={styles.text}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
};
