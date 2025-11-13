# Figma Assets

This directory contains all image and icon assets downloaded from the Figma design for the Furniro landing page.

## Directory Structure

```
assets/
├── images/          # PNG/JPG images
│   ├── hero-bg.png
│   ├── meubel-house-logo.png
│   ├── product-*.png
│   ├── inspiration-*.png
│   ├── share-*.png
│   └── image-*.png
└── icons/           # SVG icons and graphics
    ├── *-icon.svg
    ├── *-badge.svg
    ├── arrow-*.svg
    └── *.svg
```

## Asset Categories

### Hero Section
- `hero-bg.png` - Main hero background image (scandinavian interior)
- `meubel-house-logo.png` - Furniro brand logo

### Product Images
Product card images for the "Our Products" section:
- `image-1.png` through `image-10.png` - Various product images
- `product-respira.png` - Respira outdoor bar table
- `product-muggo.png` - Muggo small mug
- `product-pingky.png` - Pingky cute bed set
- `product-potty.png` - Potty minimalist flower pot

### Category Images (Browse The Range)
Images for the three main categories:
- `image-106.png` - Dining category
- `image-100.png` - Living category
- `image-101.png` - Bedroom category
- Additional supporting images: `image-77.png`, `image-82.png`, `image-84.png`, `image-99.png`

### Inspiration Section
Carousel images for room inspiration:
- `inspiration-1.png` - First carousel slide
- `inspiration-2.png` - Second carousel slide
- `inspiration-3.png` - Third carousel slide

### Share Setup Section
User-generated content images for the masonry gallery:
- `share-1.png` through `share-9.png` - Gallery images in various sizes

### Icons

#### Navigation Icons
- `account-icon.svg` - User account icon
- `search-icon.svg` - Search icon
- `heart-icon.svg` - Wishlist/favorite icon
- `cart-icon.svg` - Shopping cart icon

#### Product Card Icons
- `share-icon.svg` - Share button icon
- `compare-icon.svg` - Compare button icon
- `heart-vector.svg` - Like button heart icon

#### Badges
- `discount-badge.svg` - Circular discount badge background
- `new-badge.svg` - Circular "New" badge background

#### Navigation & UI
- `arrow-right-16.svg` - 16px right arrow
- `arrow-right-24.svg` - 24px right arrow
- `carousel-indicator.svg` - Carousel pagination indicator
- `ellipse-4.svg` - Decorative ellipse

#### Decorative Elements
- `vector-1.svg` - Decorative vector line
- `line-2.svg`, `line-3.svg`, `line-4.svg` - Footer separator lines

#### Image Masks
SVG masks for complex image compositions:
- `image-9-mask.svg`
- `image-76-mask.svg`
- `image-81-mask.svg`
- `image-83-mask.svg`

## Usage

### In React Components

Import assets using the centralized index file:

```typescript
import { heroBackground, productImages, icons } from '@/assets/images';

// Use in JSX
<img src={heroBackground} alt="Hero background" />
<img src={productImages.respira} alt="Respira product" />
<img src={icons.cart} alt="Shopping cart" />
```

### Direct Path Usage

Assets can also be referenced directly using their public path:

```typescript
<img src="/assets/images/hero-bg.png" alt="Hero" />
<img src="/assets/icons/cart-icon.svg" alt="Cart" />
```

## Asset Naming Convention

- **Images**: Descriptive names based on content or usage
  - `hero-bg.png` - Hero background
  - `product-[name].png` - Product images
  - `inspiration-[number].png` - Inspiration carousel images
  - `share-[number].png` - Share gallery images
  - `image-[number].png` - Generic images from Figma

- **Icons**: Descriptive names with type suffix
  - `[name]-icon.svg` - UI icons
  - `[name]-badge.svg` - Badge backgrounds
  - `arrow-[direction]-[size].svg` - Arrow icons
  - `[name]-mask.svg` - SVG masks

## Source

All assets were downloaded from the Figma design via the Figma MCP localhost server on November 11, 2025.

Original Figma node: `117:336` (Home frame)

## Optimization Notes

- PNG images are optimized for web use
- SVG icons maintain vector quality for scalability
- All assets are served from the `/public` directory for optimal Vite handling
- Consider implementing lazy loading for images below the fold
- Use responsive image techniques (srcset) for different screen sizes

## Maintenance

To re-download assets from Figma:
```bash
node scripts/download-figma-assets.js
```

This will fetch the latest assets from the Figma MCP server and update the files in this directory.
