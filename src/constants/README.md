# Constants and Design Tokens

This directory contains all constant values and design tokens used throughout the application.

## Files

### colors.ts
Design tokens for colors based on the Figma design. All color values should be imported from this file to maintain consistency.

**Usage:**
```typescript
import { colors } from '../constants/colors';

const buttonStyle = {
  backgroundColor: colors.primary,
  color: colors.white,
};
```

### products.ts
Product data for the landing page "Our Products" section. Contains 8 featured products with pricing, images, and labels.

### categories.ts
Room category data for the "Browse The Range" section. Contains 3 categories: Dining, Living, and Bedroom.

### inspiration.ts
Inspiration room data for the carousel section. Contains room images with titles and types.

## Design Tokens

### Color Palette

- **Primary Brand Color**: `#B88E2F` - Used for buttons, accents, and brand elements
- **Font Colors**: `#333333` (primary), `#666666` (secondary)
- **Background Colors**: 
  - Light: `#F4F5F7`
  - Cream: `#FFF3E3` (Hero section)
  - Inspiration: `#FCF8F3` (Inspiration section)
- **Gray Scale**: 5 levels from `#3A3A3A` to `#D8D8D8`
- **Accent Colors**: Red `#E97171`, Green `#2EC1AC`

### Typography

Fonts are loaded from Google Fonts:
- **Poppins**: Primary font (400, 500, 600, 700)
- **Montserrat**: Secondary font (700)

### Spacing

Follow consistent spacing patterns:
- Small: 8px
- Medium: 16px
- Large: 24px
- XLarge: 32px
- XXLarge: 48px

### Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: ≥ 1024px
