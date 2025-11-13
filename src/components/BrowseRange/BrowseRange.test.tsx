/**
 * BrowseRange 组件属性测试
 * 
 * 使用 fast-check 进行属性基测试
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import fc from 'fast-check';
import { BrowseRange } from './BrowseRange';
import { categories } from '../../constants';

/**
 * Feature: landing-page, Property 3: 类别卡片结构完整性
 * 验证需求：3.3
 * 
 * 属性：对于任意类别卡片，都应该包含图片元素和类别标签文本
 */
describe('Property 3: Category card structure integrity', () => {
  it('should contain image element and category label text for any category card', () => {
    // 定义类别索引生成器 - 基于实际的类别数量
    const categoryIndexArbitrary = fc.integer({ min: 0, max: categories.length - 1 });

    fc.assert(
      fc.property(categoryIndexArbitrary, (categoryIndex) => {
        // 渲染 BrowseRange 组件
        const { container, unmount } = render(<BrowseRange />);
        
        // 获取对应索引的类别数据
        const category = categories[categoryIndex];
        
        // 验证类别数据存在
        expect(category).toBeDefined();
        if (!category) return; // TypeScript 类型守卫
        
        // 查找类别卡片 - 通过类别名称查找标题
        const categoryTitle = screen.getByText(category.name);
        expect(categoryTitle).toBeInTheDocument();
        
        // 获取类别卡片容器（标题的父元素的父元素）
        const categoryCard = categoryTitle.closest('[class*="categoryCard"]');
        expect(categoryCard).toBeTruthy();
        if (!categoryCard) return;
        
        // 验证类别卡片包含图片元素
        const image = categoryCard.querySelector('img');
        expect(image).toBeTruthy();
        expect(image).toBeInTheDocument();
        
        if (image) {
          // 验证图片有 src 属性
          expect(image).toHaveAttribute('src');
          const src = image.getAttribute('src');
          expect(src).toBeTruthy();
          expect(src).toBe(category.image);
          
          // 验证图片有 alt 属性（可访问性）
          expect(image).toHaveAttribute('alt');
          const alt = image.getAttribute('alt');
          expect(alt).toBeTruthy();
          expect(alt).toContain(category.name);
          
          // 验证图片有正确的 CSS 类
          expect(image.className).toContain('categoryImage');
        }
        
        // 验证类别标签文本存在且正确
        expect(categoryTitle).toBeVisible();
        expect(categoryTitle.textContent).toBe(category.name);
        
        // 验证类别标签是 h3 元素（语义化）
        expect(categoryTitle.tagName).toBe('H3');
        
        // 验证类别标签有正确的 CSS 类
        expect(categoryTitle.className).toContain('categoryTitle');
        
        // 清理
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should have all required elements for every category card', () => {
    // 验证所有类别卡片都有完整的结构
    render(<BrowseRange />);
    
    categories.forEach((category) => {
      // 查找类别标题
      const categoryTitle = screen.getByText(category.name);
      expect(categoryTitle).toBeInTheDocument();
      
      // 获取类别卡片容器
      const categoryCard = categoryTitle.closest('[class*="categoryCard"]');
      expect(categoryCard).toBeTruthy();
      
      if (categoryCard) {
        // 验证包含图片
        const image = categoryCard.querySelector('img');
        expect(image).toBeTruthy();
        expect(image).toBeInTheDocument();
        
        // 验证包含标题
        const title = categoryCard.querySelector('h3');
        expect(title).toBeTruthy();
        expect(title).toBeInTheDocument();
        expect(title?.textContent).toBe(category.name);
        
        // 验证图片和标题都有正确的 CSS 类
        expect(image?.className).toContain('categoryImage');
        expect(title?.className).toContain('categoryTitle');
      }
    });
  });

  it('should maintain consistent structure across all category cards', () => {
    // 验证所有类别卡片的结构一致性
    render(<BrowseRange />);
    
    const structures: Array<{ hasImage: boolean; hasTitle: boolean; imageClass: string; titleClass: string }> = [];
    
    categories.forEach((category) => {
      const categoryTitle = screen.getByText(category.name);
      const categoryCard = categoryTitle.closest('[class*="categoryCard"]');
      
      if (categoryCard) {
        const image = categoryCard.querySelector('img');
        const title = categoryCard.querySelector('h3');
        
        structures.push({
          hasImage: !!image,
          hasTitle: !!title,
          imageClass: image?.className || '',
          titleClass: title?.className || '',
        });
      }
    });
    
    // 验证所有卡片都有相同的结构
    expect(structures.length).toBe(categories.length);
    
    const firstStructure = structures[0];
    structures.forEach((structure) => {
      // 所有卡片都应该有图片和标题
      expect(structure.hasImage).toBe(firstStructure.hasImage);
      expect(structure.hasTitle).toBe(firstStructure.hasTitle);
      
      // 所有卡片的 CSS 类应该一致
      expect(structure.imageClass).toBe(firstStructure.imageClass);
      expect(structure.titleClass).toBe(firstStructure.titleClass);
    });
  });

  it('should render image before title in DOM order for any category', () => {
    // 验证图片在标题之前渲染（正确的 DOM 顺序）
    const categoryIndexArbitrary = fc.integer({ min: 0, max: categories.length - 1 });

    fc.assert(
      fc.property(categoryIndexArbitrary, (categoryIndex) => {
        const { container, unmount } = render(<BrowseRange />);
        
        const category = categories[categoryIndex];
        expect(category).toBeDefined();
        if (!category) return;
        
        // 查找类别卡片
        const categoryTitle = screen.getByText(category.name);
        const categoryCard = categoryTitle.closest('[class*="categoryCard"]');
        expect(categoryCard).toBeTruthy();
        if (!categoryCard) return;
        
        // 获取卡片的子元素
        const children = Array.from(categoryCard.children);
        
        // 查找图片包装器和标题的索引
        const imageWrapperIndex = children.findIndex(child => 
          child.className.includes('categoryImageWrapper')
        );
        const titleIndex = children.findIndex(child => 
          child.tagName === 'H3'
        );
        
        // 验证图片包装器在标题之前
        expect(imageWrapperIndex).toBeGreaterThanOrEqual(0);
        expect(titleIndex).toBeGreaterThan(0);
        expect(imageWrapperIndex).toBeLessThan(titleIndex);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should have accessible images with proper alt text for any category', () => {
    // 验证所有类别卡片的图片都有适当的 alt 文本（可访问性）
    const categoryIndexArbitrary = fc.integer({ min: 0, max: categories.length - 1 });

    fc.assert(
      fc.property(categoryIndexArbitrary, (categoryIndex) => {
        const { container, unmount } = render(<BrowseRange />);
        
        const category = categories[categoryIndex];
        expect(category).toBeDefined();
        if (!category) return;
        
        // 查找类别卡片
        const categoryTitle = screen.getByText(category.name);
        const categoryCard = categoryTitle.closest('[class*="categoryCard"]');
        expect(categoryCard).toBeTruthy();
        if (!categoryCard) return;
        
        // 获取图片元素
        const image = categoryCard.querySelector('img');
        expect(image).toBeTruthy();
        if (!image) return;
        
        // 验证 alt 文本存在且有意义
        const alt = image.getAttribute('alt');
        expect(alt).toBeTruthy();
        expect(alt).not.toBe('');
        
        // alt 文本应该包含类别名称
        expect(alt).toContain(category.name);
        
        // alt 文本应该描述性强（包含 "room" 或 "category"）
        const altLower = alt?.toLowerCase() || '';
        expect(
          altLower.includes('room') || 
          altLower.includes('category')
        ).toBe(true);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: landing-page, Property 4: 类别卡片尺寸一致性
 * 验证需求：3.5
 * 
 * 属性：对于所有类别卡片，它们的尺寸和间距应该保持一致
 */
describe('Property 4: Category card size consistency', () => {
  it('should have consistent dimensions for all category cards', () => {
    // 渲染 BrowseRange 组件
    const { container } = render(<BrowseRange />);
    
    // 获取所有类别卡片
    const categoryCards = container.querySelectorAll('[class*="categoryCard"]');
    expect(categoryCards.length).toBe(categories.length);
    expect(categoryCards.length).toBeGreaterThan(0);
    
    // 收集所有卡片的尺寸信息
    const cardDimensions: Array<{
      width: number;
      height: number;
      imageWidth: number;
      imageHeight: number;
    }> = [];
    
    categoryCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const imageWrapper = card.querySelector('[class*="categoryImageWrapper"]');
      const imageRect = imageWrapper?.getBoundingClientRect();
      
      cardDimensions.push({
        width: rect.width,
        height: rect.height,
        imageWidth: imageRect?.width || 0,
        imageHeight: imageRect?.height || 0,
      });
    });
    
    // 验证所有卡片的宽度一致
    const firstCardWidth = cardDimensions[0].width;
    cardDimensions.forEach((dimensions, index) => {
      expect(dimensions.width).toBe(firstCardWidth);
    });
    
    // 验证所有卡片的图片包装器宽度一致
    const firstImageWidth = cardDimensions[0].imageWidth;
    cardDimensions.forEach((dimensions, index) => {
      expect(dimensions.imageWidth).toBe(firstImageWidth);
    });
    
    // 验证所有卡片的图片包装器高度一致
    const firstImageHeight = cardDimensions[0].imageHeight;
    cardDimensions.forEach((dimensions, index) => {
      expect(dimensions.imageHeight).toBe(firstImageHeight);
    });
  });

  it('should maintain consistent spacing between category cards', () => {
    // 渲染 BrowseRange 组件
    const { container } = render(<BrowseRange />);
    
    // 获取类别网格容器
    const categoriesGrid = container.querySelector('[class*="categoriesGrid"]');
    expect(categoriesGrid).toBeTruthy();
    if (!categoriesGrid) return;
    
    // 获取所有类别卡片
    const categoryCards = Array.from(categoriesGrid.querySelectorAll('[class*="categoryCard"]'));
    expect(categoryCards.length).toBe(categories.length);
    
    // 计算卡片之间的间距
    const gaps: number[] = [];
    
    for (let i = 0; i < categoryCards.length - 1; i++) {
      const currentCard = categoryCards[i];
      const nextCard = categoryCards[i + 1];
      
      const currentRect = currentCard.getBoundingClientRect();
      const nextRect = nextCard.getBoundingClientRect();
      
      // 计算水平间距（如果在同一行）
      if (Math.abs(currentRect.top - nextRect.top) < 10) {
        const gap = nextRect.left - currentRect.right;
        gaps.push(gap);
      }
    }
    
    // 如果有间距数据，验证所有间距一致
    if (gaps.length > 0) {
      const firstGap = gaps[0];
      gaps.forEach((gap) => {
        // 允许 1px 的误差（由于浏览器渲染差异）
        expect(Math.abs(gap - firstGap)).toBeLessThanOrEqual(1);
      });
    }
  });

  it('should have consistent image wrapper dimensions across all cards', () => {
    // 使用属性基测试验证任意类别卡片的图片包装器尺寸一致性
    const categoryIndexArbitrary = fc.integer({ min: 0, max: categories.length - 1 });

    fc.assert(
      fc.property(categoryIndexArbitrary, (categoryIndex) => {
        const { container, unmount } = render(<BrowseRange />);
        
        // 获取所有类别卡片
        const categoryCards = container.querySelectorAll('[class*="categoryCard"]');
        expect(categoryCards.length).toBe(categories.length);
        
        // 获取第一个卡片的图片包装器尺寸作为基准
        const firstCard = categoryCards[0];
        const firstImageWrapper = firstCard.querySelector('[class*="categoryImageWrapper"]');
        expect(firstImageWrapper).toBeTruthy();
        if (!firstImageWrapper) return;
        
        const firstRect = firstImageWrapper.getBoundingClientRect();
        
        // 获取随机选择的卡片的图片包装器尺寸
        const selectedCard = categoryCards[categoryIndex];
        const selectedImageWrapper = selectedCard.querySelector('[class*="categoryImageWrapper"]');
        expect(selectedImageWrapper).toBeTruthy();
        if (!selectedImageWrapper) return;
        
        const selectedRect = selectedImageWrapper.getBoundingClientRect();
        
        // 验证宽度一致
        expect(selectedRect.width).toBe(firstRect.width);
        
        // 验证高度一致
        expect(selectedRect.height).toBe(firstRect.height);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should apply consistent CSS classes to all category cards', () => {
    // 验证所有类别卡片使用相同的 CSS 类
    const { container } = render(<BrowseRange />);
    
    const categoryCards = container.querySelectorAll('[class*="categoryCard"]');
    expect(categoryCards.length).toBe(categories.length);
    
    // 收集所有卡片的 CSS 类信息
    const cardClasses: Array<{
      cardClass: string;
      imageWrapperClass: string;
      imageClass: string;
      titleClass: string;
    }> = [];
    
    categoryCards.forEach((card) => {
      const imageWrapper = card.querySelector('[class*="categoryImageWrapper"]');
      const image = card.querySelector('img');
      const title = card.querySelector('h3');
      
      cardClasses.push({
        cardClass: (card as HTMLElement).className,
        imageWrapperClass: (imageWrapper as HTMLElement)?.className || '',
        imageClass: (image as HTMLElement)?.className || '',
        titleClass: (title as HTMLElement)?.className || '',
      });
    });
    
    // 验证所有卡片使用相同的 CSS 类
    const firstClasses = cardClasses[0];
    cardClasses.forEach((classes) => {
      expect(classes.cardClass).toBe(firstClasses.cardClass);
      expect(classes.imageWrapperClass).toBe(firstClasses.imageWrapperClass);
      expect(classes.imageClass).toBe(firstClasses.imageClass);
      expect(classes.titleClass).toBe(firstClasses.titleClass);
    });
  });

  it('should have consistent margin-bottom for image wrappers', () => {
    // 验证所有图片包装器的下边距一致
    const { container } = render(<BrowseRange />);
    
    const imageWrappers = container.querySelectorAll('[class*="categoryImageWrapper"]');
    expect(imageWrappers.length).toBe(categories.length);
    
    // 收集所有图片包装器的下边距
    const marginBottoms: string[] = [];
    
    imageWrappers.forEach((wrapper) => {
      const computedStyle = window.getComputedStyle(wrapper as Element);
      marginBottoms.push(computedStyle.marginBottom);
    });
    
    // 验证所有下边距一致
    const firstMarginBottom = marginBottoms[0];
    marginBottoms.forEach((marginBottom) => {
      expect(marginBottom).toBe(firstMarginBottom);
    });
  });

  it('should maintain consistent card structure for any subset of categories', () => {
    // 使用属性基测试验证任意两个类别卡片的结构一致性
    const categoryPairArbitrary = fc.tuple(
      fc.integer({ min: 0, max: categories.length - 1 }),
      fc.integer({ min: 0, max: categories.length - 1 })
    ).filter(([index1, index2]) => index1 !== index2);

    fc.assert(
      fc.property(categoryPairArbitrary, ([index1, index2]) => {
        const { container, unmount } = render(<BrowseRange />);
        
        const categoryCards = Array.from(container.querySelectorAll('[class*="categoryCard"]'));
        
        const card1 = categoryCards[index1];
        const card2 = categoryCards[index2];
        
        // 验证两个卡片的子元素数量相同
        expect(card1.children.length).toBe(card2.children.length);
        
        // 验证两个卡片的结构相同
        const card1ImageWrapper = card1.querySelector('[class*="categoryImageWrapper"]');
        const card2ImageWrapper = card2.querySelector('[class*="categoryImageWrapper"]');
        expect(!!card1ImageWrapper).toBe(!!card2ImageWrapper);
        
        const card1Title = card1.querySelector('h3');
        const card2Title = card2.querySelector('h3');
        expect(!!card1Title).toBe(!!card2Title);
        
        // 验证两个卡片的 CSS 类相同
        expect((card1 as HTMLElement).className).toBe((card2 as HTMLElement).className);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: landing-page, Property 4: 类别卡片尺寸一致性
 * 验证需求：3.5
 * 
 * 属性：对于所有类别卡片，它们的尺寸和间距应该保持一致
 */
describe('Property 4: Category card size consistency', () => {
  it('should have consistent dimensions for all category cards', () => {
    // 渲染 BrowseRange 组件
    const { container } = render(<BrowseRange />);
    
    // 获取所有类别卡片
    const categoryCards = container.querySelectorAll('[class*="categoryCard"]');
    expect(categoryCards.length).toBe(categories.length);
    expect(categoryCards.length).toBeGreaterThan(0);
    
    // 收集所有卡片的尺寸信息
    const cardDimensions: Array<{
      width: number;
      height: number;
      imageWidth: number;
      imageHeight: number;
    }> = [];
    
    categoryCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const imageWrapper = card.querySelector('[class*="categoryImageWrapper"]');
      const imageRect = imageWrapper?.getBoundingClientRect();
      
      cardDimensions.push({
        width: rect.width,
        height: rect.height,
        imageWidth: imageRect?.width || 0,
        imageHeight: imageRect?.height || 0,
      });
    });
    
    // 验证所有卡片的宽度一致
    const firstCardWidth = cardDimensions[0].width;
    cardDimensions.forEach((dimensions) => {
      expect(dimensions.width).toBe(firstCardWidth);
    });
    
    // 验证所有卡片的图片包装器宽度一致
    const firstImageWidth = cardDimensions[0].imageWidth;
    cardDimensions.forEach((dimensions) => {
      expect(dimensions.imageWidth).toBe(firstImageWidth);
    });
    
    // 验证所有卡片的图片包装器高度一致
    const firstImageHeight = cardDimensions[0].imageHeight;
    cardDimensions.forEach((dimensions) => {
      expect(dimensions.imageHeight).toBe(firstImageHeight);
    });
  });

  it('should maintain consistent spacing between category cards', () => {
    // 渲染 BrowseRange 组件
    const { container } = render(<BrowseRange />);
    
    // 获取类别网格容器
    const categoriesGrid = container.querySelector('[class*="categoriesGrid"]');
    expect(categoriesGrid).toBeTruthy();
    if (!categoriesGrid) return;
    
    // 获取所有类别卡片
    const categoryCards = Array.from(categoriesGrid.querySelectorAll('[class*="categoryCard"]'));
    expect(categoryCards.length).toBe(categories.length);
    
    // 计算卡片之间的间距
    const gaps: number[] = [];
    
    for (let i = 0; i < categoryCards.length - 1; i++) {
      const currentCard = categoryCards[i];
      const nextCard = categoryCards[i + 1];
      
      const currentRect = currentCard.getBoundingClientRect();
      const nextRect = nextCard.getBoundingClientRect();
      
      // 计算水平间距（如果在同一行）
      if (Math.abs(currentRect.top - nextRect.top) < 10) {
        const gap = nextRect.left - currentRect.right;
        gaps.push(gap);
      }
    }
    
    // 如果有间距数据，验证所有间距一致
    if (gaps.length > 0) {
      const firstGap = gaps[0];
      gaps.forEach((gap) => {
        // 允许 1px 的误差（由于浏览器渲染差异）
        expect(Math.abs(gap - firstGap)).toBeLessThanOrEqual(1);
      });
    }
  });

  it('should have consistent image wrapper dimensions across all cards', () => {
    // 使用属性基测试验证任意类别卡片的图片包装器尺寸一致性
    const categoryIndexArbitrary = fc.integer({ min: 0, max: categories.length - 1 });

    fc.assert(
      fc.property(categoryIndexArbitrary, (categoryIndex) => {
        const { container, unmount } = render(<BrowseRange />);
        
        // 获取所有类别卡片
        const categoryCards = container.querySelectorAll('[class*="categoryCard"]');
        expect(categoryCards.length).toBe(categories.length);
        
        // 获取第一个卡片的图片包装器尺寸作为基准
        const firstCard = categoryCards[0];
        const firstImageWrapper = firstCard.querySelector('[class*="categoryImageWrapper"]');
        expect(firstImageWrapper).toBeTruthy();
        if (!firstImageWrapper) return;
        
        const firstRect = firstImageWrapper.getBoundingClientRect();
        
        // 获取随机选择的卡片的图片包装器尺寸
        const selectedCard = categoryCards[categoryIndex];
        const selectedImageWrapper = selectedCard.querySelector('[class*="categoryImageWrapper"]');
        expect(selectedImageWrapper).toBeTruthy();
        if (!selectedImageWrapper) return;
        
        const selectedRect = selectedImageWrapper.getBoundingClientRect();
        
        // 验证宽度一致
        expect(selectedRect.width).toBe(firstRect.width);
        
        // 验证高度一致
        expect(selectedRect.height).toBe(firstRect.height);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should apply consistent CSS classes to all category cards', () => {
    // 验证所有类别卡片使用相同的 CSS 类
    const { container } = render(<BrowseRange />);
    
    const categoryCards = container.querySelectorAll('[class*="categoryCard"]');
    expect(categoryCards.length).toBe(categories.length);
    
    // 收集所有卡片的 CSS 类信息
    const cardClasses: Array<{
      cardClass: string;
      imageWrapperClass: string;
      imageClass: string;
      titleClass: string;
    }> = [];
    
    categoryCards.forEach((card) => {
      const imageWrapper = card.querySelector('[class*="categoryImageWrapper"]');
      const image = card.querySelector('img');
      const title = card.querySelector('h3');
      
      cardClasses.push({
        cardClass: (card as HTMLElement).className,
        imageWrapperClass: (imageWrapper as HTMLElement)?.className || '',
        imageClass: (image as HTMLElement)?.className || '',
        titleClass: (title as HTMLElement)?.className || '',
      });
    });
    
    // 验证所有卡片使用相同的 CSS 类
    const firstClasses = cardClasses[0];
    cardClasses.forEach((classes) => {
      expect(classes.cardClass).toBe(firstClasses.cardClass);
      expect(classes.imageWrapperClass).toBe(firstClasses.imageWrapperClass);
      expect(classes.imageClass).toBe(firstClasses.imageClass);
      expect(classes.titleClass).toBe(firstClasses.titleClass);
    });
  });

  it('should have consistent margin-bottom for image wrappers', () => {
    // 验证所有图片包装器的下边距一致
    const { container } = render(<BrowseRange />);
    
    const imageWrappers = container.querySelectorAll('[class*="categoryImageWrapper"]');
    expect(imageWrappers.length).toBe(categories.length);
    
    // 收集所有图片包装器的下边距
    const marginBottoms: string[] = [];
    
    imageWrappers.forEach((wrapper) => {
      const computedStyle = window.getComputedStyle(wrapper as Element);
      marginBottoms.push(computedStyle.marginBottom);
    });
    
    // 验证所有下边距一致
    const firstMarginBottom = marginBottoms[0];
    marginBottoms.forEach((marginBottom) => {
      expect(marginBottom).toBe(firstMarginBottom);
    });
  });

  it('should maintain consistent card structure for any subset of categories', () => {
    // 使用属性基测试验证任意两个类别卡片的结构一致性
    const categoryPairArbitrary = fc.tuple(
      fc.integer({ min: 0, max: categories.length - 1 }),
      fc.integer({ min: 0, max: categories.length - 1 })
    ).filter(([index1, index2]) => index1 !== index2);

    fc.assert(
      fc.property(categoryPairArbitrary, ([index1, index2]) => {
        const { container, unmount } = render(<BrowseRange />);
        
        const categoryCards = Array.from(container.querySelectorAll('[class*="categoryCard"]'));
        
        const card1 = categoryCards[index1];
        const card2 = categoryCards[index2];
        
        // 验证两个卡片的子元素数量相同
        expect(card1.children.length).toBe(card2.children.length);
        
        // 验证两个卡片的结构相同
        const card1ImageWrapper = card1.querySelector('[class*="categoryImageWrapper"]');
        const card2ImageWrapper = card2.querySelector('[class*="categoryImageWrapper"]');
        expect(!!card1ImageWrapper).toBe(!!card2ImageWrapper);
        
        const card1Title = card1.querySelector('h3');
        const card2Title = card2.querySelector('h3');
        expect(!!card1Title).toBe(!!card2Title);
        
        // 验证两个卡片的 CSS 类相同
        expect((card1 as HTMLElement).className).toBe((card2 as HTMLElement).className);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
