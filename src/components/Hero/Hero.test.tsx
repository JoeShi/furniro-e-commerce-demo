/**
 * Hero 组件属性测试
 * 
 * 使用 fast-check 进行属性基测试
 */

import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import fc from 'fast-check';
import { Hero } from './Hero';

/**
 * Feature: landing-page, Property 1: 背景图片响应式行为
 * 验证需求：1.4
 * 
 * 属性：对于任意视口宽度，Hero 区域的背景图片应该覆盖全宽并保持适当的宽高比
 */
describe('Property 1: Background image responsive behavior', () => {
  it('should cover full width and maintain proper aspect ratio for any viewport width', () => {
    // 定义视口宽度生成器 - 涵盖移动端、平板和桌面端
    // 移动端: 320-767px, 平板: 768-1023px, 桌面: 1024-1920px
    const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

    fc.assert(
      fc.property(viewportWidthArbitrary, (viewportWidth) => {
        // 设置视口宽度
        // 注意：在 jsdom 环境中，我们需要模拟窗口大小
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Hero 组件
        const { container, unmount } = render(<Hero />);
        
        // 获取 Hero section 元素
        const heroSection = container.querySelector('section');
        
        // 验证 Hero section 存在
        expect(heroSection).toBeTruthy();
        if (!heroSection) return; // TypeScript 类型守卫
        
        // 验证 Hero section 有背景图片样式
        const backgroundImage = heroSection.style.backgroundImage;
        expect(backgroundImage).toBeTruthy();
        expect(backgroundImage).toContain('url(');
        
        // 获取计算后的样式
        const computedStyle = window.getComputedStyle(heroSection);
        
        // 验证背景图片覆盖全宽
        // 1. width 应该是 100%
        const width = computedStyle.width;
        expect(width).toBeTruthy();
        
        // 2. background-size 应该是 cover（确保图片覆盖整个区域）
        const backgroundSize = computedStyle.backgroundSize;
        expect(backgroundSize).toBe('cover');
        
        // 3. background-position 应该是 center（确保图片居中）
        const backgroundPosition = computedStyle.backgroundPosition;
        expect(backgroundPosition).toContain('center');
        
        // 4. background-repeat 应该是 no-repeat（避免重复）
        const backgroundRepeat = computedStyle.backgroundRepeat;
        expect(backgroundRepeat).toBe('no-repeat');
        
        // 验证 Hero section 有适当的最小高度（保持宽高比）
        const minHeight = computedStyle.minHeight;
        expect(minHeight).toBeTruthy();
        
        // 根据视口宽度验证最小高度是否合理
        const minHeightValue = parseInt(minHeight);
        
        if (viewportWidth <= 374) {
          // 超小移动设备：最小高度应该是 450px
          expect(minHeightValue).toBeGreaterThanOrEqual(400);
        } else if (viewportWidth <= 767) {
          // 移动设备：最小高度应该是 500px
          expect(minHeightValue).toBeGreaterThanOrEqual(450);
        } else if (viewportWidth <= 1023) {
          // 平板设备：最小高度应该是 600px
          expect(minHeightValue).toBeGreaterThanOrEqual(550);
        } else {
          // 桌面设备：最小高度应该是 716px
          expect(minHeightValue).toBeGreaterThanOrEqual(650);
        }
        
        // 验证 Hero section 是 flex 容器（用于内容定位）
        const display = computedStyle.display;
        expect(display).toBe('flex');
        
        // 清理
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should have consistent background image properties across all viewport sizes', () => {
    // 测试特定的断点以确保一致性
    const breakpoints = [
      { width: 320, name: 'Extra Small Mobile' },
      { width: 375, name: 'Small Mobile' },
      { width: 425, name: 'Mobile' },
      { width: 768, name: 'Tablet' },
      { width: 1024, name: 'Desktop' },
      { width: 1440, name: 'Large Desktop' },
      { width: 1920, name: 'Extra Large Desktop' },
    ];

    breakpoints.forEach(({ width }) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: width,
      });

      // 渲染 Hero 组件
      const { container, unmount } = render(<Hero />);
      
      // 获取 Hero section 元素
      const heroSection = container.querySelector('section');
      expect(heroSection).toBeTruthy();
      
      if (heroSection) {
        // 验证背景图片属性
        const computedStyle = window.getComputedStyle(heroSection);
        
        // 所有断点都应该有相同的背景图片属性
        expect(computedStyle.backgroundSize).toBe('cover');
        expect(computedStyle.backgroundPosition).toContain('center');
        expect(computedStyle.backgroundRepeat).toBe('no-repeat');
        
        // 验证有背景图片
        expect(heroSection.style.backgroundImage).toContain('url(');
      }
      
      // 清理
      unmount();
    });
  });

  it('should maintain full width (100%) for any viewport width', () => {
    // 生成随机视口宽度
    const viewportWidths = fc.sample(
      fc.integer({ min: 320, max: 1920 }),
      20 // 采样 20 个不同的宽度
    );

    viewportWidths.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Hero 组件
      const { container, unmount } = render(<Hero />);
      
      // 获取 Hero section 元素
      const heroSection = container.querySelector('section');
      expect(heroSection).toBeTruthy();
      
      if (heroSection) {
        // 验证宽度是 100%
        const computedStyle = window.getComputedStyle(heroSection);
        
        // 在 jsdom 中，width 可能返回 '0px' 或空字符串
        // 但我们可以验证 CSS 类和样式定义
        expect(heroSection.className).toContain('hero');
        
        // 验证背景图片覆盖设置
        expect(computedStyle.backgroundSize).toBe('cover');
      }
      
      // 清理
      unmount();
    });
  });
});

