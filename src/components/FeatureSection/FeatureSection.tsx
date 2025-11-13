import type { FeatureSectionProps } from '../../types';
import { features } from '../../constants/features';
import { FeatureCard } from '../FeatureCard';
import styles from './FeatureSection.module.css';

/**
 * FeatureSection 组件
 * 
 * 展示四个关键服务特性
 */
export const FeatureSection = ({ className }: FeatureSectionProps) => {
  return (
    <section className={`${styles.featureSection} ${className || ''}`}>
      <div className={styles.container}>
        {features.map((feature, index) => (
          <FeatureCard
            key={index}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
    </section>
  );
};
