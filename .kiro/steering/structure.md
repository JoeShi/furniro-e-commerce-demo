# Project Structure

## Directory Organization

```
furniro-e-commerce/
├── src/                           # Application source code
│   ├── assets/                   # Static assets (images, icons)
│   │   └── images.ts            # Image asset exports
│   ├── components/               # React components (feature-based)
│   │   ├── Header/              # Navigation header (shared)
│   │   ├── Hero/                # Hero banner section (landing page)
│   │   ├── BrowseRange/         # Category browsing section (landing page)
│   │   ├── Products/            # Product listing section (landing page)
│   │   ├── Inspiration/         # Room inspiration carousel (landing page)
│   │   ├── ShareSetup/          # Gallery/share section (landing page)
│   │   ├── PageBanner/          # Page header with breadcrumbs (shop page)
│   │   ├── FilterBar/           # Filter and sort controls (shop page)
│   │   ├── FilterPanel/         # Slide-out filter panel (shop page)
│   │   ├── ProductGrid/         # Product grid/list display (shop page)
│   │   ├── Pagination/          # Page navigation (shop page)
│   │   ├── FeatureSection/      # Service features section (shop page)
│   │   ├── FeatureCard/         # Individual feature card (shop page)
│   │   └── Footer/              # Site footer (shared)
│   ├── constants/                # Application constants
│   │   ├── products.ts          # Product data
│   │   └── features.ts          # Feature/service data
│   ├── pages/                    # Page-level components
│   │   ├── LandingPage.tsx      # Main landing page
│   │   └── ShopPage.tsx         # Shop/product browsing page
│   ├── test/                     # Test setup and utilities
│   │   └── setup.ts             # Vitest setup file
│   ├── types/                    # TypeScript type definitions
│   │   └── index.ts             # Shared types (Product, SortOption, ViewMode, FilterOptions, etc.)
│   ├── App.tsx                   # Root application component
│   ├── App.css                   # App component styles
│   ├── main.tsx                  # Application entry point
│   └── index.css                 # Global styles
├── public/                       # Public static assets served as-is
│   └── assets/                   # Downloaded Figma assets
│       ├── icons/               # Icon assets
│       └── images/              # Image assets
├── scripts/                      # Build and utility scripts
│   └── download-figma-assets.js # Figma asset downloader
├── dist/                         # Production build output (generated)
├── node_modules/                 # Dependencies (generated)
└── index.html                    # HTML entry point
```

## Component Structure

Each component follows a consistent pattern:
- `ComponentName.tsx` - Main component file
- `ComponentName.module.css` - CSS modules for styling
- `ComponentName.test.tsx` - Vitest unit tests
- `index.ts` - Barrel export

## File Conventions

- **Components**: Use `.tsx` extension for React components
- **Styles**: CSS Modules (`.module.css`) for component-scoped styles
- **Tests**: Co-located `.test.tsx` files with Vitest and Testing Library
- **Types**: Centralized in `src/types/index.ts` with JSDoc comments
- **Entry Point**: `src/main.tsx` renders the root component into `#root` div
- **Assets**: Import assets directly in components (Vite handles bundling)

## Code Organization

- React components use function syntax with hooks
- StrictMode is enabled in the root render
- TypeScript strict mode is enforced
- ES modules are used throughout (`type: "module"` in package.json)
- CSS Modules for scoped styling with BEM-like naming
- Comprehensive test coverage with Vitest
- State management using React hooks (useState, useMemo, useCallback)
- Component composition and prop drilling for data flow

## Routing

The application uses a simple hash-based routing approach:
- `App.tsx` manages page state using URL hash (`#home`, `#shop`)
- Hash changes trigger page navigation via `hashchange` event
- Routes:
  - `/` or `#home` → LandingPage
  - `#shop` → ShopPage
- Future enhancement: Migrate to React Router for proper URL-based navigation with history API

## Build Output

- Development: Served from memory by Vite dev server
- Production: Built to `dist/` directory (ignored by git)
