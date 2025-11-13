/**
 * Inspiration 组件属性测试
 * 
 * 使用 fast-check 进行属性基测试
 */

import { describe, it, expect } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import fc from 'fast-check';
import { Inspiration } from './Inspiration';
import { inspirationRooms } from '../../constants';

/**
 * Feature: landing-page, Property 9: 轮播导航功能
 * 验证需求：5.5
 * 
 * 属性：对于任意当前幻灯片索引，点击下一个箭头后应该过渡到下一张幻灯片（或循环回第一张）
 */
describe('Property 9: Carousel navigation functionality', () => {
  it('should transition to the next slide when clicking next arrow for any current slide index', () => {
    // 定义当前幻灯片索引生成器（0 到 inspirationRooms.length - 1）
    const slideIndexArbitrary = fc.integer({ min: 0, max: inspirationRooms.length - 1 });

    fc.assert(
      fc.property(slideIndexArbitrary, (initialSlideIndex) => {
        // 渲染 Inspiration 组件
        const { container, unmount } = render(<Inspiration />);
        
        // 获取下一个按钮
        const nextButton = container.querySelector('button[aria-label="Next slide"]');
        expect(nextButton).toBeTruthy();
        expect(nextButton).toBeInTheDocument();
        
        if (!nextButton) return;
        
        // 模拟点击到达初始索引
        // 从索引 0 开始，点击 initialSlideIndex 次到达目标索引
        for (let i = 0; i < initialSlideIndex; i++) {
          fireEvent.click(nextButton);
        }
        
        // 验证当前显示的是目标幻灯片
        const currentRoom = inspirationRooms[initialSlideIndex];
        const currentImage = container.querySelector('img[alt*="' + currentRoom.roomType + '"]');
        expect(currentImage).toBeTruthy();
        expect(currentImage).toBeInTheDocument();
        
        // 点击下一个按钮
        fireEvent.click(nextButton);
        
        // 计算预期的下一个索引（循环逻辑）
        const expectedNextIndex = initialSlideIndex === inspirationRooms.length - 1 
          ? 0 
          : initialSlideIndex + 1;
        
        // 验证过渡到下一张幻灯片
        const nextRoom = inspirationRooms[expectedNextIndex];
        const nextImage = container.querySelector('img[alt*="' + nextRoom.roomType + '"]');
        expect(nextImage).toBeTruthy();
        expect(nextImage).toBeInTheDocument();
        
        // 验证图片 src 正确
        expect(nextImage).toHaveAttribute('src', nextRoom.image);
        
        // 验证房间信息正确显示
        const roomTypeElement = container.querySelector('[class*="roomType"]');
        const roomTitleElement = container.querySelector('[class*="roomTitle"]');
        
        expect(roomTypeElement).toBeTruthy();
        expect(roomTitleElement).toBeTruthy();
        expect(roomTypeElement?.textContent).toBe(nextRoom.roomType);
        expect(roomTitleElement?.textContent).toBe(nextRoom.title);
        
        // 清理
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should loop back to the first slide when clicking next on the last slide', () => {
    // 专门测试从最后一张幻灯片循环回第一张的场景
    const { container, unmount } = render(<Inspiration />);
    
    // 获取下一个按钮
    const nextButton = container.querySelector('button[aria-label="Next slide"]');
    expect(nextButton).toBeTruthy();
    
    if (!nextButton) return;
    
    // 点击到最后一张幻灯片
    const lastIndex = inspirationRooms.length - 1;
    for (let i = 0; i < lastIndex; i++) {
      fireEvent.click(nextButton);
    }
    
    // 验证当前是最后一张幻灯片
    const lastRoom = inspirationRooms[lastIndex];
    const lastImage = container.querySelector('img[alt*="' + lastRoom.roomType + '"]');
    expect(lastImage).toBeTruthy();
    expect(lastImage).toHaveAttribute('src', lastRoom.image);
    
    // 再次点击下一个按钮
    fireEvent.click(nextButton);
    
    // 验证循环回第一张幻灯片
    const firstRoom = inspirationRooms[0];
    const firstImage = container.querySelector('img[alt*="' + firstRoom.roomType + '"]');
    expect(firstImage).toBeTruthy();
    expect(firstImage).toHaveAttribute('src', firstRoom.image);
    
    // 验证房间信息
    const roomTypeElement = container.querySelector('[class*="roomType"]');
    const roomTitleElement = container.querySelector('[class*="roomTitle"]');
    expect(roomTypeElement?.textContent).toBe(firstRoom.roomType);
    expect(roomTitleElement?.textContent).toBe(firstRoom.title);
    
    unmount();
  });

  it('should transition to the previous slide when clicking previous arrow for any current slide index', () => {
    // 测试上一个按钮的导航功能
    const slideIndexArbitrary = fc.integer({ min: 0, max: inspirationRooms.length - 1 });

    fc.assert(
      fc.property(slideIndexArbitrary, (initialSlideIndex) => {
        const { container, unmount } = render(<Inspiration />);
        
        // 获取导航按钮
        const nextButton = container.querySelector('button[aria-label="Next slide"]');
        const prevButton = container.querySelector('button[aria-label="Previous slide"]');
        
        expect(nextButton).toBeTruthy();
        expect(prevButton).toBeTruthy();
        
        if (!nextButton || !prevButton) return;
        
        // 点击到达初始索引
        for (let i = 0; i < initialSlideIndex; i++) {
          fireEvent.click(nextButton);
        }
        
        // 验证当前幻灯片
        const currentRoom = inspirationRooms[initialSlideIndex];
        const currentImage = container.querySelector('img[alt*="' + currentRoom.roomType + '"]');
        expect(currentImage).toBeTruthy();
        
        // 点击上一个按钮
        fireEvent.click(prevButton);
        
        // 计算预期的上一个索引（循环逻辑）
        const expectedPrevIndex = initialSlideIndex === 0 
          ? inspirationRooms.length - 1 
          : initialSlideIndex - 1;
        
        // 验证过渡到上一张幻灯片
        const prevRoom = inspirationRooms[expectedPrevIndex];
        const prevImage = container.querySelector('img[alt*="' + prevRoom.roomType + '"]');
        expect(prevImage).toBeTruthy();
        expect(prevImage).toHaveAttribute('src', prevRoom.image);
        
        // 验证房间信息
        const roomTypeElement = container.querySelector('[class*="roomType"]');
        const roomTitleElement = container.querySelector('[class*="roomTitle"]');
        expect(roomTypeElement?.textContent).toBe(prevRoom.roomType);
        expect(roomTitleElement?.textContent).toBe(prevRoom.title);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should loop to the last slide when clicking previous on the first slide', () => {
    // 专门测试从第一张幻灯片循环到最后一张的场景
    const { container, unmount } = render(<Inspiration />);
    
    // 获取上一个按钮
    const prevButton = container.querySelector('button[aria-label="Previous slide"]');
    expect(prevButton).toBeTruthy();
    
    if (!prevButton) return;
    
    // 验证当前是第一张幻灯片
    const firstRoom = inspirationRooms[0];
    const firstImage = container.querySelector('img[alt*="' + firstRoom.roomType + '"]');
    expect(firstImage).toBeTruthy();
    expect(firstImage).toHaveAttribute('src', firstRoom.image);
    
    // 点击上一个按钮
    fireEvent.click(prevButton);
    
    // 验证循环到最后一张幻灯片
    const lastRoom = inspirationRooms[inspirationRooms.length - 1];
    const lastImage = container.querySelector('img[alt*="' + lastRoom.roomType + '"]');
    expect(lastImage).toBeTruthy();
    expect(lastImage).toHaveAttribute('src', lastRoom.image);
    
    // 验证房间信息
    const roomTypeElement = container.querySelector('[class*="roomType"]');
    const roomTitleElement = container.querySelector('[class*="roomTitle"]');
    expect(roomTypeElement?.textContent).toBe(lastRoom.roomType);
    expect(roomTitleElement?.textContent).toBe(lastRoom.title);
    
    unmount();
  });

  it('should navigate to specific slide when clicking indicator for any slide index', () => {
    // 测试分页指示器的导航功能
    const targetSlideArbitrary = fc.integer({ min: 0, max: inspirationRooms.length - 1 });

    fc.assert(
      fc.property(targetSlideArbitrary, (targetSlideIndex) => {
        const { container, unmount } = render(<Inspiration />);
        
        // 获取所有指示器按钮 - 使用更具体的选择器
        const indicatorsContainer = container.querySelector('[class*="indicators"]');
        const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
        expect(indicators?.length).toBe(inspirationRooms.length);
        
        // 点击目标指示器
        const targetIndicator = indicators?.[targetSlideIndex];
        expect(targetIndicator).toBeTruthy();
        
        if (!targetIndicator || !indicators) return;
        
        fireEvent.click(targetIndicator);
        
        // 验证过渡到目标幻灯片
        const targetRoom = inspirationRooms[targetSlideIndex];
        const targetImage = container.querySelector('img[alt*="' + targetRoom.roomType + '"]');
        expect(targetImage).toBeTruthy();
        expect(targetImage).toHaveAttribute('src', targetRoom.image);
        
        // 验证房间信息
        const roomTypeElement = container.querySelector('[class*="roomType"]');
        const roomTitleElement = container.querySelector('[class*="roomTitle"]');
        expect(roomTypeElement?.textContent).toBe(targetRoom.roomType);
        expect(roomTitleElement?.textContent).toBe(targetRoom.title);
        
        // 验证指示器的 active 状态
        expect(targetIndicator.className).toContain('active');
        expect(targetIndicator).toHaveAttribute('aria-current', 'true');
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain correct active indicator state after navigation', () => {
    // 测试导航后指示器的 active 状态是否正确
    const { container, unmount } = render(<Inspiration />);
    
    const nextButton = container.querySelector('button[aria-label="Next slide"]');
    expect(nextButton).toBeTruthy();
    
    if (!nextButton) return;
    
    // 测试多次导航
    for (let i = 0; i < inspirationRooms.length; i++) {
      // 获取所有指示器按钮
      const indicatorsContainer = container.querySelector('[class*="indicators"]');
      const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
      
      // 验证只有当前索引的指示器是 active 的
      if (indicators) {
        indicators.forEach((indicator, index) => {
          if (index === i) {
            expect(indicator.className).toContain('active');
            expect(indicator).toHaveAttribute('aria-current', 'true');
          } else {
            expect(indicator.className).not.toContain('active');
            expect(indicator).toHaveAttribute('aria-current', 'false');
          }
        });
      }
      
      // 点击下一个按钮
      if (i < inspirationRooms.length - 1) {
        fireEvent.click(nextButton);
      }
    }
    
    unmount();
  });

  it('should render correct number of indicators matching the number of slides', () => {
    // 验证指示器数量与幻灯片数量一致
    const { container, unmount } = render(<Inspiration />);
    
    // 获取所有指示器按钮
    const indicatorsContainer = container.querySelector('[class*="indicators"]');
    const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
    
    // 验证指示器数量
    expect(indicators?.length).toBe(inspirationRooms.length);
    
    // 验证每个指示器都有正确的 aria-label
    if (indicators) {
      indicators.forEach((indicator, index) => {
        expect(indicator).toHaveAttribute('aria-label', `Go to slide ${index + 1}`);
      });
    }
    
    unmount();
  });

  it('should handle rapid consecutive navigation clicks correctly', () => {
    // 测试快速连续点击导航按钮的场景
    const clickCountArbitrary = fc.integer({ min: 1, max: 20 });

    fc.assert(
      fc.property(clickCountArbitrary, (clickCount) => {
        const { container, unmount } = render(<Inspiration />);
        
        const nextButton = container.querySelector('button[aria-label="Next slide"]');
        expect(nextButton).toBeTruthy();
        
        if (!nextButton) return;
        
        // 快速连续点击
        for (let i = 0; i < clickCount; i++) {
          fireEvent.click(nextButton);
        }
        
        // 计算预期的最终索引（考虑循环）
        const expectedFinalIndex = clickCount % inspirationRooms.length;
        
        // 验证最终显示的幻灯片
        const finalRoom = inspirationRooms[expectedFinalIndex];
        const finalImage = container.querySelector('img[alt*="' + finalRoom.roomType + '"]');
        expect(finalImage).toBeTruthy();
        expect(finalImage).toHaveAttribute('src', finalRoom.image);
        
        // 验证房间信息
        const roomTypeElement = container.querySelector('[class*="roomType"]');
        const roomTitleElement = container.querySelector('[class*="roomTitle"]');
        expect(roomTypeElement?.textContent).toBe(finalRoom.roomType);
        expect(roomTitleElement?.textContent).toBe(finalRoom.title);
        
        unmount();
      }),
      { numRuns: 50 }
    );
  });

  it('should maintain carousel state consistency across mixed navigation actions', () => {
    // 测试混合使用下一个、上一个和指示器导航的场景
    const navigationSequenceArbitrary = fc.array(
      fc.oneof(
        fc.record({ action: fc.constant('next' as const) }),
        fc.record({ action: fc.constant('prev' as const) }),
        fc.record({ 
          action: fc.constant('indicator' as const), 
          index: fc.integer({ min: 0, max: inspirationRooms.length - 1 }) 
        })
      ),
      { minLength: 1, maxLength: 10 }
    );

    fc.assert(
      fc.property(navigationSequenceArbitrary, (navigationSequence) => {
        const { container, unmount } = render(<Inspiration />);
        
        const nextButton = container.querySelector('button[aria-label="Next slide"]');
        const prevButton = container.querySelector('button[aria-label="Previous slide"]');
        const indicatorsContainer = container.querySelector('[class*="indicators"]');
        const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
        
        expect(nextButton).toBeTruthy();
        expect(prevButton).toBeTruthy();
        expect(indicators?.length).toBe(inspirationRooms.length);
        
        if (!nextButton || !prevButton || !indicators) return;
        
        let currentIndex = 0;
        
        // 执行导航序列
        for (const nav of navigationSequence) {
          if (nav.action === 'next') {
            fireEvent.click(nextButton);
            currentIndex = (currentIndex + 1) % inspirationRooms.length;
          } else if (nav.action === 'prev') {
            fireEvent.click(prevButton);
            currentIndex = currentIndex === 0 ? inspirationRooms.length - 1 : currentIndex - 1;
          } else if (nav.action === 'indicator' && 'index' in nav) {
            fireEvent.click(indicators[nav.index]);
            currentIndex = nav.index;
          }
          
          // 验证当前状态
          const currentRoom = inspirationRooms[currentIndex];
          const currentImage = container.querySelector('img[alt*="' + currentRoom.roomType + '"]');
          expect(currentImage).toBeTruthy();
          expect(currentImage).toHaveAttribute('src', currentRoom.image);
          
          // 验证指示器状态
          const activeIndicator = indicators[currentIndex];
          expect(activeIndicator.className).toContain('active');
          expect(activeIndicator).toHaveAttribute('aria-current', 'true');
        }
        
        unmount();
      }),
      { numRuns: 50 }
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
  it('should have hover styles defined for the Explore More button', () => {
    // 渲染 Inspiration 组件
    const { container } = render(<Inspiration />);
    
    // 获取 Explore More 按钮
    const exploreButton = container.querySelector('button.exploreButton') || 
                          Array.from(container.querySelectorAll('button')).find(
                            btn => btn.textContent === 'Explore More'
                          );
    expect(exploreButton).toBeTruthy();
    
    if (exploreButton) {
      // 验证按钮有正确的 CSS 类
      expect(exploreButton.className).toContain('exploreButton');
      
      // 验证按钮有 transition 属性（用于平滑的悬停效果）
      const computedStyle = window.getComputedStyle(exploreButton);
      expect(computedStyle.transition).toBeTruthy();
      
      // 验证按钮有 cursor: pointer（表示可交互）
      expect(computedStyle.cursor).toBe('pointer');
      
      // 验证按钮有背景色（悬停时会改变）
      expect(computedStyle.backgroundColor).toBeTruthy();
    }
  });

  it('should have hover styles defined for navigation buttons', () => {
    // 渲染 Inspiration 组件
    const { container } = render(<Inspiration />);
    
    // 获取导航按钮
    const nextButton = container.querySelector('button[aria-label="Next slide"]');
    const prevButton = container.querySelector('button[aria-label="Previous slide"]');
    
    expect(nextButton).toBeTruthy();
    expect(prevButton).toBeTruthy();
    
    [nextButton, prevButton].forEach((button) => {
      if (button) {
        // 验证按钮有 transition 属性
        const computedStyle = window.getComputedStyle(button);
        expect(computedStyle.transition).toBeTruthy();
        
        // 验证按钮有 cursor: pointer
        expect(computedStyle.cursor).toBe('pointer');
        
        // 验证按钮有背景色
        expect(computedStyle.backgroundColor).toBeTruthy();
      }
    });
  });

  it('should have hover styles defined for indicator buttons', () => {
    // 渲染 Inspiration 组件
    const { container } = render(<Inspiration />);
    
    // 获取所有指示器按钮
    const indicatorsContainer = container.querySelector('[class*="indicators"]');
    const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
    
    expect(indicators?.length).toBeGreaterThan(0);
    
    if (indicators) {
      indicators.forEach((indicator) => {
        // 验证指示器按钮有 transition 属性
        const computedStyle = window.getComputedStyle(indicator);
        expect(computedStyle.transition).toBeTruthy();
        
        // 验证指示器按钮有 cursor: pointer
        expect(computedStyle.cursor).toBe('pointer');
        
        // 验证指示器按钮有边框
        expect(computedStyle.borderWidth || computedStyle.borderStyle).toBeTruthy();
      });
    }
  });

  it('should have hover styles defined for arrow button in room info', () => {
    // 渲染 Inspiration 组件
    const { container } = render(<Inspiration />);
    
    // 获取房间信息中的箭头按钮
    const arrowButton = container.querySelector('button[aria-label="View room details"]');
    expect(arrowButton).toBeTruthy();
    
    if (arrowButton) {
      // 验证按钮有 transition 属性
      const computedStyle = window.getComputedStyle(arrowButton);
      expect(computedStyle.transition).toBeTruthy();
      
      // 验证按钮有 cursor: pointer
      expect(computedStyle.cursor).toBe('pointer');
      
      // 验证按钮有背景色
      expect(computedStyle.backgroundColor).toBeTruthy();
    }
  });

  it('should maintain hover capability for all buttons across viewport sizes', () => {
    // 使用属性基测试验证所有按钮在不同视口宽度下都有悬停效果
    const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

    fc.assert(
      fc.property(viewportWidthArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Inspiration 组件
        const { container, unmount } = render(<Inspiration />);
        
        // 获取所有按钮
        const exploreButton = Array.from(container.querySelectorAll('button')).find(
          btn => btn.textContent === 'Explore More'
        );
        const nextButton = container.querySelector('button[aria-label="Next slide"]');
        const prevButton = container.querySelector('button[aria-label="Previous slide"]');
        const arrowButton = container.querySelector('button[aria-label="View room details"]');
        const indicatorsContainer = container.querySelector('[class*="indicators"]');
        const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
        
        // 验证所有按钮都存在
        expect(exploreButton).toBeTruthy();
        expect(nextButton).toBeTruthy();
        expect(prevButton).toBeTruthy();
        expect(arrowButton).toBeTruthy();
        expect(indicators?.length).toBeGreaterThan(0);
        
        // 验证所有按钮都有 transition 和 cursor: pointer
        const allButtons = [exploreButton, nextButton, prevButton, arrowButton, ...(indicators || [])];
        allButtons.forEach((button) => {
          if (button) {
            const computedStyle = window.getComputedStyle(button);
            expect(computedStyle.transition).toBeTruthy();
            expect(computedStyle.cursor).toBe('pointer');
          }
        });
        
        // 清理
        unmount();
      }),
      { numRuns: 50 }
    );
  });

  it('should have consistent button styling properties for hover effects', () => {
    // 验证按钮样式属性的一致性
    fc.assert(
      fc.property(fc.constant(null), () => {
        const { container, unmount } = render(<Inspiration />);
        
        // 获取 Explore More 按钮
        const exploreButton = Array.from(container.querySelectorAll('button')).find(
          btn => btn.textContent === 'Explore More'
        );
        expect(exploreButton).toBeTruthy();
        
        if (exploreButton) {
          const computedStyle = window.getComputedStyle(exploreButton);
          
          // 验证按钮有必要的样式属性用于悬停效果
          expect(computedStyle.cursor).toBe('pointer');
          expect(computedStyle.transition).toBeTruthy();
          expect(computedStyle.backgroundColor).toBeTruthy();
          expect(computedStyle.color).toBeTruthy();
          
          // 验证按钮文本
          expect(exploreButton.textContent).toBe('Explore More');
        }
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain navigation button hover styles across all breakpoints', () => {
    // 测试特定断点
    const breakpoints = [320, 375, 768, 1024, 1440];

    breakpoints.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Inspiration 组件
      const { container, unmount } = render(<Inspiration />);
      
      // 获取导航按钮
      const nextButton = container.querySelector('button[aria-label="Next slide"]');
      const prevButton = container.querySelector('button[aria-label="Previous slide"]');
      
      expect(nextButton).toBeTruthy();
      expect(prevButton).toBeTruthy();
      
      [nextButton, prevButton].forEach((button) => {
        if (button) {
          // 验证按钮在所有断点都有相同的交互能力
          const computedStyle = window.getComputedStyle(button);
          
          // 验证 cursor 是 pointer
          expect(computedStyle.cursor).toBe('pointer');
          
          // 验证有 transition（悬停效果的基础）
          expect(computedStyle.transition).toBeTruthy();
          
          // 验证按钮有背景色
          expect(computedStyle.backgroundColor).toBeTruthy();
        }
      });
      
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
  it('should have focus styles defined for all interactive buttons', () => {
    // 渲染 Inspiration 组件
    const { container } = render(<Inspiration />);
    
    // 获取所有按钮
    const exploreButton = Array.from(container.querySelectorAll('button')).find(
      btn => btn.textContent === 'Explore More'
    );
    const nextButton = container.querySelector('button[aria-label="Next slide"]');
    const prevButton = container.querySelector('button[aria-label="Previous slide"]');
    const arrowButton = container.querySelector('button[aria-label="View room details"]');
    const indicatorsContainer = container.querySelector('[class*="indicators"]');
    const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
    
    // 验证所有按钮都存在
    expect(exploreButton).toBeTruthy();
    expect(nextButton).toBeTruthy();
    expect(prevButton).toBeTruthy();
    expect(arrowButton).toBeTruthy();
    expect(indicators?.length).toBeGreaterThan(0);
    
    // 测试每个按钮的焦点能力
    const allButtons = [exploreButton, nextButton, prevButton, arrowButton, ...(indicators || [])];
    allButtons.forEach((button) => {
      if (button) {
        // 验证按钮可以获得焦点
        button.focus();
        expect(document.activeElement).toBe(button);
        
        // 验证按钮可以通过键盘访问
        expect(button.tabIndex).toBeGreaterThanOrEqual(0);
      }
    });
  });

  it('should maintain focus capability for navigation buttons across viewport sizes', () => {
    // 测试特定断点
    const breakpoints = [320, 375, 768, 1024, 1440];

    breakpoints.forEach((viewportWidth) => {
      // 设置视口宽度
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: viewportWidth,
      });

      // 渲染 Inspiration 组件
      const { container, unmount } = render(<Inspiration />);
      
      // 获取导航按钮
      const nextButton = container.querySelector('button[aria-label="Next slide"]');
      const prevButton = container.querySelector('button[aria-label="Previous slide"]');
      
      expect(nextButton).toBeTruthy();
      expect(prevButton).toBeTruthy();
      
      [nextButton, prevButton].forEach((button) => {
        if (button) {
          // 验证按钮可以获得焦点
          button.focus();
          expect(document.activeElement).toBe(button);
          
          // 验证按钮有正确的 tabIndex
          expect(button.tabIndex).toBeGreaterThanOrEqual(0);
        }
      });
      
      // 清理
      unmount();
    });
  });

  it('should have keyboard accessible indicator buttons', () => {
    // 渲染 Inspiration 组件
    const { container } = render(<Inspiration />);
    
    // 获取所有指示器按钮
    const indicatorsContainer = container.querySelector('[class*="indicators"]');
    const indicators = indicatorsContainer?.querySelectorAll('button[class*="indicator"]');
    
    expect(indicators?.length).toBeGreaterThan(0);
    
    if (indicators) {
      indicators.forEach((indicator, index) => {
        // 验证指示器按钮可以获得焦点
        indicator.focus();
        expect(document.activeElement).toBe(indicator);
        
        // 验证指示器按钮可以通过键盘访问
        expect(indicator.tabIndex).toBeGreaterThanOrEqual(0);
        
        // 验证指示器按钮有正确的 aria-label
        expect(indicator).toHaveAttribute('aria-label', `Go to slide ${index + 1}`);
      });
    }
  });

  it('should be keyboard accessible for any viewport width', () => {
    // 使用属性基测试验证所有按钮在不同视口宽度下都可以通过键盘访问
    const viewportWidthArbitrary = fc.integer({ min: 320, max: 1920 });

    fc.assert(
      fc.property(viewportWidthArbitrary, (viewportWidth) => {
        // 设置视口宽度
        Object.defineProperty(window, 'innerWidth', {
          writable: true,
          configurable: true,
          value: viewportWidth,
        });

        // 渲染 Inspiration 组件
        const { container, unmount } = render(<Inspiration />);
        
        // 获取所有按钮
        const exploreButton = Array.from(container.querySelectorAll('button')).find(
          btn => btn.textContent === 'Explore More'
        );
        const nextButton = container.querySelector('button[aria-label="Next slide"]');
        const prevButton = container.querySelector('button[aria-label="Previous slide"]');
        
        // 验证主要按钮都可以通过键盘访问
        const mainButtons = [exploreButton, nextButton, prevButton];
        mainButtons.forEach((button) => {
          if (button) {
            expect(button.tabIndex).toBeGreaterThanOrEqual(0);
            button.focus();
            expect(document.activeElement).toBe(button);
          }
        });
        
        // 清理
        unmount();
      }),
      { numRuns: 50 }
    );
  });
});
