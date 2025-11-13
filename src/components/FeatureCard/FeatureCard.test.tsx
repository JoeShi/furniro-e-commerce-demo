import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { FeatureCard } from './FeatureCard';

describe('FeatureCard', () => {
  const mockProps = {
    icon: '/test-icon.svg',
    title: 'Test Feature',
    description: 'Test description'
  };

  it('renders icon, title and description correctly', () => {
    render(<FeatureCard {...mockProps} />);
    
    const icon = screen.getByAltText('Test Feature');
    expect(icon).toBeInTheDocument();
    expect(icon).toHaveAttribute('src', '/test-icon.svg');
    
    expect(screen.getByText('Test Feature')).toBeInTheDocument();
    expect(screen.getByText('Test description')).toBeInTheDocument();
  });

  it('applies correct CSS classes', () => {
    const { container } = render(<FeatureCard {...mockProps} />);
    
    const featureCard = container.firstChild;
    expect(featureCard).toHaveClass('featureCard');
  });

  it('renders with different props', () => {
    const differentProps = {
      icon: '/different-icon.svg',
      title: 'Different Title',
      description: 'Different description'
    };
    
    render(<FeatureCard {...differentProps} />);
    
    expect(screen.getByText('Different Title')).toBeInTheDocument();
    expect(screen.getByText('Different description')).toBeInTheDocument();
    expect(screen.getByAltText('Different Title')).toHaveAttribute('src', '/different-icon.svg');
  });
});
