import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PageBanner } from './PageBanner';

describe('PageBanner', () => {
  const mockProps = {
    title: 'Shop',
    breadcrumbs: [
      { label: 'Home', path: '/' },
      { label: 'Shop' }
    ],
    backgroundImage: '/test-bg.png'
  };

  it('renders title correctly', () => {
    render(<PageBanner {...mockProps} />);
    
    expect(screen.getByText('Shop')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Shop');
  });

  it('renders breadcrumb navigation', () => {
    render(<PageBanner {...mockProps} />);
    
    const homeLink = screen.getByRole('link', { name: 'Home' });
    expect(homeLink).toBeInTheDocument();
    expect(homeLink).toHaveAttribute('href', '/');
    
    expect(screen.getByText('Shop')).toBeInTheDocument();
  });

  it('renders background image', () => {
    render(<PageBanner {...mockProps} />);
    
    const bgImage = screen.getByAltText('');
    expect(bgImage).toHaveAttribute('src', '/test-bg.png');
  });

  it('renders breadcrumb with clickable and non-clickable items', () => {
    render(<PageBanner {...mockProps} />);
    
    // Home should be a link
    const homeLink = screen.getByRole('link', { name: 'Home' });
    expect(homeLink).toBeInTheDocument();
    
    // Shop should not be a link (current page)
    const shopLinks = screen.queryAllByRole('link', { name: 'Shop' });
    expect(shopLinks).toHaveLength(0);
  });

  it('renders multiple breadcrumb items', () => {
    const propsWithMultipleCrumbs = {
      ...mockProps,
      breadcrumbs: [
        { label: 'Home', path: '/' },
        { label: 'Products', path: '/products' },
        { label: 'Shop' }
      ]
    };
    
    render(<PageBanner {...propsWithMultipleCrumbs} />);
    
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Products' })).toBeInTheDocument();
    expect(screen.getByText('Shop')).toBeInTheDocument();
  });
});
