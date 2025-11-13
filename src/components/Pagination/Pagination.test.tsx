import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from './Pagination';

describe('Pagination', () => {
  const mockOnPageChange = vi.fn();

  beforeEach(() => {
    mockOnPageChange.mockClear();
  });

  it('renders page number buttons correctly', () => {
    render(<Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />);
    
    expect(screen.getByRole('button', { name: 'Page 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 2' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 3' })).toBeInTheDocument();
  });

  it('highlights current page', () => {
    render(<Pagination currentPage={2} totalPages={5} onPageChange={mockOnPageChange} />);
    
    const page2Button = screen.getByRole('button', { name: 'Page 2' });
    expect(page2Button).toHaveAttribute('aria-current', 'page');
    expect(page2Button).toHaveClass('active');
  });

  it('renders Next button', () => {
    render(<Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />);
    
    expect(screen.getByRole('button', { name: 'Next page' })).toBeInTheDocument();
  });

  it('calls onPageChange when page number is clicked', async () => {
    const user = userEvent.setup();
    render(<Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />);
    
    await user.click(screen.getByRole('button', { name: 'Page 2' }));
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it('calls onPageChange when Next button is clicked', async () => {
    const user = userEvent.setup();
    render(<Pagination currentPage={1} totalPages={5} onPageChange={mockOnPageChange} />);
    
    await user.click(screen.getByRole('button', { name: 'Next page' }));
    
    expect(mockOnPageChange).toHaveBeenCalledWith(2);
  });

  it('disables Next button on last page', () => {
    render(<Pagination currentPage={3} totalPages={3} onPageChange={mockOnPageChange} />);
    
    const nextButton = screen.getByRole('button', { name: 'Next page' });
    expect(nextButton).toBeDisabled();
  });

  it('does not call onPageChange when Next button is disabled', async () => {
    const user = userEvent.setup();
    render(<Pagination currentPage={3} totalPages={3} onPageChange={mockOnPageChange} />);
    
    const nextButton = screen.getByRole('button', { name: 'Next page' });
    await user.click(nextButton);
    
    expect(mockOnPageChange).not.toHaveBeenCalled();
  });

  it('renders only available pages when totalPages is less than 3', () => {
    render(<Pagination currentPage={1} totalPages={2} onPageChange={mockOnPageChange} />);
    
    expect(screen.getByRole('button', { name: 'Page 1' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Page 2' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Page 3' })).not.toBeInTheDocument();
  });
});
