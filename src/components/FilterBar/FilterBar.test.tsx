import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterBar } from './FilterBar';

describe('FilterBar', () => {
  const mockProps = {
    onFilterClick: vi.fn(),
    onViewChange: vi.fn(),
    onShowChange: vi.fn(),
    onSortChange: vi.fn(),
    currentView: 'grid' as const,
    productsPerPage: 16,
    sortBy: 'default' as const,
    totalResults: 32,
    currentStart: 1,
    currentEnd: 16
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders all controls correctly', () => {
    render(<FilterBar {...mockProps} />);
    
    expect(screen.getByText('Filter')).toBeInTheDocument();
    expect(screen.getByText('Show')).toBeInTheDocument();
    expect(screen.getByText('Short by')).toBeInTheDocument();
    expect(screen.getByText('Showing 1–16 of 32 results')).toBeInTheDocument();
  });

  it('calls onFilterClick when filter button is clicked', async () => {
    const user = userEvent.setup();
    render(<FilterBar {...mockProps} />);
    
    await user.click(screen.getByRole('button', { name: 'Open filters' }));
    
    expect(mockProps.onFilterClick).toHaveBeenCalledTimes(1);
  });

  it('calls onViewChange when grid view is selected', async () => {
    const user = userEvent.setup();
    const props = { ...mockProps, currentView: 'list' as const };
    render(<FilterBar {...props} />);
    
    await user.click(screen.getByRole('button', { name: 'Grid view' }));
    
    expect(mockProps.onViewChange).toHaveBeenCalledWith('grid');
  });

  it('calls onViewChange when list view is selected', async () => {
    const user = userEvent.setup();
    render(<FilterBar {...mockProps} />);
    
    await user.click(screen.getByRole('button', { name: 'List view' }));
    
    expect(mockProps.onViewChange).toHaveBeenCalledWith('list');
  });

  it('calls onShowChange when products per page is changed', async () => {
    const user = userEvent.setup();
    render(<FilterBar {...mockProps} />);
    
    const showSelect = screen.getByDisplayValue('16');
    await user.selectOptions(showSelect, '32');
    
    expect(mockProps.onShowChange).toHaveBeenCalledWith(32);
  });

  it('calls onSortChange when sort option is changed', async () => {
    const user = userEvent.setup();
    render(<FilterBar {...mockProps} />);
    
    const sortSelect = screen.getByDisplayValue('Default');
    await user.selectOptions(sortSelect, 'price-asc');
    
    expect(mockProps.onSortChange).toHaveBeenCalledWith('price-asc');
  });

  it('displays correct results counter', () => {
    render(<FilterBar {...mockProps} />);
    
    expect(screen.getByText('Showing 1–16 of 32 results')).toBeInTheDocument();
  });

  it('updates results counter with different values', () => {
    const props = {
      ...mockProps,
      currentStart: 17,
      currentEnd: 32,
      totalResults: 32
    };
    render(<FilterBar {...props} />);
    
    expect(screen.getByText('Showing 17–32 of 32 results')).toBeInTheDocument();
  });

  it('highlights active view button', () => {
    render(<FilterBar {...mockProps} />);
    
    const gridButton = screen.getByRole('button', { name: 'Grid view' });
    expect(gridButton).toHaveAttribute('aria-pressed', 'true');
    
    const listButton = screen.getByRole('button', { name: 'List view' });
    expect(listButton).toHaveAttribute('aria-pressed', 'false');
  });
});
