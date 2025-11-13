import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ShareSetup } from './ShareSetup';
import { shareImages } from '../../constants/shareImages';

describe('ShareSetup Component', () => {
  it('should render the component with title and hashtag', () => {
    render(<ShareSetup />);
    
    expect(screen.getByText('Share your setup with')).toBeInTheDocument();
    expect(screen.getByText('#FuniroFurniture')).toBeInTheDocument();
  });

  it('should render at least 9 images', () => {
    const { container } = render(<ShareSetup />);
    
    const images = container.querySelectorAll('img');
    expect(images.length).toBeGreaterThanOrEqual(9);
  });

  /**
   * Feature: landing-page, Property 10: 图片尺寸多样性
   * 验证需求：6.3
   * 
   * 对于分享区域的图片网格，应该包含不同尺寸的图片以创造视觉趣味
   */
  describe('Property 10: Image size diversity', () => {
    it('should display images with different sizes to create visual interest', () => {
      const { container } = render(<ShareSetup />);
      
      // Get all image wrappers that have inline styles with width and height
      const imageWrappers = container.querySelectorAll('[style*="width"]');
      
      // Extract dimensions from each wrapper
      const dimensions = Array.from(imageWrappers).map((wrapper) => {
        const style = (wrapper as HTMLElement).style;
        return {
          width: parseInt(style.width),
          height: parseInt(style.height),
        };
      });
      
      // Verify we have at least 9 images
      expect(dimensions.length).toBeGreaterThanOrEqual(9);
      
      // Verify that not all images have the same dimensions
      const uniqueWidths = new Set(dimensions.map(d => d.width));
      const uniqueHeights = new Set(dimensions.map(d => d.height));
      
      // There should be multiple different widths and heights
      expect(uniqueWidths.size).toBeGreaterThan(1);
      expect(uniqueHeights.size).toBeGreaterThan(1);
      
      // Verify dimensions match the shareImages data
      shareImages.forEach((image, index) => {
        if (index < dimensions.length) {
          expect(dimensions[index].width).toBe(image.width);
          expect(dimensions[index].height).toBe(image.height);
        }
      });
    });

    it('should have varying aspect ratios across images', () => {
      const { container } = render(<ShareSetup />);
      
      const imageWrappers = container.querySelectorAll('[style*="width"]');
      
      const aspectRatios = Array.from(imageWrappers).map((wrapper) => {
        const style = (wrapper as HTMLElement).style;
        const width = parseInt(style.width);
        const height = parseInt(style.height);
        return width / height;
      });
      
      // Calculate unique aspect ratios (rounded to 2 decimal places)
      const uniqueAspectRatios = new Set(
        aspectRatios.map(ratio => Math.round(ratio * 100) / 100)
      );
      
      // There should be multiple different aspect ratios
      expect(uniqueAspectRatios.size).toBeGreaterThan(1);
    });

    it('should render images with dimensions from shareImages data', () => {
      render(<ShareSetup />);
      
      // Verify that shareImages has diverse dimensions
      const widths = shareImages.map(img => img.width);
      const heights = shareImages.map(img => img.height);
      
      const uniqueWidths = new Set(widths);
      const uniqueHeights = new Set(heights);
      
      // Verify diversity in the source data
      expect(uniqueWidths.size).toBeGreaterThan(3);
      expect(uniqueHeights.size).toBeGreaterThan(3);
      
      // Verify range of sizes
      const minWidth = Math.min(...widths);
      const maxWidth = Math.max(...widths);
      const minHeight = Math.min(...heights);
      const maxHeight = Math.max(...heights);
      
      // There should be significant variation in sizes
      expect(maxWidth - minWidth).toBeGreaterThan(100);
      expect(maxHeight - minHeight).toBeGreaterThan(100);
    });
  });
});
