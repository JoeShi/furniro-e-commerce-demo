import { shareImages } from '../../constants/shareImages';
import type { ShareSetupProps } from '../../types';
import styles from './ShareSetup.module.css';

export function ShareSetup({ className }: ShareSetupProps) {
  const handleImageClick = (imageId: string) => {
    // Placeholder for future functionality (e.g., open lightbox)
    console.log(`Image clicked: ${imageId}`);
  };

  const handleImageKeyDown = (e: React.KeyboardEvent, imageId: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleImageClick(imageId);
    }
  };

  return (
    <section className={`${styles.shareSetup} ${className || ''}`}>
      <div className={styles.header}>
        <p className={styles.title}>Share your setup with</p>
        <h2 className={styles.hashtag}>#FuniroFurniture</h2>
      </div>
      <div className={styles.gallery}>
        {shareImages.map((image) => (
          <div
            key={image.id}
            className={styles.imageWrapper}
            style={{
              width: `${image.width}px`,
              height: `${image.height}px`,
            }}
            onClick={() => handleImageClick(image.id)}
            onKeyDown={(e) => handleImageKeyDown(e, image.id)}
            role="button"
            tabIndex={0}
            aria-label={`View ${image.alt}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              className={styles.image}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
