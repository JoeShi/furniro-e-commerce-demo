# Project Structure

## Directory Organization

```
furniro-e-commerce/
├── src/                           # Application source code
│   ├── assets/                   # Static assets (images, icons)
│   │   └── images.ts            # Image asset exports
│   ├── components/               # React components (feature-based)
│   │   ├── Header/              # Navigation header
│   │   ├── Hero/                # Hero banner section
│   │   ├── BrowseRange/         # Category browsing section
│   │   ├── Products/            # Product listing section
│   │   ├── Inspiration/         # Room inspiration carousel
│   │   ├── ShareSetup/          # Gallery/share section
│   │   └── Footer/              # Site footer
│   ├── constants/                # Application constants
│   │   └── products.ts          # Product data
│   ├── pages/                    # Page-level components
│   │   └── LandingPage.tsx      # Main landing page
│   ├── test/                     # Test setup and utilities
│   │   └── setup.ts             # Vitest setup file
│   ├── types/                    # TypeScript type definitions
│   │   └── index.ts             # Shared types (Product, Category, etc.)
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
- CSS Modules for scoped styling
- Comprehensive test coverage with Vitest

## Build Output

- Development: Served from memory by Vite dev server
- Production: Built to `dist/` directory (ignored by git)
