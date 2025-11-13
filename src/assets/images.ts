/**
 * Image Assets Index
 * 
 * This file provides centralized access to all image assets downloaded from Figma.
 * Import images from this file to use them in components.
 * 
 * @example
 * import { heroBackground, productImages } from '@/assets/images';
 */

// Hero Section
export const heroBackground = '/assets/images/hero-bg.png';

// Logo
export const meubelHouseLogo = '/assets/images/meubel-house-logo.png';

// Product Images
export const productImages = {
  image1: '/assets/images/image-1.png',
  image2: '/assets/images/image-2.png',
  image3: '/assets/images/image-3.png',
  image4: '/assets/images/image-4.png',
  image6: '/assets/images/image-6.png',
  image7: '/assets/images/image-7.png',
  image8: '/assets/images/image-8.png',
  image10: '/assets/images/image-10.png',
  respira: '/assets/images/product-respira.png',
  muggo: '/assets/images/product-muggo.png',
  pingky: '/assets/images/product-pingky.png',
  potty: '/assets/images/product-potty.png',
};

// Browse Range / Category Images
export const categoryImages = {
  dining: '/assets/images/image-106.png',
  living: '/assets/images/image-100.png',
  bedroom: '/assets/images/image-101.png',
  // Additional category images
  image77: '/assets/images/image-77.png',
  image82: '/assets/images/image-82.png',
  image84: '/assets/images/image-84.png',
  image99: '/assets/images/image-99.png',
};

// Inspiration Section
export const inspirationImages = {
  inspiration1: '/assets/images/inspiration-1.png',
  inspiration2: '/assets/images/inspiration-2.png',
  inspiration3: '/assets/images/inspiration-3.png',
};

// Share Setup Section
export const shareImages = {
  share1: '/assets/images/share-1.png',
  share2: '/assets/images/share-2.png',
  share3: '/assets/images/share-3.png',
  share4: '/assets/images/share-4.png',
  share5: '/assets/images/share-5.png',
  share6: '/assets/images/share-6.png',
  share7: '/assets/images/share-7.png',
  share8: '/assets/images/share-8.png',
  share9: '/assets/images/share-9.png',
};

// Shop Page
export const shopBannerBackground = '/assets/images/shop-banner-bg.png';

// Icons
export const icons = {
  // Navigation Icons
  account: '/assets/icons/account-icon.svg',
  search: '/assets/icons/search-icon.svg',
  heart: '/assets/icons/heart-icon.svg',
  cart: '/assets/icons/cart-icon.svg',
  
  // Product Card Icons
  share: '/assets/icons/share-icon.svg',
  compare: '/assets/icons/compare-icon.svg',
  heartVector: '/assets/icons/heart-vector.svg',
  
  // Badges
  discountBadge: '/assets/icons/discount-badge.svg',
  newBadge: '/assets/icons/new-badge.svg',
  
  // Arrows
  arrowRight16: '/assets/icons/arrow-right-16.svg',
  arrowRight24: '/assets/icons/arrow-right-24.svg',
  
  // Carousel
  carouselIndicator: '/assets/icons/carousel-indicator.svg',
  ellipse4: '/assets/icons/ellipse-4.svg',
  
  // Decorative
  vector1: '/assets/icons/vector-1.svg',
  line2: '/assets/icons/line-2.svg',
  line3: '/assets/icons/line-3.svg',
  line4: '/assets/icons/line-4.svg',
  
  // Masks (for complex image compositions)
  image9Mask: '/assets/icons/image-9-mask.svg',
  image76Mask: '/assets/icons/image-76-mask.svg',
  image81Mask: '/assets/icons/image-81-mask.svg',
  image83Mask: '/assets/icons/image-83-mask.svg',
  
  // Shop Page Icons
  arrowDownAlt2: '/assets/icons/arrow-down-alt2.svg',
  filter: '/assets/icons/filter-icon.svg',
  listView: '/assets/icons/list-view-icon.svg',
  gridView: '/assets/icons/grid-view-icon.svg',
  trophy: '/assets/icons/trophy-icon.svg',
  guarantee: '/assets/icons/guarantee-icon.svg',
  shipping: '/assets/icons/shipping-icon.svg',
  customerSupport: '/assets/icons/customer-support-icon.svg',
};

// Export all assets as a single object for convenience
export const assets = {
  heroBackground,
  meubelHouseLogo,
  productImages,
  categoryImages,
  inspirationImages,
  shareImages,
  shopBannerBackground,
  icons,
};

export default assets;
