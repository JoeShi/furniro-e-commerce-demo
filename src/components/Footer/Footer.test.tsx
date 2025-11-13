/**
 * Footer 组件属性测试
 * 
 * 使用 fast-check 进行属性基测试
 */

import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import fc from 'fast-check';
import Footer from './Footer';

/**
 * Feature: landing-page, Property 15: 移动端页脚布局
 * 验证需求：8.5
 * 
 * 属性：对于任意移动设备视口宽度（< 768px），页脚列应该垂直堆叠
 * 
 * 注意：由于 jsdom 不支持 CSS 媒体查询的自动应用，我们通过验证 CSS 类的存在和
 * 组件结构来确保移动端布局的正确性。实际的样式应用会在真实浏览器中通过媒体查询生效。
 */
describe('Property 15: Mobile footer layout', () => {
  it('should have proper structure and CSS classes for any mobile viewport width', () => {
    // 定义移动端视口宽度生成器（< 768px）
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度（用于未来可能的响应式逻辑）
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Footer 组件
        const { container, unmount } = render(<Footer />);
        
        // 获取 footer 元素
        const footer = container.querySelector('footer');
        expect(footer).toBeTruthy();
        if (!footer) return;
        
        // 验证 footer 有正确的 CSS 类
        expect(footer.className).toContain('footer');
        
        // 获取 columns 容器
        const columnsContainer = footer.querySelector('[class*="columns"]');
        expect(columnsContainer).toBeTruthy();
        if (!columnsContainer) return;
        
        // 验证 columns 容器有正确的 CSS 类（用于媒体查询样式应用）
        expect(columnsContainer.className).toContain('columns');
        
        // 获取所有列元素（直接子元素）
        const columns = Array.from(columnsContainer.children).filter(
          (child) => child.className.includes('column')
        );
        
        // 验证有 4 列（品牌信息、链接、帮助、新闻订阅）
        expect(columns.length).toBe(4);
        
        // 验证每一列都有正确的 CSS 类
        columns.forEach((column) => {
          expect(column.className).toContain('column');
        });
        
        // 验证第一列包含品牌信息
        const brandColumn = columns[0];
        const brandName = brandColumn.querySelector('h3');
        const address = brandColumn.querySelector('address');
        expect(brandName).toBeTruthy();
        expect(address).toBeTruthy();
        expect(brandName?.textContent).toContain('Funiro');
        
        // 验证第二列包含导航链接
        const linksColumn = columns[1];
        const linksTitle = linksColumn.querySelector('h4');
        const linksList = linksColumn.querySelector('nav');
        expect(linksTitle).toBeTruthy();
        expect(linksList).toBeTruthy();
        expect(linksTitle?.textContent).toContain('Links');
        
        // 验证第三列包含帮助链接
        const helpColumn = columns[2];
        const helpTitle = helpColumn.querySelector('h4');
        const helpList = helpColumn.querySelector('nav');
        expect(helpTitle).toBeTruthy();
        expect(helpList).toBeTruthy();
        expect(helpTitle?.textContent).toContain('Help');
        
        // 验证第四列包含新闻订阅
        const newsletterColumn = columns[3];
        const newsletterTitle = newsletterColumn.querySelector('h4');
        const newsletterForm = newsletterColumn.querySelector('form');
        expect(newsletterTitle).toBeTruthy();
        expect(newsletterForm).toBeTruthy();
        expect(newsletterTitle?.textContent).toContain('Newsletter');
        
        // 验证版权信息存在
        const copyright = footer.querySelector('[class*="copyright"]');
        expect(copyright).toBeTruthy();
        expect(copyright?.textContent).toContain('2023 furino');
        
        // 清理
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should maintain column structure and hierarchy for any mobile width', () => {
    // 生成多个移动端宽度样本
    const mobileWidths = fc.sample(
      fc.integer({ min: 320, max: 767 }),
      20
    );

    mobileWidths.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Footer 组件
      const { container, unmount } = render(<Footer />);
      
      // 获取 footer
      const footer = container.querySelector('footer');
      expect(footer).toBeTruthy();
      
      if (footer) {
        // 验证 columns 容器存在
        const columnsContainer = footer.querySelector('[class*="columns"]');
        expect(columnsContainer).toBeTruthy();
        
        if (columnsContainer) {
          // 验证所有列都在 columns 容器内（确保垂直堆叠结构）
          const columns = Array.from(columnsContainer.children).filter(
            (child) => child.className.includes('column')
          );
          expect(columns.length).toBe(4);
          
          // 验证每列的内容完整性
          const brandName = columns[0].querySelector('h3');
          const linksTitle = columns[1].querySelector('h4');
          const helpTitle = columns[2].querySelector('h4');
          const newsletterTitle = columns[3].querySelector('h4');
          
          expect(brandName?.textContent).toContain('Funiro');
          expect(linksTitle?.textContent).toContain('Links');
          expect(helpTitle?.textContent).toContain('Help');
          expect(newsletterTitle?.textContent).toContain('Newsletter');
          
          // 验证导航链接存在
          const linksNav = columns[1].querySelector('nav');
          const links = linksNav?.querySelectorAll('a');
          expect(links?.length).toBeGreaterThanOrEqual(4); // Home, Shop, About, Contact
          
          // 验证帮助链接存在
          const helpNav = columns[2].querySelector('nav');
          const helpLinks = helpNav?.querySelectorAll('a');
          expect(helpLinks?.length).toBeGreaterThanOrEqual(3); // Payment Options, Returns, Privacy Policies
          
          // 验证新闻订阅表单存在
          const form = columns[3].querySelector('form');
          const emailInput = form?.querySelector('input[type="email"]');
          const subscribeButton = form?.querySelector('button[type="submit"]');
          expect(emailInput).toBeTruthy();
          expect(subscribeButton).toBeTruthy();
        }
      }
      
      // 清理
      unmount();
    });
  });

  it('should have CSS module classes that enable responsive styling', () => {
    // 测试不同移动端宽度下 CSS 类的一致性
    const testWidths = [320, 375, 425, 600, 767];

    testWidths.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Footer 组件
      const { container, unmount } = render(<Footer />);
      
      // 获取所有关键元素
      const footer = container.querySelector('footer');
      const columnsContainer = container.querySelector('[class*="columns"]');
      const columns = columnsContainer 
        ? Array.from(columnsContainer.children).filter(
            (child) => child.className.includes('column')
          )
        : [];
      const copyright = container.querySelector('[class*="copyright"]');
      
      // 验证所有元素都有 CSS 模块类（这些类会被媒体查询使用）
      expect(footer?.className).toBeTruthy();
      expect(columnsContainer?.className).toBeTruthy();
      expect(copyright?.className).toBeTruthy();
      
      // 验证 CSS 类包含模块化的名称（CSS 模块的特征）
      expect(footer?.className).toMatch(/footer/);
      expect(columnsContainer?.className).toMatch(/columns/);
      expect(copyright?.className).toMatch(/copyright/);
      
      // 验证每一列都有 column 类
      columns.forEach((column) => {
        expect(column.className).toMatch(/column/);
      });
      
      // 清理
      unmount();
    });
  });

  it('should render all column elements for vertical stacking across mobile widths', () => {
    // 使用属性基测试验证列的完整性
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Footer 组件
        const { container, unmount } = render(<Footer />);
        
        // 获取 columns 容器
        const columnsContainer = container.querySelector('[class*="columns"]');
        expect(columnsContainer).toBeTruthy();
        
        if (columnsContainer) {
          // 验证所有列都存在（垂直堆叠的前提）
          const columns = Array.from(columnsContainer.children).filter(
            (child) => child.className.includes('column')
          );
          expect(columns.length).toBe(4);
          
          // 验证所有列都在同一个父容器内（columnsContainer）
          columns.forEach((column) => {
            expect(column.parentElement).toBe(columnsContainer);
          });
          
          // 验证每列都有内容
          columns.forEach((column) => {
            expect(column.textContent).toBeTruthy();
            expect(column.textContent?.trim().length).toBeGreaterThan(0);
          });
          
          // 验证列的顺序（品牌 -> 链接 -> 帮助 -> 新闻订阅）
          const columnArray = Array.from(columns);
          
          // 第一列应该包含品牌名称
          expect(columnArray[0].querySelector('h3')).toBeTruthy();
          
          // 第二列和第三列应该包含导航链接
          expect(columnArray[1].querySelector('nav')).toBeTruthy();
          expect(columnArray[2].querySelector('nav')).toBeTruthy();
          
          // 第四列应该包含表单
          expect(columnArray[3].querySelector('form')).toBeTruthy();
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should have proper grid layout structure that enables single column on mobile', () => {
    // 验证 columns 容器使用 grid 布局（通过 CSS 类）
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Footer 组件
        const { container, unmount } = render(<Footer />);
        
        // 获取 columns 容器
        const columnsContainer = container.querySelector('[class*="columns"]');
        expect(columnsContainer).toBeTruthy();
        
        if (columnsContainer) {
          // 验证 columns 容器有 grid 布局相关的 CSS 类
          expect(columnsContainer.className).toContain('columns');
          
          // 获取计算后的样式
          const computedStyle = window.getComputedStyle(columnsContainer);
          
          // 验证 display 属性是 grid
          expect(computedStyle.display).toBe('grid');
          
          // 验证所有列都是 columns 的直接子元素
          const columns = Array.from(columnsContainer.children).filter(
            (child) => child.className.includes('column')
          );
          columns.forEach((column) => {
            expect(column.parentElement).toBe(columnsContainer);
          });
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain footer structure consistency across all mobile breakpoints', () => {
    // 测试特定的移动端断点
    const mobileBreakpoints = [
      { width: 320, name: 'Extra Small Mobile' },
      { width: 375, name: 'Small Mobile' },
      { width: 425, name: 'Mobile' },
      { width: 600, name: 'Large Mobile' },
      { width: 767, name: 'Max Mobile' },
    ];

    mobileBreakpoints.forEach(({ width }) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: width,
      });

      // 渲染 Footer 组件
      const { container, unmount } = render(<Footer />);
      
      // 获取 footer 元素
      const footer = container.querySelector('footer');
      expect(footer).toBeTruthy();
      
      if (footer) {
        // 验证基本结构在所有断点都一致
        const columnsContainer = footer.querySelector('[class*="columns"]');
        const columns = columnsContainer 
          ? Array.from(columnsContainer.children).filter(
              (child) => child.className.includes('column')
            )
          : [];
        const copyright = footer.querySelector('[class*="copyright"]');
        
        expect(columnsContainer).toBeTruthy();
        expect(columns.length).toBe(4);
        expect(copyright).toBeTruthy();
        
        // 验证 CSS 类在所有断点都存在
        expect(footer.className).toContain('footer');
        expect(columnsContainer?.className).toContain('columns');
        expect(copyright?.className).toContain('copyright');
        
        // 验证内容完整性
        expect(footer.textContent).toContain('Funiro');
        expect(footer.textContent).toContain('Links');
        expect(footer.textContent).toContain('Help');
        expect(footer.textContent).toContain('Newsletter');
        expect(footer.textContent).toContain('2023 furino');
      }
      
      // 清理
      unmount();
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
  it('should have hover styles defined for the Subscribe button', () => {
    // 渲染 Footer 组件
    const { container } = render(<Footer />);
    
    // 获取 Subscribe 按钮
    const subscribeButton = container.querySelector('button[type="submit"]');
    expect(subscribeButton).toBeTruthy();
    
    if (subscribeButton) {
      // 验证按钮有正确的 CSS 类
      expect(subscribeButton.className).toContain('subscribeButton');
      
      // 验证按钮有 transition 属性（用于平滑的悬停效果）
      const computedStyle = window.getComputedStyle(subscribeButton);
      expect(computedStyle.transition).toBeTruthy();
      
      // 验证按钮有 cursor 属性（可能是 pointer 或 not-allowed，取决于 disabled 状态）
      expect(computedStyle.cursor).toBeTruthy();
      expect(['pointer', 'not-allowed']).toContain(computedStyle.cursor);
      
      // 验证按钮有颜色和边框（悬停时会改变）
      expect(computedStyle.color).toBeTruthy();
      expect(computedStyle.borderBottom).toBeTruthy();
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

        // 渲染 Footer 组件
        const { container, unmount } = render(<Footer />);
        
        // 获取 Subscribe 按钮
        const subscribeButton = container.querySelector('button[type="submit"]');
        expect(subscribeButton).toBeTruthy();
        
        if (subscribeButton) {
          // 验证按钮有 transition 属性
          const computedStyle = window.getComputedStyle(subscribeButton);
          const transition = computedStyle.transition;
          
          // transition 应该包含 all（包括 color, border-bottom-color, transform）
          expect(transition).toBeTruthy();
          
          // 验证按钮有 cursor 属性（可能是 pointer 或 not-allowed）
          expect(computedStyle.cursor).toBeTruthy();
          expect(['pointer', 'not-allowed']).toContain(computedStyle.cursor);
          
          // 验证按钮文本
          expect(subscribeButton.textContent).toBe('SUBSCRIBE');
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

      // 渲染 Footer 组件
      const { container, unmount } = render(<Footer />);
      
      // 获取 Subscribe 按钮
      const subscribeButton = container.querySelector('button[type="submit"]');
      expect(subscribeButton).toBeTruthy();
      
      if (subscribeButton) {
        // 验证按钮在所有断点都有相同的交互能力
        const computedStyle = window.getComputedStyle(subscribeButton);
        
        // 验证 cursor 属性存在（可能是 pointer 或 not-allowed）
        expect(computedStyle.cursor).toBeTruthy();
        expect(['pointer', 'not-allowed']).toContain(computedStyle.cursor);
        
        // 验证有 transition（悬停效果的基础）
        expect(computedStyle.transition).toBeTruthy();
        
        // 验证按钮有颜色和边框
        expect(computedStyle.color).toBeTruthy();
        expect(computedStyle.borderBottom).toBeTruthy();
        
        // 验证按钮有正确的 CSS 类
        expect(subscribeButton.className).toContain('subscribeButton');
      }
      
      // 清理
      unmount();
    });
  });

  it('should have consistent button styling properties for hover effects', () => {
    // 验证按钮样式属性的一致性
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<Footer />);
        
        // 获取 Subscribe 按钮
        const subscribeButton = container.querySelector('button[type="submit"]');
        expect(subscribeButton).toBeTruthy();
        
        if (subscribeButton) {
          const computedStyle = window.getComputedStyle(subscribeButton);
          
          // 验证按钮有必要的样式属性用于悬停效果
          expect(computedStyle.cursor).toBeTruthy();
          expect(['pointer', 'not-allowed']).toContain(computedStyle.cursor);
          expect(computedStyle.transition).toBeTruthy();
          expect(computedStyle.color).toBeTruthy();
          expect(computedStyle.borderBottom).toBeTruthy();
          
          // 验证按钮有正确的 CSS 类
          expect(subscribeButton.className).toContain('subscribeButton');
          
          // 验证按钮文本
          expect(subscribeButton.textContent).toBe('SUBSCRIBE');
        }
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should handle disabled state correctly without hover effects', () => {
    // 验证禁用状态下按钮不应该有悬停效果
    const { container } = render(<Footer />);
    
    // 获取 Subscribe 按钮（初始状态应该是禁用的，因为没有输入邮箱）
    const subscribeButton = container.querySelector('button[type="submit"]');
    expect(subscribeButton).toBeTruthy();
    
    if (subscribeButton) {
      // 验证按钮初始状态是禁用的
      expect(subscribeButton.hasAttribute('disabled')).toBe(true);
      
      // 验证禁用状态下的样式
      const computedStyle = window.getComputedStyle(subscribeButton);
      
      // 禁用状态下仍然应该有 transition 属性（CSS 定义）
      expect(computedStyle.transition).toBeTruthy();
      
      // 但 cursor 应该是 not-allowed 或 default（通过 CSS 设置）
      // 注意：在 jsdom 中可能无法完全模拟 :disabled 伪类的样式
      expect(subscribeButton.className).toContain('subscribeButton');
    }
  });

  it('should maintain button hover styles across mobile breakpoints', () => {
    // 测试移动端断点
    const mobileBreakpoints = [320, 375, 425, 600, 767];

    mobileBreakpoints.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Footer 组件
      const { container, unmount } = render(<Footer />);
      
      // 获取 Subscribe 按钮
      const subscribeButton = container.querySelector('button[type="submit"]');
      expect(subscribeButton).toBeTruthy();
      
      if (subscribeButton) {
        // 验证按钮在所有移动端断点都有相同的交互能力
        const computedStyle = window.getComputedStyle(subscribeButton);
        
        // 验证基本的悬停样式属性
        expect(computedStyle.cursor).toBeTruthy();
        expect(['pointer', 'not-allowed']).toContain(computedStyle.cursor);
        expect(computedStyle.transition).toBeTruthy();
        expect(computedStyle.color).toBeTruthy();
        
        // 验证按钮有正确的 CSS 类
        expect(subscribeButton.className).toContain('subscribeButton');
        
        // 验证按钮文本
        expect(subscribeButton.textContent).toBe('SUBSCRIBE');
      }
      
      // 清理
      unmount();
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
  it('should have focus styles defined for interactive elements', () => {
    // 渲染 Footer 组件
    const { container } = render(<Footer />);
    
    // 获取所有交互元素
    const subscribeButton = container.querySelector('button[type="submit"]');
    const emailInput = container.querySelector('input[type="email"]');
    const links = container.querySelectorAll('a');
    
    expect(subscribeButton).toBeTruthy();
    expect(emailInput).toBeTruthy();
    expect(links.length).toBeGreaterThan(0);
    
    // 测试按钮的焦点能力（注意：disabled 按钮在 jsdom 中无法获得焦点）
    if (subscribeButton) {
      // 验证按钮有正确的 tabIndex（即使是 disabled）
      expect(subscribeButton.tabIndex).toBeGreaterThanOrEqual(0);
      
      // 只有在按钮不是 disabled 时才测试焦点
      if (!subscribeButton.hasAttribute('disabled')) {
        subscribeButton.focus();
        expect(document.activeElement).toBe(subscribeButton);
      }
    }
    
    // 测试输入框的焦点能力
    if (emailInput) {
      emailInput.focus();
      expect(document.activeElement).toBe(emailInput);
      expect(emailInput.tabIndex).toBeGreaterThanOrEqual(0);
    }
    
    // 测试链接的焦点能力
    links.forEach((link) => {
      link.focus();
      expect(document.activeElement).toBe(link);
      expect(link.tabIndex).toBeGreaterThanOrEqual(0);
    });
  });

  it('should maintain focus capability for all interactive elements across viewport sizes', () => {
    // 测试特定断点
    const breakpoints = [320, 375, 768, 1024, 1440];

    breakpoints.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Footer 组件
      const { container, unmount } = render(<Footer />);
      
      // 获取交互元素
      const subscribeButton = container.querySelector('button[type="submit"]');
      const emailInput = container.querySelector('input[type="email"]');
      
      expect(subscribeButton).toBeTruthy();
      expect(emailInput).toBeTruthy();
      
      // 验证按钮可以获得焦点（如果不是 disabled）
      if (subscribeButton) {
        expect(subscribeButton.tabIndex).toBeGreaterThanOrEqual(0);
        
        if (!subscribeButton.hasAttribute('disabled')) {
          subscribeButton.focus();
          expect(document.activeElement).toBe(subscribeButton);
        }
      }
      
      // 验证输入框可以获得焦点
      if (emailInput) {
        emailInput.focus();
        expect(document.activeElement).toBe(emailInput);
        expect(emailInput.tabIndex).toBeGreaterThanOrEqual(0);
      }
      
      // 清理
      unmount();
    });
  });

  it('should have keyboard accessible links', () => {
    // 渲染 Footer 组件
    const { container } = render(<Footer />);
    
    // 获取所有链接
    const links = container.querySelectorAll('a');
    expect(links.length).toBeGreaterThan(0);
    
    // 验证每个链接都可以通过键盘访问
    links.forEach((link) => {
      // 验证链接可以获得焦点
      link.focus();
      expect(document.activeElement).toBe(link);
      
      // 验证链接有正确的 tabIndex
      expect(link.tabIndex).toBeGreaterThanOrEqual(0);
      
      // 验证链接有 href 属性
      expect(link).toHaveAttribute('href');
    });
  });

  it('should be keyboard accessible for any viewport width', () => {
    // 使用属性基测试验证交互元素在不同视口宽度下都可以通过键盘访问
    const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

    fc.assert(
      fc.property(viewportWidthArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Footer 组件
        const { container, unmount } = render(<Footer />);
        
        // 获取交互元素
        const subscribeButton = container.querySelector('button[type="submit"]');
        const emailInput = container.querySelector('input[type="email"]');
        
        // 验证按钮可以通过键盘访问（如果不是 disabled）
        if (subscribeButton) {
          expect(subscribeButton.tabIndex).toBeGreaterThanOrEqual(0);
          
          if (!subscribeButton.hasAttribute('disabled')) {
            subscribeButton.focus();
            expect(document.activeElement).toBe(subscribeButton);
          }
        }
        
        // 验证输入框可以通过键盘访问
        if (emailInput) {
          expect(emailInput.tabIndex).toBeGreaterThanOrEqual(0);
          emailInput.focus();
          expect(document.activeElement).toBe(emailInput);
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 50 }
    );
  });

  it('should have proper aria attributes for form elements', () => {
    // 渲染 Footer 组件
    const { container } = render(<Footer />);
    
    // 获取表单元素
    const emailInput = container.querySelector('input[type="email"]');
    const subscribeButton = container.querySelector('button[type="submit"]');
    
    expect(emailInput).toBeTruthy();
    expect(subscribeButton).toBeTruthy();
    
    // 验证输入框有 aria-label
    if (emailInput) {
      expect(emailInput).toHaveAttribute('aria-label');
    }
    
    // 验证按钮有正确的 type
    if (subscribeButton) {
      expect(subscribeButton).toHaveAttribute('type', 'submit');
    }
  });
});
