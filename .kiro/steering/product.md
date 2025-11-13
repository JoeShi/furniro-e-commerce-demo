# Product Overview

Furniro is a modern e-commerce application for furniture shopping built with React, TypeScript, and Vite.

## Purpose

Build a modern, performant e-commerce platform for browsing and purchasing furniture products with a focus on visual appeal and user experience.

## Current Implementation Status

### Landing Page (Completed)

The landing page is fully implemented with the following sections:

1. **Header** - Navigation bar with logo, menu links, and action icons (search, wishlist, cart, user)
2. **Hero** - Main banner section with promotional content
3. **Browse Range** - Category browsing section showcasing furniture categories
4. **Products** - Product listing grid with 8 featured products including:
   - Product cards with images, names, descriptions, and prices
   - Discount labels and "New" badges
   - Hover effects for interactivity
5. **Inspiration** - Room inspiration carousel showcasing styled spaces
6. **Share Setup** - Gallery section with furniture arrangement examples
7. **Footer** - Site footer with links, contact info, and newsletter signup

### Shop Page (Completed)

The shop page is fully implemented with comprehensive product browsing capabilities:

1. **PageBanner** - Page header with title, breadcrumb navigation, and background image
2. **FilterBar** - Control bar with:
   - Filter toggle button
   - View mode switcher (grid/list)
   - Results counter showing current range
   - Products per page selector (16, 24, 32)
   - Sort dropdown (default, price, name)
3. **ProductGrid** - Responsive product grid with:
   - 4-column layout (desktop)
   - Responsive breakpoints (3/2/1 columns)
   - Grid and list view modes
   - Reuses ProductCard component
4. **Pagination** - Page navigation with:
   - Numbered page buttons
   - Next button
   - Current page highlighting
   - Disabled state for last page
5. **FeatureSection** - Service highlights with 4 feature cards:
   - High Quality
   - Warranty Protection
   - Free Shipping
   - 24/7 Support
6. **FilterPanel** - Slide-out panel with:
   - Category filters
   - Price range filters
   - Apply/clear functionality

### Contact Page (Completed)

The contact page is fully implemented with all contact functionality:

1. **PageBanner** - Page header with:
   - Background image with blur effect
   - Logo icon above title
   - "Contact" title
   - Breadcrumb navigation (Home > Contact)
2. **Title Section** - Main heading with:
   - "Get In Touch With Us" title
   - Descriptive subtitle text
3. **ContactInfo** - Contact information panel displaying:
   - Address with location icon (236 5th SE Avenue, New York NY10000, United States)
   - Phone numbers with phone icon (Mobile and Hotline)
   - Working hours with clock icon (Monday-Friday and Saturday-Sunday schedules)
4. **ContactForm** - Interactive contact form with:
   - Name field (required, min 2 characters)
   - Email field (required, email format validation)
   - Subject field (optional)
   - Message field (required, min 10 characters, textarea)
   - Submit button (gold #B88E2F)
   - Client-side validation with error messages
   - Success message display (auto-dismiss after 5 seconds)
   - Form reset after successful submission
5. **ContactContent** - Container with responsive layout:
   - Two-column layout on desktop (ContactInfo 393px, ContactForm 635px)
   - Stacked layout on tablet
   - Single column on mobile
6. **FeatureSection** - Reused service highlights component
7. **Accessibility Features**:
   - ARIA labels and attributes (aria-required, aria-invalid, aria-describedby)
   - aria-live regions for error and success messages
   - Proper form labels with htmlFor attributes
   - Keyboard navigation support
   - WCAG AA color contrast compliance

### Routing

The application uses hash-based routing with the following routes:
- `#home` or `/` - Landing Page
- `#shop` - Shop Page
- `#contact` - Contact Page
- Navigation links in Header and Footer support all routes

### Product Data

The application displays products with:
- Product images (sourced from Figma)
- Names and descriptions
- Pricing (including original prices for discounted items)
- Labels (discount percentages or "New" badges)
- Currently showing 32 products (extended from base 8 for pagination demo)

### Contact Data

Contact information is stored in `src/constants/contact.ts`:
- Business address
- Phone numbers (Mobile and Hotline)
- Working hours (Weekday and Weekend schedules)
- Icon URLs from Figma assets

### Testing

All components have comprehensive test coverage using Vitest and React Testing Library, including:
- Unit tests for all components (ContactInfo, ContactForm, ContactContent, etc.)
- Integration tests for page-level components (ContactPage)
- Interaction tests for user events (form submission, validation)
- Form validation tests (required fields, email format, error clearing)
- Responsive layout tests
- Accessibility tests

## Design System

The application follows a design system with:
- Consistent color palette (primary gold #B88E2F, backgrounds #F9F1E7, #FAF3EA)
- Typography hierarchy (Poppins font family with multiple weights)
- Spacing and layout patterns
- Interactive states (hover, active, disabled)
- Responsive design with mobile-first approach
- CSS Modules for component-scoped styling

## Asset Management

Assets are managed through a Figma integration with a download script that fetches images and icons from the design files. Assets are stored in `public/assets/` directory.

## Implementation Notes

### Form Validation Best Practices
- Use `noValidate` attribute on forms to disable browser's default HTML5 validation
- Implement custom client-side validation for better UX
- Clear errors when user starts typing in a field
- Display error messages below respective input fields
- Use ARIA attributes for accessibility (aria-invalid, aria-describedby, aria-live)

### Icon Display Issues
- When using SVG icons, ensure proper CSS styling:
  - Set both `width` and `height` (not just `width: 100%; height: auto`)
  - Use `object-fit: contain` to maintain aspect ratio
  - Use `align-items: center` in flex containers for proper alignment
- SVG icons from Figma should be loaded via localhost:3845 asset server

### PageBanner Component Enhancement
- PageBanner component supports optional logo display via `logo` prop
- Logo appears above the title when provided
- Maintains backward compatibility with existing Shop page usage

### Responsive Design Patterns
- Desktop (≥1024px): Two-column layout for contact info and form
- Tablet (768px-1023px): Stacked layout with full width
- Mobile (<768px): Single column with adjusted padding
- Use CSS Modules for component-scoped styling
- Follow mobile-first approach with media queries

### Type Safety
- All form data, errors, and status use TypeScript interfaces
- Centralized type definitions in `src/types/index.ts`
- Use `as const` for constant objects to ensure immutability
