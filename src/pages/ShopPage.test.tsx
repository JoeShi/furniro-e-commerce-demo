import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ShopPage } from './ShopPage';

describe('ShopPage Integration Tests', () => {
  it('renders all main components', () => {
    render(<ShopPage />);
    
    // Check for page title
    expect(screen.getByRole('heading', { name: 'Shop' })).toBeInTheDocument();
    
    // Check for breadcrumbs
    expect(screen.getByText('Home')).toBeInTheDocument();
    
    // Check for filter bar elements
    expect(screen.getByText('Filter')).toBeInTheDocument();
    expect(screen.getByText('Show')).toBeInTheDocument();
    
    // Check for feature section
    expect(screen.getByText('High Quality')).toBeInTheDocument();
    expect(screen.getByText('Warranty Protection')).toBeInTheDocument();
  });

  it('displays products on initial load', () => {
    render(<ShopPage />);
    
    // Should display products (checking for product names from mock data)
    const products = screen.getAllByRole('heading', { level: 3 });
    expect(products.length).toBeGreaterThan(0);
  });

  it('switches between grid and list view', async () => {
    const user = userEvent.setup();
    const { container } = render(<ShopPage />);
    
    // Initially in grid view
    const gridView = container.querySelector('.grid');
    expect(gridView).toBeInTheDocument();
    
    // Switch to list view
    const listViewButton = screen.getByRole('button', { name: 'List view' });
    await user.click(listViewButton);
    
    const listView = container.querySelector('.list');
    expect(listView).toBeInTheDocument();
  });

  it('changes products per page', async () => {
    const user = userEvent.setup();
    render(<ShopPage />);
    
    const showSelect = screen.getByDisplayValue('16');
    await user.selectOptions(showSelect, '8');
    
    // Results counter should update
    expect(screen.getByText(/Showing 1–8 of/)).toBeInTheDocument();
  });

  it('changes sort order', async () => {
    const user = userEvent.setup();
    render(<ShopPage />);
    
    const sortSelect = screen.getByDisplayValue('Default');
    await user.selectOptions(sortSelect, 'price-asc');
    
    // Products should be re-rendered (we can't easily test the order without more setup)
    expect(sortSelect).toHaveValue('price-asc');
  });

  it('navigates between pages', async () => {
    const user = userEvent.setup();
    render(<ShopPage />);
    
    // Click page 2
    const page2Button = screen.getByRole('button', { name: 'Page 2' });
    await user.click(page2Button);
    
    // Results counter should update
    expect(screen.getByText(/Showing 17–/)).toBeInTheDocument();
  });

  it('opens filter panel when filter button is clicked', async () => {
    const user = userEvent.setup();
    render(<ShopPage />);
    
    const filterButton = screen.getByRole('button', { name: 'Open filters' });
    await user.click(filterButton);
    
    // Filter panel should be visible
    expect(screen.getByText('Filters')).toBeInTheDocument();
    expect(screen.getByText('Category')).toBeInTheDocument();
  });

  it('closes filter panel when close button is clicked', async () => {
    const user = userEvent.setup();
    render(<ShopPage />);
    
    // Open filter panel
    const filterButton = screen.getByRole('button', { name: 'Open filters' });
    await user.click(filterButton);
    
    // Close filter panel
    const closeButton = screen.getByRole('button', { name: 'Close filters' });
    await user.click(closeButton);
    
    // Filter panel should not be visible
    expect(screen.queryByText('Filters')).not.toBeInTheDocument();
  });

  it('disables Next button on last page', async () => {
    const user = userEvent.setup();
    render(<ShopPage />);
    
    // Navigate to last page (page 2 with 16 products per page and 32 total)
    const page2Button = screen.getByRole('button', { name: 'Page 2' });
    await user.click(page2Button);
    
    const nextButton = screen.getByRole('button', { name: 'Next page' });
    expect(nextButton).toBeDisabled();
  });
});
