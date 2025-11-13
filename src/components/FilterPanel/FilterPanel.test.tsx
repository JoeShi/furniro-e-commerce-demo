import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterPanel } from './FilterPanel';

describe('FilterPanel', () => {
  const mockProps = {
    isOpen: true,
    onClose: vi.fn(),
    onApplyFilters: vi.fn()
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('does not render when isOpen is false', () => {
    render(<FilterPanel {...mockProps} isOpen={false} />);
    
    expect(screen.queryByText('Filters')).not.toBeInTheDocument();
  });

  it('renders when isOpen is true', () => {
    render(<FilterPanel {...mockProps} />);
    
    expect(screen.getByText('Filters')).toBeInTheDocument();
  });

  it('renders category filter options', () => {
    render(<FilterPanel {...mockProps} />);
    
    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByLabelText('Dining')).toBeInTheDocument();
    expect(screen.getByLabelText('Living')).toBeInTheDocument();
    expect(screen.getByLabelText('Bedroom')).toBeInTheDocument();
    expect(screen.getByLabelText('Office')).toBeInTheDocument();
    expect(screen.getByLabelText('Outdoor')).toBeInTheDocument();
  });

  it('renders price range inputs', () => {
    render(<FilterPanel {...mockProps} />);
    
    expect(screen.getByText('Price Range')).toBeInTheDocument();
    expect(screen.getByLabelText('Min')).toBeInTheDocument();
    expect(screen.getByLabelText('Max')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    const user = userEvent.setup();
    render(<FilterPanel {...mockProps} />);
    
    await user.click(screen.getByRole('button', { name: 'Close filters' }));
    
    expect(mockProps.onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when overlay is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(<FilterPanel {...mockProps} />);
    
    const overlay = container.querySelector('.overlay');
    if (overlay) {
      await user.click(overlay);
    }
    
    expect(mockProps.onClose).toHaveBeenCalledTimes(1);
  });

  it('toggles category selection', async () => {
    const user = userEvent.setup();
    render(<FilterPanel {...mockProps} />);
    
    const diningCheckbox = screen.getByLabelText('Dining') as HTMLInputElement;
    expect(diningCheckbox.checked).toBe(false);
    
    await user.click(diningCheckbox);
    expect(diningCheckbox.checked).toBe(true);
    
    await user.click(diningCheckbox);
    expect(diningCheckbox.checked).toBe(false);
  });

  it('updates price range inputs', async () => {
    const user = userEvent.setup();
    render(<FilterPanel {...mockProps} />);
    
    const minInput = screen.getByLabelText('Min') as HTMLInputElement;
    const maxInput = screen.getByLabelText('Max') as HTMLInputElement;
    
    await user.clear(minInput);
    await user.type(minInput, '1000');
    expect(minInput.value).toBe('1000');
    
    await user.clear(maxInput);
    await user.type(maxInput, '5000');
    expect(maxInput.value).toBe('5000');
  });

  it('calls onApplyFilters with selected filters', async () => {
    const user = userEvent.setup();
    render(<FilterPanel {...mockProps} />);
    
    // Select a category
    await user.click(screen.getByLabelText('Dining'));
    
    // Update price range
    const minInput = screen.getByLabelText('Min');
    await user.clear(minInput);
    await user.type(minInput, '1000');
    
    // Apply filters
    await user.click(screen.getByText('Apply Filters'));
    
    expect(mockProps.onApplyFilters).toHaveBeenCalledWith({
      categories: ['Dining'],
      priceRange: { min: 1000, max: 10000000 }
    });
    expect(mockProps.onClose).toHaveBeenCalled();
  });

  it('resets filters when Reset button is clicked', async () => {
    const user = userEvent.setup();
    render(<FilterPanel {...mockProps} />);
    
    // Select a category
    const diningCheckbox = screen.getByLabelText('Dining') as HTMLInputElement;
    await user.click(diningCheckbox);
    expect(diningCheckbox.checked).toBe(true);
    
    // Reset filters
    await user.click(screen.getByText('Reset'));
    
    expect(diningCheckbox.checked).toBe(false);
  });

  it('handles multiple category selections', async () => {
    const user = userEvent.setup();
    render(<FilterPanel {...mockProps} />);
    
    await user.click(screen.getByLabelText('Dining'));
    await user.click(screen.getByLabelText('Living'));
    await user.click(screen.getByLabelText('Bedroom'));
    
    await user.click(screen.getByText('Apply Filters'));
    
    expect(mockProps.onApplyFilters).toHaveBeenCalledWith({
      categories: ['Dining', 'Living', 'Bedroom'],
      priceRange: { min: 0, max: 10000000 }
    });
  });
});
