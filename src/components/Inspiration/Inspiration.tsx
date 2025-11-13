import { useState } from 'react';
import type { InspirationProps } from '../../types';
import { inspirationRooms } from '../../constants';
import styles from './Inspiration.module.css';

/**
 * Inspiration 组件
 * 
 * 显示"50+ Beautiful rooms inspiration"区域，包含轮播图片展示
 * 
 * @param {InspirationProps} props - 组件属性
 * @returns {JSX.Element} Inspiration 组件
 */
export function Inspiration({ className }: InspirationProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handlePrevious = () => {
    setCurrentSlide((prev) => 
      prev === 0 ? inspirationRooms.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentSlide((prev) => 
      prev === inspirationRooms.length - 1 ? 0 : prev + 1
    );
  };

  const handleIndicatorClick = (index: number) => {
    setCurrentSlide(index);
  };

  const currentRoom = inspirationRooms[currentSlide];

  return (
    <section className={`${styles.inspiration} ${className || ''}`}>
      <div className={styles.content}>
        <div className={styles.textContent}>
          <h2 className={styles.title}>50+ Beautiful rooms inspiration</h2>
          <p className={styles.description}>
            Our designer already made a lot of beautiful prototipe of rooms that inspire you
          </p>
          <button className={styles.exploreButton}>
            Explore More
          </button>
        </div>

        <div className={styles.carouselContainer}>
          <div className={styles.carousel}>
            <div className={styles.mainSlide}>
              <img 
                src={currentRoom.image} 
                alt={`${currentRoom.roomType} - ${currentRoom.title}`}
                className={styles.slideImage}
                loading="lazy"
              />
              <div className={styles.roomInfo}>
                <div className={styles.roomDetails}>
                  <span className={styles.roomType}>{currentRoom.roomType}</span>
                  <h3 className={styles.roomTitle}>{currentRoom.title}</h3>
                </div>
                <button className={styles.arrowButton} aria-label="View room details">
                  <img src="/assets/icons/arrow-right-24.svg" alt="" />
                </button>
              </div>
            </div>

            <button 
              className={`${styles.navButton} ${styles.prevButton}`}
              onClick={handlePrevious}
              aria-label="Previous slide"
            >
              <img src="/assets/icons/arrow-right-24.svg" alt="" />
            </button>

            <button 
              className={`${styles.navButton} ${styles.nextButton}`}
              onClick={handleNext}
              aria-label="Next slide"
            >
              <img src="/assets/icons/arrow-right-24.svg" alt="" />
            </button>
          </div>

          <div className={styles.indicators}>
            {inspirationRooms.map((_, index) => (
              <button
                key={index}
                className={`${styles.indicator} ${index === currentSlide ? styles.active : ''}`}
                onClick={() => handleIndicatorClick(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentSlide ? 'true' : 'false'}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
