import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ContactInfo } from './ContactInfo';

describe('ContactInfo', () => {
  it('renders all three contact information sections', () => {
    render(<ContactInfo />);
    
    expect(screen.getByText('Address')).toBeInTheDocument();
    expect(screen.getByText('Phone')).toBeInTheDocument();
    expect(screen.getByText('Working Time')).toBeInTheDocument();
  });

  it('displays the correct address text', () => {
    render(<ContactInfo />);
    
    expect(screen.getByText(/236 5th SE Avenue, New York NY10000, United States/i)).toBeInTheDocument();
  });

  it('displays the correct phone numbers', () => {
    render(<ContactInfo />);
    
    const phoneSection = screen.getByText(/Mobile: \+\(84\) 546-6789/i);
    expect(phoneSection).toBeInTheDocument();
    expect(screen.getByText(/Hotline: \+\(84\) 456-6789/i)).toBeInTheDocument();
  });

  it('displays the correct working hours', () => {
    render(<ContactInfo />);
    
    expect(screen.getByText(/Monday-Friday: 9:00 - 22:00/i)).toBeInTheDocument();
    expect(screen.getByText(/Saturday-Sunday: 9:00 - 21:00/i)).toBeInTheDocument();
  });

  it('renders all icons with correct src attributes', () => {
    const { container } = render(<ContactInfo />);
    
    const icons = container.querySelectorAll('img');
    expect(icons).toHaveLength(3);
    
    // 验证图标 src 包含预期的本地资源路径
    const iconSrcs = Array.from(icons).map(img => img.getAttribute('src'));
    expect(iconSrcs.some(src => src?.includes('location-icon.svg'))).toBe(true); // location
    expect(iconSrcs.some(src => src?.includes('phone-icon.svg'))).toBe(true); // phone
    expect(iconSrcs.some(src => src?.includes('clock-icon.svg'))).toBe(true); // clock
  });

  it('applies correct styling classes', () => {
    const { container } = render(<ContactInfo />);
    
    // CSS Modules 会生成哈希类名，所以我们检查类名是否包含预期的部分
    const contactInfo = container.firstChild as HTMLElement;
    expect(contactInfo.className).toContain('contactInfo');
    
    const sections = container.querySelectorAll('[class*="section"]');
    expect(sections).toHaveLength(3);
  });
});
