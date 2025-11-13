/**
 * Hero Component
 * 
 * Displays the main banner section with background image, title, description,
 * and call-to-action button.
 * 
 * Requirements: 1.1, 1.2, 1.3, 1.4, 1.5
 */

import { heroBackground } from '../../assets/images';
import styles from './Hero.module.css';

export interface HeroProps {
  className?: string;
}

/**
 * Hero section component
 * 
 * @param {HeroProps} props - Component properties
 * @returns {JSX.Element} Hero section
 */
export const Hero = ({ className }: HeroProps) => {
  return (
    <section 
      className={`${styles.hero} ${className || ''}`}
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      <div className={styles.contentOverlay}>
        <div className={styles.badge}>New Arrival</div>
        <h1 className={styles.title}>Discover Our New Collection</h1>
        <p className={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
        </p>
        <button className={styles.ctaButton}>BUY Now</button>
      </div>
    </section>
  );
};

export default Hero;
