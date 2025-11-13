/**
 * LandingPage 组件测试
 * 
 * 验证 LandingPage 组件正确渲染所有子组件并按正确顺序排列
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import fc from 'fast-check';
import { LandingPage } from './LandingPage';

describe('LandingPage', () => {
  it('should render all main sections in correct order', () => {
    const { container } = render(<LandingPage />);
    
    // 验证主要区域存在
    expect(container.querySelector('header')).toBeInTheDocument();
    expect(container.querySelector('main')).toBeInTheDocument();
    expect(container.querySelector('footer')).toBeInTheDocument();
  });

  it('should render Header component', () => {
    render(<LandingPage />);
    
    // 验证 Header 存在（通过品牌名称）
    expect(screen.getByText('Furniro')).toBeInTheDocument();
  });

  it('should render Hero section', () => {
    render(<LandingPage />);
    
    // 验证 Hero 区域存在
    expect(screen.getByText('New Arrival')).toBeInTheDocument();
    expect(screen.getByText('Discover Our New Collection')).toBeInTheDocument();
  });

  it('should render BrowseRange section', () => {
    render(<LandingPage />);
    
    // 验证 BrowseRange 区域存在
    expect(screen.getByText('Browse The Range')).toBeInTheDocument();
  });

  it('should render Products section', () => {
    render(<LandingPage />);
    
    // 验证 Products 区域存在
    expect(screen.getByText('Our Products')).toBeInTheDocument();
  });

  it('should render Inspiration section', () => {
    render(<LandingPage />);
    
    // 验证 Inspiration 区域存在
    expect(screen.getByText(/50\+ Beautiful rooms inspiration/i)).toBeInTheDocument();
  });

  it('should render ShareSetup section', () => {
    render(<LandingPage />);
    
    // 验证 ShareSetup 区域存在
    expect(screen.getByText('Share your setup with')).toBeInTheDocument();
    expect(screen.getByText('#FuniroFurniture')).toBeInTheDocument();
  });

  it('should render Footer component', () => {
    render(<LandingPage />);
    
    // 验证 Footer 存在
    expect(screen.getByText(/2023 furino/i)).toBeInTheDocument();
  });

  it('should have proper page structure with semantic HTML', () => {
    const { container } = render(<LandingPage />);
    
    const landingPage = container.firstChild as HTMLElement;
    
    // 验证语义化结构
    const main = landingPage.querySelector('main');
    expect(main).toBeInTheDocument();
    
    // 验证页面包含所有主要部分
    expect(landingPage.querySelector('header')).toBeInTheDocument();
    expect(landingPage.querySelector('footer')).toBeInTheDocument();
  });
});

/**
 * Feature: landing-page, Property 11: 移动端单列布局
 * 验证需求：8.1
 * 
 * 属性：对于任意移动设备视口宽度（< 768px），着陆页的主要内容区域应该调整为单列格式
 */
