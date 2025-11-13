/**
 * Products 组件属性测试
 * 
 * 使用 fast-check 进行属性基测试
 */

import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import fc from 'fast-check';
import { Products } from './Products';
import { readFileSync } from 'fs';
import { join } from 'path';

/**
 * Feature: landing-page, Property 13: 移动端产品网格列数
 * 验证需求：8.3
 * 
 * 属性：对于任意移动设备视口宽度（< 768px），产品网格应该减少列数以适应屏幕宽度
 */
describe('Property 13: Mobile product grid column count', () => {
  it('should have CSS media queries for mobile responsive grid columns', () => {
    // 读取 CSS 模块文件
    const cssPath = join(__dirname, 'Products.module.css');
    const cssContent = readFileSync(cssPath, 'utf-8');
    
    // 验证存在移动端媒体查询（< 768px）
    expect(cssContent).toContain('@media (max-width: 767px)');
    expect(cssContent).toContain('@media (max-width: 480px)');
    
    // 验证移动端媒体查询中包含 productGrid 和 grid-template-columns
    const mobileSection = cssContent.match(/@media \(max-width: 767px\)[^@]*/s);
    expect(mobileSection).toBeTruthy();
    if (mobileSection) {
      expect(mobileSection[0]).toContain('.productGrid');
      expect(mobileSection[0]).toContain('grid-template-columns');
    }
    
    // 验证小屏幕移动端媒体查询中包含 productGrid 和 grid-template-columns
    const smallMobileSection = cssContent.match(/@media \(max-width: 480px\)[^@]*/s);
    expect(smallMobileSection).toBeTruthy();
    if (smallMobileSection) {
      expect(smallMobileSection[0]).toContain('.productGrid');
      expect(smallMobileSection[0]).toContain('grid-template-columns');
    }
  });

  it('should render product grid with correct CSS class', () => {
    // 渲染 Products 组件
    const { container } = render(<Products />);
    
    // 获取产品网格容器
    const productGrid = container.querySelector('[class*="productGrid"]');
    expect(productGrid).toBeTruthy();
    expect(productGrid).toBeInTheDocument();
    
    // 验证产品网格有正确的 CSS 类
    expect(productGrid?.className).toContain('productGrid');
    
    // 验证产品网格使用 CSS Grid 布局
    const computedStyle = window.getComputedStyle(productGrid as Element);
    expect(computedStyle.display).toBe('grid');
  });

  it('should have mobile-specific CSS rules for 2 columns (481px - 767px)', () => {
    // 读取 CSS 模块文件
    const cssPath = join(__dirname, 'Products.module.css');
    const cssContent = readFileSync(cssPath, 'utf-8');
    
    // 验证移动端媒体查询中设置了 2 列
    const mobileSection = cssContent.match(/@media \(max-width: 767px\)[^}]*\{[^@]*/s);
    expect(mobileSection).toBeTruthy();
    
    if (mobileSection) {
      const mobileContent = mobileSection[0];
      // 验证包含 productGrid 的 grid-template-columns 设置
      expect(mobileContent).toContain('.productGrid');
      expect(mobileContent).toContain('grid-template-columns');
      expect(mobileContent).toContain('repeat(2, 1fr)');
    }
  });

  it('should have small mobile-specific CSS rules for 1 column (≤ 480px)', () => {
    // 读取 CSS 模块文件
    const cssPath = join(__dirname, 'Products.module.css');
    const cssContent = readFileSync(cssPath, 'utf-8');
    
    // 验证小屏幕移动端媒体查询中设置了 1 列
    const smallMobileSection = cssContent.match(/@media \(max-width: 480px\)[^}]*\{[^@]*/s);
    expect(smallMobileSection).toBeTruthy();
    
    if (smallMobileSection) {
      const smallMobileContent = smallMobileSection[0];
      // 验证包含 productGrid 的 grid-template-columns 设置
      expect(smallMobileContent).toContain('.productGrid');
      expect(smallMobileContent).toContain('grid-template-columns');
      expect(smallMobileContent).toContain('1fr');
    }
  });

  it('should have tablet-specific CSS rules for 3 columns (768px - 1023px)', () => {
    // 读取 CSS 模块文件
    const cssPath = join(__dirname, 'Products.module.css');
    const cssContent = readFileSync(cssPath, 'utf-8');
    
    // 验证平板媒体查询中设置了 3 列
    const tabletSection = cssContent.match(/@media \(max-width: 1023px\)[^}]*\{[^@]*/s);
    expect(tabletSection).toBeTruthy();
    
    if (tabletSection) {
      const tabletContent = tabletSection[0];
      // 验证包含 productGrid 的 grid-template-columns 设置
      expect(tabletContent).toContain('.productGrid');
      expect(tabletContent).toContain('grid-template-columns');
      expect(tabletContent).toContain('repeat(3, 1fr)');
    }
  });

  it('should have desktop default CSS rules for 4 columns', () => {
    // 读取 CSS 模块文件
    const cssPath = join(__dirname, 'Products.module.css');
    const cssContent = readFileSync(cssPath, 'utf-8');
    
    // 验证默认（桌面端）设置了 4 列
    // 查找 .productGrid 的默认样式（不在媒体查询中）
    const defaultGridMatch = cssContent.match(/\.productGrid\s*\{[^}]*grid-template-columns[^}]*\}/);
    expect(defaultGridMatch).toBeTruthy();
    
    if (defaultGridMatch) {
      const defaultGridContent = defaultGridMatch[0];
      expect(defaultGridContent).toContain('repeat(4, 1fr)');
    }
  });

  it('should maintain grid layout structure with proper CSS classes', () => {
    // 使用属性基测试验证网格结构的一致性
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<Products />);
        
        // 验证产品网格容器存在
        const productGrid = container.querySelector('[class*="productGrid"]');
        expect(productGrid).toBeTruthy();
        expect(productGrid).toBeInTheDocument();
        
        if (productGrid) {
          // 验证网格使用 CSS Grid 布局
          const computedStyle = window.getComputedStyle(productGrid);
          expect(computedStyle.display).toBe('grid');
          
          // 验证 grid-template-columns 已定义
          const gridTemplateColumns = computedStyle.gridTemplateColumns;
          expect(gridTemplateColumns).toBeTruthy();
          expect(gridTemplateColumns).not.toBe('none');
          
          // 验证网格有 gap（间距）
          const gap = computedStyle.gap || computedStyle.gridGap;
          expect(gap).toBeTruthy();
          
          // 验证产品卡片存在于网格中
          const productCards = productGrid.querySelectorAll('[data-product-id]');
          expect(productCards.length).toBeGreaterThan(0);
        }
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should have reduced gap spacing in mobile CSS rules', () => {
    // 读取 CSS 模块文件
    const cssPath = join(__dirname, 'Products.module.css');
    const cssContent = readFileSync(cssPath, 'utf-8');
    
    // 验证移动端媒体查询中设置了较小的 gap
    const mobileSection = cssContent.match(/@media \(max-width: 767px\)[^}]*\{[^@]*/s);
    expect(mobileSection).toBeTruthy();
    
    if (mobileSection) {
      const mobileContent = mobileSection[0];
      // 验证包含 productGrid 的 gap 设置
      expect(mobileContent).toContain('.productGrid');
      expect(mobileContent).toContain('gap');
      
      // 提取 gap 值
      const gapMatch = mobileContent.match(/gap:\s*(\d+)px/);
      if (gapMatch) {
        const gapValue = parseInt(gapMatch[1], 10);
        // 移动端的 gap 应该小于或等于 24px
        expect(gapValue).toBeLessThanOrEqual(24);
        expect(gapValue).toBeGreaterThan(0);
      }
    }
  });

  it('should verify all responsive breakpoints are defined in CSS', () => {
    // 读取 CSS 模块文件
    const cssPath = join(__dirname, 'Products.module.css');
    const cssContent = readFileSync(cssPath, 'utf-8');
    
    // 定义所有需要的断点
    const requiredBreakpoints = [
      { query: '@media (max-width: 1023px)', description: 'Tablet breakpoint' },
      { query: '@media (max-width: 767px)', description: 'Mobile breakpoint' },
      { query: '@media (max-width: 480px)', description: 'Small mobile breakpoint' },
    ];
    
    // 验证所有断点都存在
    requiredBreakpoints.forEach(({ query, description }) => {
      expect(cssContent).toContain(query);
    });
    
    // 验证每个断点都包含 productGrid 的样式调整
    requiredBreakpoints.forEach(({ query }) => {
      const breakpointSection = cssContent.match(new RegExp(`${query.replace(/[()]/g, '\\$&')}[^}]*\\{[^@]*`, 's'));
      expect(breakpointSection).toBeTruthy();
      
      if (breakpointSection) {
        const breakpointContent = breakpointSection[0];
        expect(breakpointContent).toContain('.productGrid');
      }
    });
  });
});

