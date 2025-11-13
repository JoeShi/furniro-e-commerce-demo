# Technology Stack

## Core Technologies

- **React 19.2**: UI framework with latest features
- **TypeScript 5.9**: Type-safe JavaScript with strict typing
- **Vite 7.2**: Build tool and dev server with HMR (Hot Module Replacement)

### React Patterns Used

- Function components with hooks
- useState for local state management
- useMemo for computed values and performance optimization
- useCallback for memoized event handlers
- useEffect for side effects (hash routing)
- Component composition and prop drilling
- CSS Modules for scoped styling

## Testing

- **Vitest 4.0**: Fast unit test framework with Vite integration
- **@testing-library/react 16.3**: React component testing utilities
- **@testing-library/jest-dom 6.9**: Custom Jest matchers for DOM assertions
- **@testing-library/user-event 14.6**: User interaction simulation
- **jsdom 27.1**: DOM implementation for Node.js testing
- **fast-check 4.3**: Property-based testing library

### Testing Patterns

- Co-located test files (`.test.tsx`) with components
- Comprehensive test coverage for all components
- Unit tests for individual components
- Integration tests for page-level components
- Interaction tests using user-event
- Accessibility tests using Testing Library queries
- Mock data and utilities in `src/test/` directory

## Development Tools

- **ESLint 9**: Code linting with TypeScript and React-specific rules
- **@vitejs/plugin-react**: Vite plugin using Babel for Fast Refresh

## Build System

The project uses Vite as the build system with ES modules.

## Common Commands

```bash
# Start development server with HMR
npm run dev

# Build for production (TypeScript compilation + Vite build)
npm run build

# Run ESLint to check code quality
npm run lint

# Preview production build locally
npm run preview

# Run tests in watch mode
npm test

# Run tests with UI
npm run test:ui

# Run tests once (CI mode)
npm run test:run
```

## Styling

- **CSS Modules**: Component-scoped styling with `.module.css` files
- **Design System**: Consistent color palette, typography, and spacing
- **Responsive Design**: Mobile-first approach with breakpoints
- **BEM-like Naming**: Clear class naming conventions

### Design Tokens

```css
/* Colors */
--color-primary: #B88E2F;
--color-light-bg: #F9F1E7;
--color-feature-bg: #FAF3EA;
--color-gray-1: #3A3A3A;
--color-gray-3: #898989;

/* Typography */
--font-family: 'Poppins', sans-serif;
--font-size-48: 48px;
--font-size-25: 25px;
--font-size-20: 20px;

/* Breakpoints */
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
```

## Configuration Files

- `vite.config.ts`: Vite configuration
- `vitest.config.ts`: Vitest test configuration with jsdom environment
- `eslint.config.js`: ESLint flat config with TypeScript and React rules
- `tsconfig.json`: TypeScript project references
- `tsconfig.app.json`: App-specific TypeScript config
- `tsconfig.node.json`: Node/build-specific TypeScript config
