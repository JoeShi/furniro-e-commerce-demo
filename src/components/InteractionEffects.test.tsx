/**
 * 交互效果属性测试
 * 
 * 使用 fast-check 进行属性基测试
 * 
 * Feature: landing-page, Property 20: 按钮点击反馈
 * 验证需求：9.5
 * 
 * 属性：对于任意按钮元素，当点击时应该提供即时视觉反馈
 */

import { describe, it, expect, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import fc from 'fast-check';
import { Hero } from './Hero/Hero';
import { Products } from './Products/Products';
import { Inspiration } from './Inspiration/Inspiration';
import Footer from './Footer/Footer';

/**
 * 测试按钮点击反馈的通用函数
 * 
 * @param button - 要测试的按钮元素
 * @param buttonName - 按钮名称（用于错误消息）
 */
const testButtonClickFeedback = (button: HTMLElement, buttonName: string) => {
  // 验证按钮存在
  expect(button).toBeTruthy();
  
  // 获取按钮的初始样式
  const initialStyle = window.getComputedStyle(button);
  
  // 验证按钮有 transition 属性（用于平滑的点击反馈）
  expect(initialStyle.transition).toBeTruthy();
  
  // 验证按钮有 cursor: pointer（表示可点击）
  expect(initialStyle.cursor).toBe('pointer');
  
  // 模拟鼠标按下事件（mousedown）
  fireEvent.mouseDown(button);
  
  // 验证按钮在按下时仍然存在且可交互
  expect(button).toBeInTheDocument();
  
  // 模拟鼠标释放事件（mouseup）
  fireEvent.mouseUp(button);
  
  // 验证按钮在释放后仍然存在
  expect(button).toBeInTheDocument();
  
  // 模拟完整的点击事件
  fireEvent.click(button);
  
  // 验证按钮在点击后仍然存在且可交互
  expect(button).toBeInTheDocument();
  expect(button).not.toHaveAttribute('disabled');
};

describe('Property 20: Button click feedback', () => {
  describe('Hero component buttons', () => {
    it('should provide immediate visual feedback when clicking the CTA button', () => {
      // 渲染 Hero 组件
      const { container } = render(<Hero />);
      
      // 获取 CTA 按钮
      const ctaButton = container.querySelector('button');
      expect(ctaButton).toBeTruthy();
      
      if (ctaButton) {
        testButtonClickFeedback(ctaButton, 'Hero CTA button');
        
        // 验证按钮文本
        expect(ctaButton.textContent).toBe('BUY Now');
        
        // 验证按钮有正确的 CSS 类
        expect(ctaButton.className).toContain('ctaButton');
      }
    });

    it('should maintain click feedback capability across all viewport widths', () => {
      // 使用属性基测试验证按钮在不同视口宽度下都有点击反馈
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
          const ctaButton = container.querySelector('button');
          expect(ctaButton).toBeTruthy();
          
          if (ctaButton) {
            // 验证按钮有 transition 属性
            const computedStyle = window.getComputedStyle(ctaButton);
            expect(computedStyle.transition).toBeTruthy();
            expect(computedStyle.cursor).toBe('pointer');
            
            // 模拟点击
            fireEvent.click(ctaButton);
            
            // 验证按钮在点击后仍然可用
            expect(ctaButton).toBeInTheDocument();
            expect(ctaButton).not.toHaveAttribute('disabled');
          }
          
          // 清理
          unmount();
        }),
        { numRuns: 50 }
      );
    });

    it('should handle rapid consecutive clicks correctly', () => {
      // 测试快速连续点击的场景
      const clickCountArbitrary = fc.integer({ min: 1, max: 10 });

      fc.assert(
        fc.property(clickCountArbitrary, (clickCount) => {
          const { container, unmount } = render(<Hero />);
          
          const ctaButton = container.querySelector('button');
          expect(ctaButton).toBeTruthy();
          
          if (ctaButton) {
            // 快速连续点击
            for (let i = 0; i < clickCount; i++) {
              fireEvent.click(ctaButton);
              
              // 验证按钮在每次点击后仍然可用
              expect(ctaButton).toBeInTheDocument();
              expect(ctaButton).not.toHaveAttribute('disabled');
            }
          }
          
          unmount();
        }),
        { numRuns: 50 }
      );
    });
  });

  describe('Products component buttons', () => {
    it('should provide immediate visual feedback when clicking the Show More button', () => {
      // 渲染 Products 组件
      const { container } = render(<Products />);
      
      // 获取 Show More 按钮
      const showMoreButton = container.querySelector('button');
      expect(showMoreButton).toBeTruthy();
      
      if (showMoreButton) {
        testButtonClickFeedback(showMoreButton, 'Show More button');
        
        // 验证按钮文本
        expect(showMoreButton.textContent).toBe('Show More');
        
        // 验证按钮有正确的 CSS 类
        expect(showMoreButton.className).toContain('showMoreBtn');
      }
    });

    it('should maintain click feedback capability across all viewport widths', () => {
      const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

      fc.assert(
        fc.property(viewportWidthArbitrary, (viewportWidth) => {
          Object.defineProperty(window, 'innerWidth', {
            writable: true,
            configurable: true,
            value: viewportWidth,
          });

          const { container, unmount } = render(<Products />);
          
          const showMoreButton = container.querySelector('button');
          expect(showMoreButton).toBeTruthy();
          
          if (showMoreButton) {
            const computedStyle = window.getComputedStyle(showMoreButton);
            expect(computedStyle.transition).toBeTruthy();
            expect(computedStyle.cursor).toBe('pointer');
            
            fireEvent.click(showMoreButton);
            
            expect(showMoreButton).toBeInTheDocument();
            expect(showMoreButton).not.toHaveAttribute('disabled');
          }
          
          unmount();
        }),
        { numRuns: 50 }
      );
    });
  });

  describe('Inspiration component buttons', () => {
    it('should provide immediate visual feedback when clicking the Explore More button', () => {
      const { container } = render(<Inspiration />);
      
      const exploreButton = Array.from(container.querySelectorAll('button')).find(
        btn => btn.textContent === 'Explore More'
      );
      expect(exploreButton).toBeTruthy();
      
      if (exploreButton) {
        testButtonClickFeedback(exploreButton, 'Explore More button');
        
        expect(exploreButton.textContent).toBe('Explore More');
        expect(exploreButton.className).toContain('exploreButton');
      }
    });

    it('should provide immediate visual feedback when clicking navigation buttons', () => {
      const { container } = render(<Inspiration />);
      
      const nextButton = container.querySelector('button[aria-label="Next slide"]');
      const prevButton = container.querySelector('button[aria-label="Previous slide"]');
      
      expect(nextButton).toBeTruthy();
      expect(prevButton).toBeTruthy();
      
      if (nextButton) {
        testButtonClickFeedback(nextButton, 'Next button');
      }
      
      if (prevButton) {
        testButtonClickFeedback(prevButton, 'Previous button');
      }
    });

    it('should provide immediate visual feedback when clicking indicator buttons', () => {
      const { container } = render(<Inspiration />);
      
      const indicatorsContainer = container.querySelector('[class*="indicators"]');
      const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
      
      expect(indicators?.length).toBeGreaterThan(0);
      
      if (indicators) {
        indicators.forEach((indicator, index) => {
          testButtonClickFeedback(indicator as HTMLElement, `Indicator button ${index}`);
          
          // 验证指示器按钮有正确的 aria-label
          expect(indicator).toHaveAttribute('aria-label', `Go to slide ${index + 1}`);
        });
      }
    });

    it('should provide immediate visual feedback when clicking the arrow button', () => {
      const { container } = render(<Inspiration />);
      
      const arrowButton = container.querySelector('button[aria-label="View room details"]');
      expect(arrowButton).toBeTruthy();
      
      if (arrowButton) {
        testButtonClickFeedback(arrowButton, 'Arrow button');
      }
    });

    it('should handle rapid consecutive clicks on navigation buttons', () => {
      const clickCountArbitrary = fc.integer({ min: 1, max: 10 });

      fc.assert(
        fc.property(clickCountArbitrary, (clickCount) => {
          const { container, unmount } = render(<Inspiration />);
          
          const nextButton = container.querySelector('button[aria-label="Next slide"]');
          expect(nextButton).toBeTruthy();
          
          if (nextButton) {
            for (let i = 0; i < clickCount; i++) {
              fireEvent.click(nextButton);
              
              expect(nextButton).toBeInTheDocument();
              expect(nextButton).not.toHaveAttribute('disabled');
            }
          }
          
          unmount();
        }),
        { numRuns: 50 }
      );
    });

    it('should maintain click feedback for all buttons across viewport widths', () => {
      const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

      fc.assert(
        fc.property(viewportWidthArbitrary, (viewportWidth) => {
          Object.defineProperty(window, 'innerWidth', {
            writable: true,
            configurable: true,
            value: viewportWidth,
          });

          const { container, unmount } = render(<Inspiration />);
          
          const exploreButton = Array.from(container.querySelectorAll('button')).find(
            btn => btn.textContent === 'Explore More'
          );
          const nextButton = container.querySelector('button[aria-label="Next slide"]');
          const prevButton = container.querySelector('button[aria-label="Previous slide"]');
          
          const allButtons = [exploreButton, nextButton, prevButton].filter(Boolean);
          
          allButtons.forEach((button) => {
            if (button) {
              const computedStyle = window.getComputedStyle(button);
              expect(computedStyle.transition).toBeTruthy();
              expect(computedStyle.cursor).toBe('pointer');
              
              fireEvent.click(button);
              
              expect(button).toBeInTheDocument();
              expect(button).not.toHaveAttribute('disabled');
            }
          });
          
          unmount();
        }),
        { numRuns: 50 }
      );
    });
  });

  describe('Footer component buttons', () => {
    it('should provide immediate visual feedback when clicking the Subscribe button', () => {
      const { container } = render(<Footer />);
      
      const subscribeButton = container.querySelector('button[type="submit"]');
      expect(subscribeButton).toBeTruthy();
      
      if (subscribeButton) {
        // 注意：Subscribe 按钮初始状态是 disabled（因为没有输入邮箱）
        // 所以我们需要先输入有效的邮箱
        const emailInput = container.querySelector('input[type="email"]');
        expect(emailInput).toBeTruthy();
        
        if (emailInput) {
          // 输入有效的邮箱
          fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
          
          // 现在按钮应该是启用的
          expect(subscribeButton).not.toHaveAttribute('disabled');
          
          // 验证按钮文本
          expect(subscribeButton.textContent).toBe('SUBSCRIBE');
          
          // 验证按钮有正确的 CSS 类
          expect(subscribeButton.className).toContain('subscribeButton');
          
          // 获取启用状态下的样式
          const enabledStyle = window.getComputedStyle(subscribeButton);
          
          // 验证按钮有 transition 属性
          expect(enabledStyle.transition).toBeTruthy();
          
          // 验证按钮有 cursor: pointer（表示可点击）
          expect(enabledStyle.cursor).toBe('pointer');
          
          // 模拟鼠标按下事件（mousedown）
          fireEvent.mouseDown(subscribeButton);
          expect(subscribeButton).toBeInTheDocument();
          
          // 模拟鼠标释放事件（mouseup）
          fireEvent.mouseUp(subscribeButton);
          expect(subscribeButton).toBeInTheDocument();
          
          // 模拟完整的点击事件（这会触发表单提交并清空邮箱，导致按钮被禁用）
          fireEvent.click(subscribeButton);
          
          // 验证按钮在点击后仍然存在（但可能被禁用了，因为邮箱被清空）
          expect(subscribeButton).toBeInTheDocument();
        }
      }
    });

    it('should handle form submission with click feedback', () => {
      const { container } = render(<Footer />);
      
      const subscribeButton = container.querySelector('button[type="submit"]');
      const emailInput = container.querySelector('input[type="email"]');
      
      expect(subscribeButton).toBeTruthy();
      expect(emailInput).toBeTruthy();
      
      if (subscribeButton && emailInput) {
        // 输入有效的邮箱
        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        
        // 验证按钮启用
        expect(subscribeButton).not.toHaveAttribute('disabled');
        
        // 模拟表单提交（通过点击按钮）
        fireEvent.click(subscribeButton);
        
        // 验证按钮在提交后仍然存在
        expect(subscribeButton).toBeInTheDocument();
      }
    });

    it('should maintain click feedback capability across viewport widths', () => {
      const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

      fc.assert(
        fc.property(viewportWidthArbitrary, (viewportWidth) => {
          Object.defineProperty(window, 'innerWidth', {
            writable: true,
            configurable: true,
            value: viewportWidth,
          });

          const { container, unmount } = render(<Footer />);
          
          const subscribeButton = container.querySelector('button[type="submit"]');
          const emailInput = container.querySelector('input[type="email"]');
          
          expect(subscribeButton).toBeTruthy();
          expect(emailInput).toBeTruthy();
          
          if (subscribeButton && emailInput) {
            // 输入有效的邮箱
            fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
            
            // 验证按钮有 transition 属性
            const computedStyle = window.getComputedStyle(subscribeButton);
            expect(computedStyle.transition).toBeTruthy();
            
            // 验证按钮启用后有 cursor: pointer
            if (!subscribeButton.hasAttribute('disabled')) {
              expect(computedStyle.cursor).toBe('pointer');
              
              // 模拟点击
              fireEvent.click(subscribeButton);
              
              // 验证按钮在点击后仍然存在
              expect(subscribeButton).toBeInTheDocument();
            }
          }
          
          unmount();
        }),
        { numRuns: 50 }
      );
    });

    it('should not provide click feedback when button is disabled', () => {
      const { container } = render(<Footer />);
      
      const subscribeButton = container.querySelector('button[type="submit"]');
      expect(subscribeButton).toBeTruthy();
      
      if (subscribeButton) {
        // 验证按钮初始状态是 disabled（没有输入邮箱）
        expect(subscribeButton).toHaveAttribute('disabled');
        
        // 验证 disabled 按钮仍然有 transition 属性（CSS 定义）
        const computedStyle = window.getComputedStyle(subscribeButton);
        expect(computedStyle.transition).toBeTruthy();
        
        // 尝试点击 disabled 按钮
        fireEvent.click(subscribeButton);
        
        // 验证按钮仍然是 disabled
        expect(subscribeButton).toHaveAttribute('disabled');
      }
    });
  });

  describe('Cross-component button click feedback consistency', () => {
    it('should have consistent click feedback properties across all buttons', () => {
      // 渲染所有组件
      const heroContainer = render(<Hero />).container;
      const productsContainer = render(<Products />).container;
      const inspirationContainer = render(<Inspiration />).container;
      const footerContainer = render(<Footer />).container;
      
      // 收集所有按钮
      const allButtons: HTMLElement[] = [];
      
      // Hero 按钮
      const heroButton = heroContainer.querySelector('button');
      if (heroButton) allButtons.push(heroButton);
      
      // Products 按钮
      const productsButton = productsContainer.querySelector('button');
      if (productsButton) allButtons.push(productsButton);
      
      // Inspiration 按钮
      const inspirationButtons = inspirationContainer.querySelectorAll('button');
      inspirationButtons.forEach(btn => allButtons.push(btn as HTMLElement));
      
      // Footer 按钮（需要先启用）
      const footerEmailInput = footerContainer.querySelector('input[type="email"]');
      if (footerEmailInput) {
        fireEvent.change(footerEmailInput, { target: { value: 'test@example.com' } });
      }
      const footerButton = footerContainer.querySelector('button[type="submit"]');
      if (footerButton && !footerButton.hasAttribute('disabled')) {
        allButtons.push(footerButton);
      }
      
      // 验证所有按钮都有一致的点击反馈属性
      allButtons.forEach((button) => {
        const computedStyle = window.getComputedStyle(button);
        
        // 所有按钮都应该有 transition 属性
        expect(computedStyle.transition).toBeTruthy();
        
        // 所有启用的按钮都应该有 cursor: pointer
        if (!button.hasAttribute('disabled')) {
          expect(computedStyle.cursor).toBe('pointer');
        }
        
        // 所有按钮都应该可以被点击（即使是 disabled 的也会触发事件）
        fireEvent.click(button);
        expect(button).toBeInTheDocument();
      });
    });

    it('should handle mixed button interactions across components', () => {
      // 使用属性基测试验证混合交互场景
      const interactionSequenceArbitrary = fc.array(
        fc.oneof(
          fc.record({ component: fc.constant('hero' as const) }),
          fc.record({ component: fc.constant('products' as const) }),
          fc.record({ component: fc.constant('inspiration' as const), action: fc.constant('next' as const) }),
          fc.record({ component: fc.constant('inspiration' as const), action: fc.constant('prev' as const) }),
          fc.record({ component: fc.constant('footer' as const) })
        ),
        { minLength: 1, maxLength: 10 }
      );

      fc.assert(
        fc.property(interactionSequenceArbitrary, (interactionSequence) => {
          // 渲染所有组件
          const { container: heroContainer, unmount: unmountHero } = render(<Hero />);
          const { container: productsContainer, unmount: unmountProducts } = render(<Products />);
          const { container: inspirationContainer, unmount: unmountInspiration } = render(<Inspiration />);
          const { container: footerContainer, unmount: unmountFooter } = render(<Footer />);
          
          // 准备 Footer 按钮（输入邮箱）
          const footerEmailInput = footerContainer.querySelector('input[type="email"]');
          if (footerEmailInput) {
            fireEvent.change(footerEmailInput, { target: { value: 'test@example.com' } });
          }
          
          // 执行交互序列
          for (const interaction of interactionSequence) {
            if (interaction.component === 'hero') {
              const button = heroContainer.querySelector('button');
              if (button) {
                fireEvent.click(button);
                expect(button).toBeInTheDocument();
              }
            } else if (interaction.component === 'products') {
              const button = productsContainer.querySelector('button');
              if (button) {
                fireEvent.click(button);
                expect(button).toBeInTheDocument();
              }
            } else if (interaction.component === 'inspiration') {
              if ('action' in interaction) {
                const button = interaction.action === 'next'
                  ? inspirationContainer.querySelector('button[aria-label="Next slide"]')
                  : inspirationContainer.querySelector('button[aria-label="Previous slide"]');
                if (button) {
                  fireEvent.click(button);
                  expect(button).toBeInTheDocument();
                }
              }
            } else if (interaction.component === 'footer') {
              const button = footerContainer.querySelector('button[type="submit"]');
              if (button && !button.hasAttribute('disabled')) {
                fireEvent.click(button);
                expect(button).toBeInTheDocument();
              }
            }
          }
          
          // 清理
          unmountHero();
          unmountProducts();
          unmountInspiration();
          unmountFooter();
        }),
        { numRuns: 50 }
      );
    });

    it('should maintain button responsiveness after multiple interactions', () => {
      // 测试按钮在多次交互后仍然保持响应性
      const { container: heroContainer } = render(<Hero />);
      const { container: productsContainer } = render(<Products />);
      const { container: inspirationContainer } = render(<Inspiration />);
      
      const heroButton = heroContainer.querySelector('button');
      const productsButton = productsContainer.querySelector('button');
      const nextButton = inspirationContainer.querySelector('button[aria-label="Next slide"]');
      
      // 对每个按钮执行多次点击
      const clickCount = 5;
      
      if (heroButton) {
        for (let i = 0; i < clickCount; i++) {
          fireEvent.click(heroButton);
          expect(heroButton).toBeInTheDocument();
          expect(heroButton).not.toHaveAttribute('disabled');
          
          const computedStyle = window.getComputedStyle(heroButton);
          expect(computedStyle.cursor).toBe('pointer');
        }
      }
      
      if (productsButton) {
        for (let i = 0; i < clickCount; i++) {
          fireEvent.click(productsButton);
          expect(productsButton).toBeInTheDocument();
          expect(productsButton).not.toHaveAttribute('disabled');
          
          const computedStyle = window.getComputedStyle(productsButton);
          expect(computedStyle.cursor).toBe('pointer');
        }
      }
      
      if (nextButton) {
        for (let i = 0; i < clickCount; i++) {
          fireEvent.click(nextButton);
          expect(nextButton).toBeInTheDocument();
          expect(nextButton).not.toHaveAttribute('disabled');
          
          const computedStyle = window.getComputedStyle(nextButton);
          expect(computedStyle.cursor).toBe('pointer');
        }
      }
    });
  });

  describe('Button click feedback edge cases', () => {
    it('should handle mousedown and mouseup events separately', () => {
      const { container } = render(<Hero />);
      const button = container.querySelector('button');
      
      expect(button).toBeTruthy();
      
      if (button) {
        // 模拟 mousedown
        fireEvent.mouseDown(button);
        expect(button).toBeInTheDocument();
        
        // 模拟 mouseup
        fireEvent.mouseUp(button);
        expect(button).toBeInTheDocument();
        
        // 验证按钮仍然可用
        expect(button).not.toHaveAttribute('disabled');
      }
    });

    it('should handle touch events for mobile devices', () => {
      const { container } = render(<Hero />);
      const button = container.querySelector('button');
      
      expect(button).toBeTruthy();
      
      if (button) {
        // 模拟 touchstart
        fireEvent.touchStart(button);
        expect(button).toBeInTheDocument();
        
        // 模拟 touchend
        fireEvent.touchEnd(button);
        expect(button).toBeInTheDocument();
        
        // 验证按钮仍然可用
        expect(button).not.toHaveAttribute('disabled');
      }
    });

    it('should handle keyboard activation (Enter key)', () => {
      const { container } = render(<Hero />);
      const button = container.querySelector('button');
      
      expect(button).toBeTruthy();
      
      if (button) {
        // 聚焦按钮
        button.focus();
        expect(document.activeElement).toBe(button);
        
        // 模拟 Enter 键按下
        fireEvent.keyDown(button, { key: 'Enter', code: 'Enter' });
        expect(button).toBeInTheDocument();
        
        // 模拟 Enter 键释放
        fireEvent.keyUp(button, { key: 'Enter', code: 'Enter' });
        expect(button).toBeInTheDocument();
        
        // 验证按钮仍然可用
        expect(button).not.toHaveAttribute('disabled');
      }
    });

    it('should handle keyboard activation (Space key)', () => {
      const { container } = render(<Hero />);
      const button = container.querySelector('button');
      
      expect(button).toBeTruthy();
      
      if (button) {
        // 聚焦按钮
        button.focus();
        expect(document.activeElement).toBe(button);
        
        // 模拟 Space 键按下
        fireEvent.keyDown(button, { key: ' ', code: 'Space' });
        expect(button).toBeInTheDocument();
        
        // 模拟 Space 键释放
        fireEvent.keyUp(button, { key: ' ', code: 'Space' });
        expect(button).toBeInTheDocument();
        
        // 验证按钮仍然可用
        expect(button).not.toHaveAttribute('disabled');
      }
    });

    it('should maintain click feedback during rapid viewport changes', () => {
      const viewportWidths = [320, 768, 1024, 1440, 375, 1920];
      
      viewportWidths.forEach((viewportWidth) => {
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });
        
        const { container, unmount } = render(<Hero />);
        const button = container.querySelector('button');
        
        expect(button).toBeTruthy();
        
        if (button) {
          // 验证按钮有点击反馈属性
          const computedStyle = window.getComputedStyle(button);
          expect(computedStyle.transition).toBeTruthy();
          expect(computedStyle.cursor).toBe('pointer');
          
          // 模拟点击
          fireEvent.click(button);
          expect(button).toBeInTheDocument();
        }
        
        unmount();
      });
    });
  });
});