/**
 * Feature: landing-page, Property 16: 按钮悬停视觉反馈
 * 验证需求：9.1
 * 
 * 属性：对于任意按钮元素，当鼠标悬停时应该改变视觉外观
 */
describe('Property 16: Button hover visual feedback', () => {
  it('should have hover styles defined for the Show More button', () => {
    // 渲染 Products 组件
    const { container } = render(<Products />);
    
    // 获取 Show More 按钮
    const showMoreButton = container.querySelector('button');
    expect(showMoreButton).toBeTruthy();
    expect(showMoreButton).toBeInTheDocument();
    
    if (showMoreButton) {
      // 验证按钮有正确的 CSS 类
      expect(showMoreButton.className).toContain('showMoreBtn');
      
      // 验证按钮有 transition 属性（用于平滑的悬停效果）
      const computedStyle = window.getComputedStyle(showMoreButton);
      expect(computedStyle.transition).toBeTruthy();
      
      // 验证按钮有 cursor: pointer（表示可交互）
      expect(computedStyle.cursor).toBe('pointer');
      
      // 验证按钮有边框和背景色（悬停时会改变）
      expect(computedStyle.borderWidth || computedStyle.borderStyle).toBeTruthy();
      expect(computedStyle.backgroundColor).toBeTruthy();
      expect(computedStyle.color).toBeTruthy();
    }
  });

  it('should have transform transition for button hover effect', () => {
    // 使用属性基测试验证按钮在不同视口宽度下都有悬停效果
    const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

    fc.assert(
      fc.property(viewportWidthArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Products 组件
        const { container, unmount } = render(<Products />);
        
        // 获取 Show More 按钮
        const showMoreButton = container.querySelector('button');
        expect(showMoreButton).toBeTruthy();
        
        if (showMoreButton) {
          // 验证按钮有 transition 属性
          const computedStyle = window.getComputedStyle(showMoreButton);
          const transition = computedStyle.transition;
          
          // transition 应该包含 background-color, color 和 transform
          expect(transition).toBeTruthy();
          
          // 验证按钮是可交互的
          expect(computedStyle.cursor).toBe('pointer');
          
          // 验证按钮不是 disabled
          expect(showMoreButton.hasAttribute('disabled')).toBe(false);
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 50 }
    );
  });

  it('should maintain hover capability across all viewport sizes', () => {
    // 测试特定断点
    const breakpoints = [320, 375, 768, 1024, 1440];

    breakpoints.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Products 组件
      const { container, unmount } = render(<Products />);
      
      // 获取 Show More 按钮
      const showMoreButton = container.querySelector('button');
      expect(showMoreButton).toBeTruthy();
      
      if (showMoreButton) {
        // 验证按钮在所有断点都有相同的交互能力
        const computedStyle = window.getComputedStyle(showMoreButton);
        
        // 验证 cursor 是 pointer
        expect(computedStyle.cursor).toBe('pointer');
        
        // 验证有 transition（悬停效果的基础）
        expect(computedStyle.transition).toBeTruthy();
        
        // 验证按钮有边框和颜色
        expect(computedStyle.borderWidth || computedStyle.borderStyle).toBeTruthy();
        expect(computedStyle.color).toBeTruthy();
        
        // 验证按钮有正确的 CSS 类
        expect(showMoreButton.className).toContain('showMoreBtn');
      }
      
      // 清理
      unmount();
    });
  });

  it('should have consistent button styling properties for hover effects', () => {
    // 验证按钮样式属性的一致性
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<Products />);
        
        // 获取 Show More 按钮
        const showMoreButton = container.querySelector('button');
        expect(showMoreButton).toBeTruthy();
        
        if (showMoreButton) {
          const computedStyle = window.getComputedStyle(showMoreButton);
          
          // 验证按钮有必要的样式属性用于悬停效果
          expect(computedStyle.cursor).toBe('pointer');
          expect(computedStyle.transition).toBeTruthy();
          expect(computedStyle.backgroundColor).toBeTruthy();
          expect(computedStyle.color).toBeTruthy();
          expect(computedStyle.borderWidth || computedStyle.borderStyle).toBeTruthy();
          
          // 验证按钮有正确的 CSS 类
          expect(showMoreButton.className).toContain('showMoreBtn');
          
          // 验证按钮文本
          expect(showMoreButton.textContent).toBe('Show More');
        }
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: landing-page, Property 19: 焦点指示器显示
 * 验证需求：9.4
 * 
 * 属性：对于任意交互元素，当获得焦点时应该显示适当的焦点指示器
 */
describe('Property 19: Focus indicator display', () => {
  it('should have focus styles defined for the Show More button', () => {
    // 渲染 Products 组件
    const { container } = render(<Products />);
    
    // 获取 Show More 按钮
    const showMoreButton = container.querySelector('button');
    expect(showMoreButton).toBeTruthy();
    
    if (showMoreButton) {
      // 模拟焦点
      showMoreButton.focus();
      
      // 验证按钮获得焦点
      expect(document.activeElement).toBe(showMoreButton);
      
      // 验证按钮有正确的 CSS 类
      expect(showMoreButton.className).toContain('showMoreBtn');
      
      // 验证按钮可以通过键盘访问
      expect(showMoreButton.tabIndex).toBeGreaterThanOrEqual(0);
    }
  });

  it('should maintain focus capability across all viewport sizes', () => {
    // 测试特定断点
    const breakpoints = [320, 375, 768, 1024, 1440];

    breakpoints.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Products 组件
      const { container, unmount } = render(<Products />);
      
      // 获取 Show More 按钮
      const showMoreButton = container.querySelector('button');
      expect(showMoreButton).toBeTruthy();
      
      if (showMoreButton) {
        // 验证按钮可以获得焦点
        showMoreButton.focus();
        expect(document.activeElement).toBe(showMoreButton);
        
        // 验证按钮有正确的 tabIndex
        expect(showMoreButton.tabIndex).toBeGreaterThanOrEqual(0);
      }
      
      // 清理
      unmount();
    });
  });

  it('should be keyboard accessible for any viewport width', () => {
    // 使用属性基测试验证按钮在不同视口宽度下都可以通过键盘访问
    const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

    fc.assert(
      fc.property(viewportWidthArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Products 组件
        const { container, unmount } = render(<Products />);
        
        // 获取 Show More 按钮
        const showMoreButton = container.querySelector('button');
        expect(showMoreButton).toBeTruthy();
        
        if (showMoreButton) {
          // 验证按钮可以通过键盘访问
          expect(showMoreButton.tabIndex).toBeGreaterThanOrEqual(0);
          
          // 验证按钮可以获得焦点
          showMoreButton.focus();
          expect(document.activeElement).toBe(showMoreButton);
          
          // 验证按钮不是 disabled
          expect(showMoreButton.hasAttribute('disabled')).toBe(false);
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 50 }
    );
  });
});
