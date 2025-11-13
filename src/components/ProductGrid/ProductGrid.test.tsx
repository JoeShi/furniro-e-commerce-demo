import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductGrid } from './ProductGrid';
import type { Product } from '../../types';

describe('ProductGrid', () => {
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Product 1',
      description: 'Description 1',
      price: 1000,
      image: '/test1.png'
    },
    {
      id: '2',
      name: 'Product 2',
      description: 'Description 2',
      price: 2000,
      image: '/test2.png'
    },
    {
      id: '3',
      name: 'Product 3',
      description: 'Description 3',
      price: 3000,
      image: '/test3.png'
    }
  ];

  it('renders all products in grid view', () => {
    render(<ProductGrid products={mockProducts} viewMode="grid" />);
    
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
    expect(screen.getByText('Product 3')).toBeInTheDocument();
  });

  it('renders all products in list view', () => {
    render(<ProductGrid products={mockProducts} viewMode="list" />);
    
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
    expect(screen.getByText('Product 3')).toBeInTheDocument();
  });

  it('applies grid view class', () => {
    const { container } = render(<ProductGrid products={mockProducts} viewMode="grid" />);
    
    const grid = container.firstChild;
    expect(grid).toHaveClass('productGrid');
    expect(grid).toHaveClass('grid');
  });

  it('applies list view class', () => {
    const { container } = render(<ProductGrid products={mockProducts} viewMode="list" />);
    
    const grid = container.firstChild;
    expect(grid).toHaveClass('productGrid');
    expect(grid).toHaveClass('list');
  });

  it('applies custom className when provided', () => {
    const { container } = render(
      <ProductGrid products={mockProducts} viewMode="grid" className="custom-class" />
    );
    
    const grid = container.firstChild;
    expect(grid).toHaveClass('productGrid');
    expect(grid).toHaveClass('custom-class');
  });

  it('renders empty grid when no products', () => {
    const { container } = render(<ProductGrid products={[]} viewMode="grid" />);
    
    const grid = container.firstChild;
    expect(grid).toBeInTheDocument();
    expect(grid?.childNodes).toHaveLength(0);
  });

  it('renders product cards with correct data', () => {
    render(<ProductGrid products={mockProducts} viewMode="grid" />);
    
    expect(screen.getByText('Description 1')).toBeInTheDocument();
    expect(screen.getByText('Description 2')).toBeInTheDocument();
    expect(screen.getByText('Description 3')).toBeInTheDocument();
  });
});