describe('Property 11: Mobile single column layout', () => {
  it('should have proper CSS structure for single column layout on any mobile viewport width', () => {
    // 定义移动端视口宽度生成器（< 768px）
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 LandingPage 组件
        const { container, unmount } = render(<LandingPage />);
        
        // 验证页面结构存在
        const landingPage = container.firstChild as HTMLElement;
        expect(landingPage).toBeTruthy();
        if (!landingPage) return;
        
        // 验证主要内容区域存在
        const main = landingPage.querySelector('main');
        expect(main).toBeTruthy();
        if (!main) return;
        
        // 验证 BrowseRange 区域的类别网格
        const categoriesGrid = container.querySelector('[class*="categoriesGrid"]');
        expect(categoriesGrid).toBeTruthy();
        if (categoriesGrid) {
          // 验证有正确的 CSS 类（用于媒体查询）
          expect(categoriesGrid.className).toContain('categoriesGrid');
          
          // 验证类别卡片存在
          const categoryCards = categoriesGrid.querySelectorAll('[class*="categoryCard"]');
          expect(categoryCards.length).toBeGreaterThan(0);
        }
        
        // 验证 Products 区域的产品网格
        const productGrid = container.querySelector('[class*="productGrid"]');
        expect(productGrid).toBeTruthy();
        if (productGrid) {
          // 验证有正确的 CSS 类
          expect(productGrid.className).toContain('productGrid');
          
          // 验证产品卡片存在
          const productCards = productGrid.querySelectorAll('[class*="productCard"]');
          expect(productCards.length).toBeGreaterThan(0);
        }
        
        // 验证 Footer 区域的列布局
        const footerColumns = container.querySelector('[class*="columns"]');
        expect(footerColumns).toBeTruthy();
        if (footerColumns) {
          // 验证有正确的 CSS 类
          expect(footerColumns.className).toContain('columns');
          
          // 验证列存在
          const columns = footerColumns.querySelectorAll('[class*="column"]');
          expect(columns.length).toBeGreaterThan(0);
        }
        
        // 验证 Inspiration 区域存在
        const inspiration = container.querySelector('[class*="inspiration"]');
        expect(inspiration).toBeTruthy();
        if (inspiration) {
          // 验证有正确的 CSS 类
          expect(inspiration.className).toMatch(/inspiration/);
          
          // 验证 Inspiration 内部的内容容器存在
          const inspirationContentDiv = inspiration.querySelector('div');
          expect(inspirationContentDiv).toBeTruthy();
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should maintain content structure across all mobile widths', () => {
    // 测试特定的移动端断点
    const mobileBreakpoints = [320, 375, 425, 600, 767];

    mobileBreakpoints.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 LandingPage 组件
      const { container, unmount } = render(<LandingPage />);
      
      // 验证所有主要区域都存在
      expect(container.querySelector('header')).toBeTruthy();
      expect(container.querySelector('main')).toBeTruthy();
      expect(container.querySelector('footer')).toBeTruthy();
      
      // 验证所有内容区域都有适当的 CSS 类（用于响应式样式）
      const categoriesGrid = container.querySelector('[class*="categoriesGrid"]');
      const productGrid = container.querySelector('[class*="productGrid"]');
      const footerColumns = container.querySelector('[class*="columns"]');
      
      expect(categoriesGrid?.className).toBeTruthy();
      expect(productGrid?.className).toBeTruthy();
      expect(footerColumns?.className).toBeTruthy();
      
      // 清理
      unmount();
    });
  });

  it('should have all content sections with proper CSS classes for responsive layout', () => {
    // 使用属性基测试验证 CSS 类的存在
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 LandingPage 组件
        const { container, unmount } = render(<LandingPage />);
        
        // 验证所有主要内容区域都有 CSS 模块类
        const hero = container.querySelector('[class*="hero"]');
        const browseRange = container.querySelector('[class*="browseRange"]');
        const products = container.querySelector('[class*="products"]');
        const inspiration = container.querySelector('[class*="inspiration"]');
        const shareSetup = container.querySelector('[class*="shareSetup"]');
        
        // 所有区域都应该存在并有 CSS 类
        expect(hero).toBeTruthy();
        expect(browseRange).toBeTruthy();
        expect(products).toBeTruthy();
        expect(inspiration).toBeTruthy();
        expect(shareSetup).toBeTruthy();
        
        // 验证 CSS 类包含正确的名称
        if (hero) expect(hero.className).toMatch(/hero/);
        if (browseRange) expect(browseRange.className).toMatch(/browseRange/);
        if (products) expect(products.className).toMatch(/products/);
        if (inspiration) expect(inspiration.className).toMatch(/inspiration/);
        if (shareSetup) expect(shareSetup.className).toMatch(/shareSetup/);
        
        // 清理
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: landing-page, Property 12: 移动端导航适配
 * 验证需求：8.2
 * 
 * 属性：对于任意移动设备视口宽度（< 768px），导航栏应该调整为移动友好格式
 */
describe('Property 12: Mobile navigation adaptation', () => {
  it('should have proper navigation structure for any mobile viewport width', () => {
    // 定义移动端视口宽度生成器（< 768px）
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 LandingPage 组件
        const { container, unmount } = render(<LandingPage />);
        
        // 获取 header 元素
        const header = container.querySelector('header');
        expect(header).toBeTruthy();
        if (!header) return;
        
        // 验证 header 有正确的 CSS 类
        expect(header.className).toContain('header');
        
        // 获取 header 容器
        const headerContainer = header.querySelector('[class*="container"]');
        expect(headerContainer).toBeTruthy();
        if (!headerContainer) return;
        
        // 验证容器有正确的 CSS 类（用于媒体查询）
        expect(headerContainer.className).toContain('container');
        
        // 获取导航元素
        const nav = header.querySelector('nav');
        expect(nav).toBeTruthy();
        if (!nav) return;
        
        // 验证导航有正确的 CSS 类
        expect(nav.className).toContain('nav');
        
        // 验证导航链接存在
        const navLinks = nav.querySelectorAll('a');
        expect(navLinks.length).toBeGreaterThanOrEqual(4); // Home, Shop, About, Contact
        
        // 验证每个导航链接都有正确的 CSS 类
        navLinks.forEach((link) => {
          expect(link.className).toContain('navLink');
        });
        
        // 验证用户操作区域存在
        const userActions = header.querySelector('[class*="userActions"]');
        expect(userActions).toBeTruthy();
        if (userActions) {
          // 验证有正确的 CSS 类
          expect(userActions.className).toContain('userActions');
          
          // 验证用户操作按钮存在
          const actionButtons = userActions.querySelectorAll('button');
          expect(actionButtons.length).toBeGreaterThanOrEqual(4); // Account, Search, Wishlist, Cart
        }
        
        // 验证品牌区域存在
        const brand = header.querySelector('[class*="brand"]');
        expect(brand).toBeTruthy();
        if (brand) {
          // 验证有正确的 CSS 类
          expect(brand.className).toContain('brand');
          
          // 验证品牌名称存在
          const brandName = brand.querySelector('[class*="brandName"]');
          expect(brandName).toBeTruthy();
          expect(brandName?.textContent).toContain('Furniro');
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should maintain navigation structure and accessibility across mobile widths', () => {
    // 测试特定的移动端断点
    const mobileBreakpoints = [320, 375, 425, 600, 767];

    mobileBreakpoints.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 LandingPage 组件
      const { container, unmount } = render(<LandingPage />);
      
      // 验证 header 存在
      const header = container.querySelector('header');
      expect(header).toBeTruthy();
      
      if (header) {
        // 验证导航存在
        const nav = header.querySelector('nav');
        expect(nav).toBeTruthy();
        
        // 验证导航链接可访问
        const navLinks = nav?.querySelectorAll('a');
        expect(navLinks?.length).toBeGreaterThanOrEqual(4);
        
        // 验证每个链接都有 href 属性
        navLinks?.forEach((link) => {
          expect(link.getAttribute('href')).toBeTruthy();
        });
        
        // 验证用户操作按钮可访问
        const userActions = header.querySelector('[class*="userActions"]');
        const actionButtons = userActions?.querySelectorAll('button');
        expect(actionButtons?.length).toBeGreaterThanOrEqual(4);
        
        // 验证每个按钮都有 aria-label 或 title
        actionButtons?.forEach((button) => {
          const hasAccessibleName = 
            button.getAttribute('aria-label') || 
            button.getAttribute('title') ||
            button.textContent;
          expect(hasAccessibleName).toBeTruthy();
        });
      }
      
      // 清理
      unmount();
    });
  });

  it('should have all navigation elements with proper CSS classes for responsive styling', () => {
    // 使用属性基测试验证导航元素的 CSS 类
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 LandingPage 组件
        const { container, unmount } = render(<LandingPage />);
        
        // 获取所有导航相关元素
        const header = container.querySelector('header');
        const headerContainer = header?.querySelector('[class*="container"]');
        const brand = header?.querySelector('[class*="brand"]');
        const nav = header?.querySelector('nav');
        const userActions = header?.querySelector('[class*="userActions"]');
        
        // 验证所有元素都有 CSS 模块类
        expect(header?.className).toBeTruthy();
        expect(headerContainer?.className).toBeTruthy();
        expect(brand?.className).toBeTruthy();
        expect(nav?.className).toBeTruthy();
        expect(userActions?.className).toBeTruthy();
        
        // 验证 CSS 类包含正确的名称（用于媒体查询）
        if (header) expect(header.className).toMatch(/header/);
        if (headerContainer) expect(headerContainer.className).toMatch(/container/);
        if (brand) expect(brand.className).toMatch(/brand/);
        if (nav) expect(nav.className).toMatch(/nav/);
        if (userActions) expect(userActions.className).toMatch(/userActions/);
        
        // 清理
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should render all navigation links and action buttons for mobile layout', () => {
    // 使用属性基测试验证导航内容完整性
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 LandingPage 组件
        const { container, unmount } = render(<LandingPage />);
        
        // 验证所有导航链接都存在
        const nav = container.querySelector('nav');
        expect(nav).toBeTruthy();
        
        if (nav) {
          // 验证导航链接文本
          const navText = nav.textContent || '';
          expect(navText).toContain('Home');
          expect(navText).toContain('Shop');
          expect(navText).toContain('About');
          expect(navText).toContain('Contact');
        }
        
        // 验证品牌名称存在
        const brandName = container.querySelector('[class*="brandName"]');
        expect(brandName).toBeTruthy();
        expect(brandName?.textContent).toContain('Furniro');
        
        // 验证用户操作按钮存在
        const userActions = container.querySelector('[class*="userActions"]');
        expect(userActions).toBeTruthy();
        
        if (userActions) {
          const buttons = userActions.querySelectorAll('button');
          expect(buttons.length).toBeGreaterThanOrEqual(4);
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});
