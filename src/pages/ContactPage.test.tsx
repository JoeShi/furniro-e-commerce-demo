import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ContactPage } from './ContactPage';

describe('ContactPage', () => {
  it('renders the page title', () => {
    render(<ContactPage />);
    expect(screen.getByText('Get In Touch With Us')).toBeInTheDocument();
  });

  it('renders the subtitle', () => {
    render(<ContactPage />);
    expect(screen.getByText(/For More Information About Our Product/i)).toBeInTheDocument();
  });

  it('renders the page banner with correct title', () => {
    render(<ContactPage />);
    expect(screen.getByRole('heading', { name: 'Contact', level: 1 })).toBeInTheDocument();
  });

  it('renders breadcrumb navigation', () => {
    render(<ContactPage />);
    const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(breadcrumb).toBeInTheDocument();
  });

  it('renders Header component', () => {
    render(<ContactPage />);
    // Header 包含 Furniro 品牌名
    expect(screen.getByText('Furniro')).toBeInTheDocument();
  });

  it('renders FeatureSection component', () => {
    render(<ContactPage />);
    // FeatureSection 包含特性标题
    expect(screen.getByText('High Quality')).toBeInTheDocument();
  });

  it('renders Footer component', () => {
    render(<ContactPage />);
    // Footer 包含品牌名
    expect(screen.getByText('Funiro.')).toBeInTheDocument();
  });
});
