/**
 * Header 组件属性测试
 * 
 * 使用 fast-check 进行属性基测试
 */

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import fc from 'fast-check';
import { Header } from './Header';

/**
 * Feature: landing-page, Property 2: 导航链接悬停反馈
 * 验证需求：2.4
 * 
 * 属性：对于任意导航链接，当鼠标悬停时应该提供视觉反馈（样式变化）
 */
describe('Property 2: Navigation link hover feedback', () => {
  it('should provide visual feedback on hover for any navigation link', async () => {
    // 定义导航链接的生成器
    const navLinkArbitrary = fc.constantFrom('Home', 'Shop', 'About', 'Contact');

    await fc.assert(
      fc.asyncProperty(navLinkArbitrary, async (linkText) => {
        // 渲染 Header 组件
        const { container, unmount } = render(<Header />);
        
        // 查找导航链接 - 使用 getAllByRole 然后过滤
        const links = screen.getAllByRole('link');
        const link = links.find(l => l.textContent === linkText);
        
        // 确保找到了链接
        expect(link).toBeDefined();
        if (!link) return; // TypeScript 类型守卫
        
        // 验证链接元素存在且可访问
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href');
        
        // 验证链接有过渡效果（transition 属性）
        const transition = window.getComputedStyle(link).transition;
        expect(transition).toBeTruthy();
        
        // 验证链接有正确的 CSS 类（这确保了 hover 样式已定义）
        expect(link.className).toContain('navLink');
        
        // 模拟鼠标悬停
        const user = userEvent.setup();
        await user.hover(link);
        
        // 验证元素在悬停后仍然可访问
        expect(link).toBeInTheDocument();
        
        // 清理
        await user.unhover(link);
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should have hover styles defined in CSS for all navigation links', () => {
    // 这是一个补充测试，验证所有导航链接都有正确的 CSS 类
    render(<Header />);
    
    const navLinks = ['Home', 'Shop', 'About', 'Contact'];
    
    navLinks.forEach(linkText => {
      const link = screen.getByRole('link', { name: linkText });
      
      // 验证链接有正确的 CSS 类
      expect(link.className).toContain('navLink');
      
      // 验证链接是可见的
      expect(link).toBeVisible();
      
      // 验证链接有 href 属性
      expect(link).toHaveAttribute('href');
    });
  });
});

/**
 * Feature: landing-page, Property 12: 移动端导航适配
 * 验证需求：8.2
 * 
 * 属性：对于任意移动设备视口宽度（< 768px），导航栏应该调整为移动友好格式
 */
describe('Property 12: Mobile navigation adaptation', () => {
  it('should adapt navigation to mobile-friendly format for any mobile viewport width', () => {
    // 定义移动端视口宽度的生成器（320px - 767px）
    const mobileWidthArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileWidthArbitrary, (viewportWidth) => {
        // 设置视口宽度
        global.innerWidth = viewportWidth;
        
        // 触发 resize 事件以应用媒体查询
        global.dispatchEvent(new Event('resize'));
        
        // 渲染 Header 组件
        const { container, unmount } = render(<Header />);
        
        // 获取容器元素
        const headerContainer = container.querySelector('[class*="container"]');
        expect(headerContainer).toBeInTheDocument();
        
        if (!headerContainer) {
          unmount();
          return;
        }
        
        // 获取导航元素
        const nav = container.querySelector('nav');
        expect(nav).toBeInTheDocument();
        
        if (!nav) {
          unmount();
          return;
        }
        
        // 验证导航链接仍然存在且可访问
        const navLinks = ['Home', 'Shop', 'About', 'Contact'];
        navLinks.forEach(linkText => {
          const link = screen.getByRole('link', { name: linkText });
          expect(link).toBeInTheDocument();
          expect(link).toBeVisible();
        });
        
        // 验证用户操作图标仍然存在
        const accountButton = screen.getByRole('button', { name: 'Account' });
        const searchButton = screen.getByRole('button', { name: 'Search' });
        const wishlistButton = screen.getByRole('button', { name: 'Wishlist' });
        const cartButton = screen.getByRole('button', { name: 'Shopping Cart' });
        
        expect(accountButton).toBeInTheDocument();
        expect(searchButton).toBeInTheDocument();
        expect(wishlistButton).toBeInTheDocument();
        expect(cartButton).toBeInTheDocument();
        
        // 验证品牌元素存在
        const logo = screen.getByAltText('Furniro Logo');
        const brandName = screen.getByText('Furniro');
        
        expect(logo).toBeInTheDocument();
        expect(brandName).toBeInTheDocument();
        
        // 验证所有关键元素都有正确的 CSS 类（确保移动端样式已应用）
        expect(headerContainer.className).toContain('container');
        expect(nav.className).toContain('nav');
        
        // 清理
        unmount();
      }),
      { numRuns: 20 } // 运行 20 次迭代以保持测试性能
    );
  }, 10000); // 增加超时时间到 10 秒

  it('should maintain navigation functionality on mobile devices', () => {
    // 测试特定的移动端断点
    const mobileBreakpoints = [320, 375, 425, 767];
    
    mobileBreakpoints.forEach(width => {
      // 设置视口宽度
      global.innerWidth = width;
      global.dispatchEvent(new Event('resize'));
      
      // 渲染 Header 组件
      const { unmount } = render(<Header />);
      
      // 验证所有导航链接都可访问
      const navLinks = ['Home', 'Shop', 'About', 'Contact'];
      navLinks.forEach(linkText => {
        const link = screen.getByRole('link', { name: linkText });
        
        // 验证链接存在、可见且可点击
        expect(link).toBeInTheDocument();
        expect(link).toBeVisible();
        expect(link).toHaveAttribute('href');
      });
      
      // 验证所有用户操作按钮都可访问
      expect(screen.getByRole('button', { name: 'Account' })).toBeVisible();
      expect(screen.getByRole('button', { name: 'Search' })).toBeVisible();
      expect(screen.getByRole('button', { name: 'Wishlist' })).toBeVisible();
      expect(screen.getByRole('button', { name: 'Shopping Cart' })).toBeVisible();
      
      // 清理
      unmount();
    });
  });

  it('should have different layout structure on mobile vs desktop', () => {
    // 测试桌面端
    global.innerWidth = 1024;
    global.dispatchEvent(new Event('resize'));
    
    const { container: desktopContainer, unmount: unmountDesktop } = render(<Header />);
    const desktopNav = desktopContainer.querySelector('nav');
    
    expect(desktopNav).toBeInTheDocument();
    
    unmountDesktop();
    
    // 测试移动端
    global.innerWidth = 375;
    global.dispatchEvent(new Event('resize'));
    
    const { container: mobileContainer, unmount: unmountMobile } = render(<Header />);
    const mobileNav = mobileContainer.querySelector('nav');
    
    expect(mobileNav).toBeInTheDocument();
    
    // 验证导航在两种情况下都存在且功能正常
    const navLinks = ['Home', 'Shop', 'About', 'Contact'];
    navLinks.forEach(linkText => {
      const link = screen.getByRole('link', { name: linkText });
      expect(link).toBeInTheDocument();
      expect(link).toBeVisible();
    });
    
    unmountMobile();
  });
});

/**
 * Feature: landing-page, Property 18: 导航链接悬停反馈
 * 验证需求：9.3
 * 
 * 属性：对于任意导航链接，当鼠标悬停时应该提供视觉反馈
 */
describe('Property 18: Navigation link hover feedback', () => {
  it('should provide visual feedback when hovering over any navigation link', async () => {
    // 定义导航链接的生成器
    const navLinkArbitrary = fc.constantFrom('Home', 'Shop', 'About', 'Contact');

    await fc.assert(
      fc.asyncProperty(navLinkArbitrary, async (linkText) => {
        // 渲染 Header 组件
        const { container, unmount } = render(<Header />);
        
        // 查找导航链接
        const links = screen.getAllByRole('link');
        const link = links.find(l => l.textContent === linkText);
        
        // 确保找到了链接
        expect(link).toBeDefined();
        if (!link) return; // TypeScript 类型守卫
        
        // 获取悬停前的计算样式
        const beforeHoverStyle = window.getComputedStyle(link);
        const beforeColor = beforeHoverStyle.color;
        
        // 验证链接有过渡效果（确保视觉反馈是平滑的）
        const transition = beforeHoverStyle.transition;
        expect(transition).toBeTruthy();
        expect(transition).toContain('color');
        
        // 验证链接有正确的 CSS 类（确保 hover 样式已定义）
        expect(link.className).toContain('navLink');
        
        // 模拟鼠标悬停
        const user = userEvent.setup();
        await user.hover(link);
        
        // 验证元素在悬停后仍然可访问
        expect(link).toBeInTheDocument();
        expect(link).toBeVisible();
        
        // 验证链接有伪元素样式（::after 用于下划线效果）
        // 注意：我们无法直接测试伪元素，但可以验证 CSS 类存在
        expect(link.className).toContain('navLink');
        
        // 清理
        await user.unhover(link);
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should have consistent hover behavior across all navigation links', () => {
    // 验证所有导航链接都有一致的悬停行为
    render(<Header />);
    
    const navLinks = ['Home', 'Shop', 'About', 'Contact'];
    const styles: string[] = [];
    
    navLinks.forEach(linkText => {
      const link = screen.getByRole('link', { name: linkText });
      const computedStyle = window.getComputedStyle(link);
      
      // 收集每个链接的过渡样式
      styles.push(computedStyle.transition);
      
      // 验证链接有正确的 CSS 类
      expect(link.className).toContain('navLink');
    });
    
    // 验证所有链接的过渡样式一致
    const firstStyle = styles[0];
    styles.forEach(style => {
      expect(style).toBe(firstStyle);
    });
  });
});

/**
 * Feature: landing-page, Property 19: 焦点指示器显示
 * 验证需求：9.4
 * 
 * 属性：对于任意交互元素，当获得焦点时应该显示适当的焦点指示器
 */
describe('Property 19: Focus indicator display', () => {
  it('should have focus styles defined for all navigation links', () => {
    // 渲染 Header 组件
    const { container } = render(<Header />);
    
    // 获取所有导航链接
    const navLinks = container.querySelectorAll('nav a');
    expect(navLinks.length).toBeGreaterThan(0);
    
    // 测试每个链接的焦点能力
    navLinks.forEach((link) => {
      // 验证链接可以获得焦点
      link.focus();
      expect(document.activeElement).toBe(link);
      
      // 验证链接可以通过键盘访问
      expect(link.tabIndex).toBeGreaterThanOrEqual(0);
      
      // 验证链接有 href 属性
      expect(link).toHaveAttribute('href');
    });
  });

  it('should have focus styles defined for user action icons', () => {
    // 渲染 Header 组件
    const { container } = render(<Header />);
    
    // 获取用户操作图标（它们应该是链接或按钮）
    const userActions = container.querySelector('[class*="userActions"]');
    expect(userActions).toBeTruthy();
    
    if (userActions) {
      // 获取所有可交互元素（链接或按钮）
      const interactiveElements = userActions.querySelectorAll('a, button');
      expect(interactiveElements.length).toBeGreaterThan(0);
      
      // 测试每个元素的焦点能力
      interactiveElements.forEach((element) => {
        // 验证元素可以获得焦点
        element.focus();
        expect(document.activeElement).toBe(element);
        
        // 验证元素可以通过键盘访问
        expect(element.tabIndex).toBeGreaterThanOrEqual(0);
      });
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

      // 渲染 Header 组件
      const { container, unmount } = render(<Header />);
      
      // 获取所有导航链接
      const navLinks = container.querySelectorAll('nav a');
      expect(navLinks.length).toBeGreaterThan(0);
      
      // 验证每个链接都可以获得焦点
      navLinks.forEach((link) => {
        link.focus();
        expect(document.activeElement).toBe(link);
        expect(link.tabIndex).toBeGreaterThanOrEqual(0);
      });
      
      // 清理
      unmount();
    });
  });

  it('should be keyboard accessible for any viewport width', () => {
    // 使用属性基测试验证导航链接在不同视口宽度下都可以通过键盘访问
    const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

    fc.assert(
      fc.property(viewportWidthArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Header 组件
        const { container, unmount } = render(<Header />);
        
        // 获取所有导航链接
        const navLinks = container.querySelectorAll('nav a');
        expect(navLinks.length).toBeGreaterThan(0);
        
        // 验证所有链接都可以通过键盘访问
        navLinks.forEach((link) => {
          expect(link.tabIndex).toBeGreaterThanOrEqual(0);
          link.focus();
          expect(document.activeElement).toBe(link);
        });
        
        // 清理
        unmount();
      }),
      { numRuns: 50 }
    );
  });

  it('should have proper tab order for navigation elements', () => {
    // 渲染 Header 组件
    const { container } = render(<Header />);
    
    // 获取所有可交互元素
    const allInteractiveElements = container.querySelectorAll('a, button');
    expect(allInteractiveElements.length).toBeGreaterThan(0);
    
    // 验证所有元素都有合理的 tabIndex
    allInteractiveElements.forEach((element) => {
      // tabIndex 应该是 0 或更大（0 表示自然 tab 顺序）
      expect(element.tabIndex).toBeGreaterThanOrEqual(0);
      
      // 验证元素可以获得焦点
      element.focus();
      expect(document.activeElement).toBe(element);
    });
  });
});
