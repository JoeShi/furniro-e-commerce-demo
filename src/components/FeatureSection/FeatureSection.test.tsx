import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FeatureSection } from './FeatureSection';

describe('FeatureSection', () => {
  it('renders all four feature cards', () => {
    render(<FeatureSection />);
    
    expect(screen.getByText('High Quality')).toBeInTheDocument();
    expect(screen.getByText('Warranty Protection')).toBeInTheDocument();
    expect(screen.getByText('Free Shipping')).toBeInTheDocument();
    expect(screen.getByText('24 / 7 Support')).toBeInTheDocument();
  });

  it('renders feature descriptions correctly', () => {
    render(<FeatureSection />);
    
    expect(screen.getByText('crafted from top materials')).toBeInTheDocument();
    expect(screen.getByText('Over 2 years')).toBeInTheDocument();
    expect(screen.getByText('Order over 150 $')).toBeInTheDocument();
    expect(screen.getByText('Dedicated support')).toBeInTheDocument();
  });

  it('applies custom className when provided', () => {
    const { container } = render(<FeatureSection className="custom-class" />);
    
    const section = container.firstChild;
    expect(section).toHaveClass('featureSection');
    expect(section).toHaveClass('custom-class');
  });

  it('renders feature icons', () => {
    render(<FeatureSection />);
    
    const icons = screen.getAllByRole('img');
    expect(icons).toHaveLength(4);
  });
});