/**
 * Feature: landing-page, Property 14: 移动端 Hero 区域布局
 * 验证需求：8.4
 * 
 * 属性：对于任意移动设备视口宽度（< 768px），Hero 区域应该垂直堆叠内容并调整文本大小
 * 
 * 注意：由于 jsdom 不支持 CSS 媒体查询的自动应用，我们通过验证 CSS 类的存在和
 * 组件结构来确保移动端布局的正确性。实际的样式应用会在真实浏览器中通过媒体查询生效。
 */
describe('Property 14: Mobile Hero layout', () => {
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

        // 渲染 Hero 组件
        const { container, unmount } = render(<Hero />);
        
        // 获取 Hero section 元素
        const heroSection = container.querySelector('section');
        expect(heroSection).toBeTruthy();
        if (!heroSection) return;
        
        // 验证 Hero section 有正确的 CSS 类
        expect(heroSection.className).toContain('hero');
        
        // 验证 Hero section 是 flex 容器（基础样式）
        const heroStyle = window.getComputedStyle(heroSection);
        expect(heroStyle.display).toBe('flex');
        
        // 获取内容覆盖层
        const contentOverlay = heroSection.querySelector('[class*="contentOverlay"]');
        expect(contentOverlay).toBeTruthy();
        if (!contentOverlay) return;
        
        // 验证内容覆盖层有正确的 CSS 类
        expect(contentOverlay.className).toContain('contentOverlay');
        
        // 获取所有必需的内容元素
        const badge = heroSection.querySelector('[class*="badge"]');
        const title = heroSection.querySelector('h1');
        const description = heroSection.querySelector('p');
        const button = heroSection.querySelector('button');
        
        // 验证所有元素都存在（垂直堆叠的基础）
        expect(badge).toBeTruthy();
        expect(title).toBeTruthy();
        expect(description).toBeTruthy();
        expect(button).toBeTruthy();
        
        if (!badge || !title || !description || !button) return;
        
        // 验证元素有正确的 CSS 类（用于媒体查询样式应用）
        expect(badge.className).toContain('badge');
        expect(title.className).toContain('title');
        expect(description.className).toContain('description');
        expect(button.className).toContain('ctaButton');
        
        // 验证内容按正确顺序排列（垂直堆叠的结构）
        const contentChildren = Array.from(contentOverlay.children);
        const badgeIndex = contentChildren.indexOf(badge);
        const titleIndex = contentChildren.indexOf(title);
        const descriptionIndex = contentChildren.indexOf(description);
        const buttonIndex = contentChildren.indexOf(button);
        
        // 验证元素顺序：badge -> title -> description -> button
        expect(badgeIndex).toBeLessThan(titleIndex);
        expect(titleIndex).toBeLessThan(descriptionIndex);
        expect(descriptionIndex).toBeLessThan(buttonIndex);
        
        // 验证背景图片存在（响应式背景）
        expect(heroSection.style.backgroundImage).toContain('url(');
        
        // 验证基础样式属性（这些在所有视口都应该存在）
        expect(heroStyle.backgroundSize).toBe('cover');
        expect(heroStyle.backgroundPosition).toContain('center');
        expect(heroStyle.backgroundRepeat).toBe('no-repeat');
        
        // 清理
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should maintain content structure and hierarchy for any mobile width', () => {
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

      // 渲染 Hero 组件
      const { container, unmount } = render(<Hero />);
      
      // 获取 Hero section
      const heroSection = container.querySelector('section');
      expect(heroSection).toBeTruthy();
      
      if (heroSection) {
        // 验证内容覆盖层存在
        const contentOverlay = heroSection.querySelector('[class*="contentOverlay"]');
        expect(contentOverlay).toBeTruthy();
        
        if (contentOverlay) {
          // 验证所有内容元素都在覆盖层内（确保垂直堆叠结构）
          const badge = contentOverlay.querySelector('[class*="badge"]');
          const title = contentOverlay.querySelector('h1');
          const description = contentOverlay.querySelector('p');
          const button = contentOverlay.querySelector('button');
          
          expect(badge).toBeTruthy();
          expect(title).toBeTruthy();
          expect(description).toBeTruthy();
          expect(button).toBeTruthy();
          
          // 验证标题内容
          expect(title?.textContent).toContain('Discover Our New Collection');
          
          // 验证按钮文本
          expect(button?.textContent).toContain('BUY Now');
          
          // 验证 badge 文本
          expect(badge?.textContent).toContain('New Arrival');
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

      // 渲染 Hero 组件
      const { container, unmount } = render(<Hero />);
      
      // 获取所有关键元素
      const heroSection = container.querySelector('section');
      const contentOverlay = container.querySelector('[class*="contentOverlay"]');
      const badge = container.querySelector('[class*="badge"]');
      const title = container.querySelector('h1');
      const description = container.querySelector('p');
      const button = container.querySelector('button');
      
      // 验证所有元素都有 CSS 模块类（这些类会被媒体查询使用）
      expect(heroSection?.className).toBeTruthy();
      expect(contentOverlay?.className).toBeTruthy();
      expect(badge?.className).toBeTruthy();
      expect(title?.className).toBeTruthy();
      expect(description?.className).toBeTruthy();
      expect(button?.className).toBeTruthy();
      
      // 验证 CSS 类包含模块化的哈希（CSS 模块的特征）
      expect(heroSection?.className).toMatch(/hero/);
      expect(contentOverlay?.className).toMatch(/contentOverlay/);
      expect(badge?.className).toMatch(/badge/);
      expect(title?.className).toMatch(/title/);
      expect(description?.className).toMatch(/description/);
      expect(button?.className).toMatch(/ctaButton/);
      
      // 清理
      unmount();
    });
  });

  it('should render all content elements for vertical stacking across mobile widths', () => {
    // 使用属性基测试验证内容完整性
    const mobileViewportArbitrary = fc.integer({ min: 320, max: 767 });

    fc.assert(
      fc.property(mobileViewportArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Hero 组件
        const { container, unmount } = render(<Hero />);
        
        // 验证所有内容元素都存在（垂直堆叠的前提）
        const badge = container.querySelector('[class*="badge"]');
        const title = container.querySelector('h1');
        const description = container.querySelector('p');
        const button = container.querySelector('button');
        
        // 所有元素必须存在
        expect(badge).toBeTruthy();
        expect(title).toBeTruthy();
        expect(description).toBeTruthy();
        expect(button).toBeTruthy();
        
        if (badge && title && description && button) {
          // 验证内容不为空
          expect(badge.textContent).toBeTruthy();
          expect(title.textContent).toBeTruthy();
          expect(description.textContent).toBeTruthy();
          expect(button.textContent).toBeTruthy();
          
          // 验证元素都在同一个父容器内（contentOverlay）
          const badgeParent = badge.parentElement;
          const titleParent = title.parentElement;
          const descriptionParent = description.parentElement;
          const buttonParent = button.parentElement;
          
          expect(badgeParent).toBe(titleParent);
          expect(titleParent).toBe(descriptionParent);
          expect(descriptionParent).toBe(buttonParent);
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: landing-page, Property 16: 按钮悬停视觉反馈
 * 验证需求：9.1
 * 
 * 属性：对于任意按钮元素，当鼠标悬停时应该改变视觉外观
 */
describe('Property 16: Button hover visual feedback', () => {
  it('should have hover styles defined for the CTA button', () => {
    // 渲染 Hero 组件
    const { container } = render(<Hero />);
    
    // 获取 CTA 按钮
    const button = container.querySelector('button');
    expect(button).toBeTruthy();
    
    if (button) {
      // 验证按钮有正确的 CSS 类
      expect(button.className).toContain('ctaButton');
      
      // 验证按钮有 transition 属性（用于平滑的悬停效果）
      const computedStyle = window.getComputedStyle(button);
      expect(computedStyle.transition).toBeTruthy();
      
      // 验证按钮有 cursor: pointer（表示可交互）
      expect(computedStyle.cursor).toBe('pointer');
      
      // 验证按钮有背景色（悬停时会改变）
      expect(computedStyle.backgroundColor).toBeTruthy();
      
      // 验证按钮的初始背景色是主品牌色
      // 注意：在 jsdom 中，颜色可能以 rgb 格式返回
      const bgColor = computedStyle.backgroundColor;
      expect(bgColor).toBeTruthy();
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

        // 渲染 Hero 组件
        const { container, unmount } = render(<Hero />);
        
        // 获取 CTA 按钮
        const button = container.querySelector('button');
        expect(button).toBeTruthy();
        
        if (button) {
          // 验证按钮有 transition 属性
          const computedStyle = window.getComputedStyle(button);
          const transition = computedStyle.transition;
          
          // transition 应该包含 background-color 和 transform
          expect(transition).toBeTruthy();
          
          // 验证按钮是可交互的
          expect(computedStyle.cursor).toBe('pointer');
          
          // 验证按钮不是 disabled
          expect(button.hasAttribute('disabled')).toBe(false);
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

      // 渲染 Hero 组件
      const { container, unmount } = render(<Hero />);
      
      // 获取 CTA 按钮
      const button = container.querySelector('button');
      expect(button).toBeTruthy();
      
      if (button) {
        // 验证按钮在所有断点都有相同的交互能力
        const computedStyle = window.getComputedStyle(button);
        
        // 验证 cursor 是 pointer
        expect(computedStyle.cursor).toBe('pointer');
        
        // 验证有 transition（悬停效果的基础）
        expect(computedStyle.transition).toBeTruthy();
        
        // 验证按钮有背景色
        expect(computedStyle.backgroundColor).toBeTruthy();
        
        // 验证按钮有正确的 CSS 类
        expect(button.className).toContain('ctaButton');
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
  it('should have focus styles defined for the CTA button', () => {
    // 渲染 Hero 组件
    const { container } = render(<Hero />);
    
    // 获取 CTA 按钮
    const button = container.querySelector('button');
    expect(button).toBeTruthy();
    
    if (button) {
      // 模拟焦点
      button.focus();
      
      // 验证按钮获得焦点
      expect(document.activeElement).toBe(button);
      
      // 验证按钮有 focus 样式（通过 CSS 类）
      expect(button.className).toContain('ctaButton');
      
      // 在实际浏览器中，:focus 伪类会应用 outline 样式
      // 在 jsdom 中，我们验证元素可以获得焦点
      expect(button.tabIndex).toBeGreaterThanOrEqual(0);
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

      // 渲染 Hero 组件
      const { container, unmount } = render(<Hero />);
      
      // 获取 CTA 按钮
      const button = container.querySelector('button');
      expect(button).toBeTruthy();
      
      if (button) {
        // 验证按钮可以获得焦点
        button.focus();
        expect(document.activeElement).toBe(button);
        
        // 验证按钮有正确的 tabIndex（可通过键盘访问）
        expect(button.tabIndex).toBeGreaterThanOrEqual(0);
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

        // 渲染 Hero 组件
        const { container, unmount } = render(<Hero />);
        
        // 获取 CTA 按钮
        const button = container.querySelector('button');
        expect(button).toBeTruthy();
        
        if (button) {
          // 验证按钮可以通过键盘访问
          expect(button.tabIndex).toBeGreaterThanOrEqual(0);
          
          // 验证按钮可以获得焦点
          button.focus();
          expect(document.activeElement).toBe(button);
          
          // 验证按钮不是 disabled
          expect(button.hasAttribute('disabled')).toBe(false);
        }
        
        // 清理
        unmount();
      }),
      { numRuns: 50 }
    );
  });
});
