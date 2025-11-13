/**
 * ProductCard 组件属性测试
 * 
 * 使用 fast-check 进行属性基测试
 */

import { describe, it, expect } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import fc from 'fast-check';
import { ProductCard } from './ProductCard';
import type { ProductCardProps } from '../../types';

/**
 * Feature: landing-page, Property 5: 产品卡片必需字段
 * 验证需求：4.3
 * 
 * 属性：对于任意产品卡片，都应该包含产品图片、名称、描述和价格
 */
describe('Property 5: Product card required fields', () => {
  it('should always render all required fields for any product', () => {
    // 定义产品数据生成器 - 使用更合理的字符串生成器，避免只有空白字符
    const productArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constantFrom(
        '/assets/images/product-muggo.png',
        '/assets/images/product-pingky.png',
        '/assets/images/product-potty.png',
        '/assets/images/product-respira.png'
      ),
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.option(
        fc.record({
          type: fc.constantFrom('new' as const, 'discount' as const),
          value: fc.option(fc.string().filter(s => s.trim().length > 0), { nil: undefined }),
        }),
        { nil: undefined }
      ),
    });

    fc.assert(
      fc.property(productArbitrary, (product) => {
        // 渲染 ProductCard 组件
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 验证产品卡片容器存在
        const productCard = container.querySelector('[data-product-id]');
        expect(productCard).toBeTruthy();
        expect(productCard?.getAttribute('data-product-id')).toBe(product.id);
        
        // 1. 验证产品图片存在
        const productImage = container.querySelector('img[alt]');
        expect(productImage).toBeTruthy();
        expect(productImage).toBeInTheDocument();
        
        if (productImage) {
          // 验证图片有正确的 src 和 alt 属性
          expect(productImage).toHaveAttribute('src', product.image);
          expect(productImage).toHaveAttribute('alt', product.name);
        }
        
        // 2. 验证产品名称存在 - 使用 container.querySelector 更可靠
        const productNameElement = container.querySelector('[class*="productName"]');
        expect(productNameElement).toBeTruthy();
        expect(productNameElement).toBeInTheDocument();
        expect(productNameElement?.tagName).toBe('H3');
        expect(productNameElement?.textContent).toBe(product.name);
        
        // 3. 验证产品描述存在
        const productDescriptionElement = container.querySelector('[class*="productDescription"]');
        expect(productDescriptionElement).toBeTruthy();
        expect(productDescriptionElement).toBeInTheDocument();
        expect(productDescriptionElement?.tagName).toBe('P');
        expect(productDescriptionElement?.textContent).toBe(product.description);
        
        // 4. 验证产品价格存在
        const priceContainer = container.querySelector('[class*="priceContainer"]');
        expect(priceContainer).toBeTruthy();
        expect(priceContainer).toBeInTheDocument();
        
        // 在价格容器中查找价格元素（不包含 originalPrice 类）
        const priceElement = priceContainer?.querySelector('span[class*="price"]:not([class*="originalPrice"])');
        expect(priceElement).toBeTruthy();
        expect(priceElement).toBeInTheDocument();
        
        // 验证价格格式为 "Rp X,XXX,XXX"
        const priceText = `Rp ${product.price.toLocaleString('id-ID')}`;
        expect(priceElement?.textContent).toBe(priceText);
        

        
        // 清理
        unmount();
      }),
      { numRuns: 100 } // 运行 100 次迭代
    );
  });

  it('should render all required fields with correct HTML structure', () => {
    // 测试特定的产品数据以验证 HTML 结构
    const testProducts: ProductCardProps[] = [
      {
        id: '1',
        name: 'Syltherine',
        description: 'Stylish cafe chair',
        price: 2500000,
        image: '/assets/images/product-muggo.png',
      },
      {
        id: '2',
        name: 'Leviosa',
        description: 'Stylish cafe chair',
        price: 2500000,
        originalPrice: 3500000,
        image: '/assets/images/product-pingky.png',
        label: { type: 'discount', value: '-30%' },
      },
      {
        id: '3',
        name: 'Lolito',
        description: 'Luxury big sofa',
        price: 7000000,
        originalPrice: 14000000,
        image: '/assets/images/product-potty.png',
        label: { type: 'discount', value: '-50%' },
      },
      {
        id: '4',
        name: 'Respira',
        description: 'Outdoor bar table and stool',
        price: 500000,
        image: '/assets/images/product-respira.png',
        label: { type: 'new' },
      },
    ];

    testProducts.forEach((product) => {
      const { container, unmount } = render(<ProductCard {...product} />);
      
      // 验证产品卡片容器
      const productCard = container.querySelector('[data-product-id]');
      expect(productCard).toBeTruthy();
      
      // 验证图片容器
      const imageContainer = container.querySelector('[class*="imageContainer"]');
      expect(imageContainer).toBeTruthy();
      expect(imageContainer).toBeInTheDocument();
      
      // 验证产品信息容器
      const productInfo = container.querySelector('[class*="productInfo"]');
      expect(productInfo).toBeTruthy();
      expect(productInfo).toBeInTheDocument();
      
      // 验证所有必需字段都在正确的容器中
      if (imageContainer && productInfo) {
        // 图片应该在 imageContainer 中
        const image = imageContainer.querySelector('img');
        expect(image).toBeTruthy();
        
        // 名称、描述和价格应该在 productInfo 中
        const name = productInfo.querySelector('h3');
        const description = productInfo.querySelector('p');
        const priceContainer = productInfo.querySelector('[class*="priceContainer"]');
        
        expect(name).toBeTruthy();
        expect(description).toBeTruthy();
        expect(priceContainer).toBeTruthy();
        
        // 验证内容
        expect(name?.textContent).toBe(product.name);
        expect(description?.textContent).toBe(product.description);
      }
      
      unmount();
    });
  });

  it('should maintain required fields presence regardless of optional fields', () => {
    // 使用属性基测试验证可选字段不影响必需字段的显示
    const productWithOptionalFieldsArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
      // 随机包含或不包含可选字段
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.option(
        fc.oneof(
          fc.record({ type: fc.constant('new' as const), value: fc.constant(undefined) }),
          fc.record({ type: fc.constant('discount' as const), value: fc.string().filter(s => s.trim().length > 0) })
        ),
        { nil: undefined }
      ),
    });

    fc.assert(
      fc.property(productWithOptionalFieldsArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 无论可选字段是否存在，必需字段都应该存在
        
        // 1. 图片
        const image = container.querySelector('img[alt]');
        expect(image).toBeTruthy();
        expect(image).toHaveAttribute('src', product.image);
        expect(image).toHaveAttribute('alt', product.name);
        
        // 2. 名称
        const nameElement = container.querySelector('[class*="productName"]');
        expect(nameElement).toBeTruthy();
        expect(nameElement?.textContent).toBe(product.name);
        
        // 3. 描述
        const descriptionElement = container.querySelector('[class*="productDescription"]');
        expect(descriptionElement).toBeTruthy();
        expect(descriptionElement?.textContent).toBe(product.description);
        
        // 4. 价格
        const priceContainer = container.querySelector('[class*="priceContainer"]');
        expect(priceContainer).toBeTruthy();
        
        const priceElement = priceContainer?.querySelector('span[class*="price"]:not([class*="originalPrice"])');
        expect(priceElement).toBeTruthy();
        const priceText = `Rp ${product.price.toLocaleString('id-ID')}`;
        expect(priceElement?.textContent).toBe(priceText);
        
        // 验证可选字段的条件渲染
        if (product.originalPrice) {
          const originalPriceElement = container.querySelector('[class*="originalPrice"]');
          expect(originalPriceElement).toBeTruthy();
          const originalPriceText = `Rp ${product.originalPrice.toLocaleString('id-ID')}`;
          expect(originalPriceElement?.textContent).toBe(originalPriceText);
        }
        
        if (product.label) {
          const badge = container.querySelector('[class*="badge"]');
          expect(badge).toBeTruthy();
        }
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should render required fields with correct CSS classes', () => {
    // 验证所有必需字段都有正确的 CSS 模块类
    const sampleProduct: ProductCardProps = {
      id: 'test-1',
      name: 'Test Product',
      description: 'Test Description',
      price: 1000000,
      image: '/assets/images/product-muggo.png',
    };

    const { container, unmount } = render(<ProductCard {...sampleProduct} />);
    
    // 验证产品卡片有正确的 CSS 类
    const productCard = container.querySelector('[class*="productCard"]');
    expect(productCard).toBeTruthy();
    expect(productCard?.className).toContain('productCard');
    
    // 验证图片容器有正确的 CSS 类
    const imageContainer = container.querySelector('[class*="imageContainer"]');
    expect(imageContainer).toBeTruthy();
    expect(imageContainer?.className).toContain('imageContainer');
    
    // 验证产品图片有正确的 CSS 类
    const productImage = container.querySelector('[class*="productImage"]');
    expect(productImage).toBeTruthy();
    expect(productImage?.className).toContain('productImage');
    
    // 验证产品信息容器有正确的 CSS 类
    const productInfo = container.querySelector('[class*="productInfo"]');
    expect(productInfo).toBeTruthy();
    expect(productInfo?.className).toContain('productInfo');
    
    // 验证产品名称有正确的 CSS 类
    const productName = container.querySelector('[class*="productName"]');
    expect(productName).toBeTruthy();
    expect(productName?.className).toContain('productName');
    
    // 验证产品描述有正确的 CSS 类
    const productDescription = container.querySelector('[class*="productDescription"]');
    expect(productDescription).toBeTruthy();
    expect(productDescription?.className).toContain('productDescription');
    
    // 验证价格容器有正确的 CSS 类
    const priceContainer = container.querySelector('[class*="priceContainer"]');
    expect(priceContainer).toBeTruthy();
    expect(priceContainer?.className).toContain('priceContainer');
    
    // 验证价格有正确的 CSS 类
    const price = container.querySelector('[class*="price"]');
    expect(price).toBeTruthy();
    expect(price?.className).toContain('price');
    
    unmount();
  });

  it('should render image with proper accessibility attributes', () => {
    // 验证图片的可访问性属性
    const productArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }),
      name: fc.string({ minLength: 1, maxLength: 50 }),
      description: fc.string({ minLength: 1, maxLength: 100 }),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
    });

    fc.assert(
      fc.property(productArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 获取图片元素
        const image = container.querySelector('img');
        expect(image).toBeTruthy();
        
        if (image) {
          // 验证图片有 alt 属性（可访问性要求）
          expect(image).toHaveAttribute('alt');
          expect(image.getAttribute('alt')).toBe(product.name);
          
          // 验证图片有 src 属性
          expect(image).toHaveAttribute('src');
          expect(image.getAttribute('src')).toBe(product.image);
          
          // 验证图片有 CSS 类
          expect(image.className).toBeTruthy();
        }
        
        unmount();
      }),
      { numRuns: 50 }
    );
  });
});

/**
 * Feature: landing-page, Property 6: 折扣产品价格显示
 * 验证需求：4.4
 * 
 * 属性：对于任意有折扣的产品，应该同时显示带删除线的原价和折扣价
 */
describe('Property 6: Discount product price display', () => {
  it('should always display both original price and discounted price for products with discount', () => {
    // 定义折扣产品数据生成器
    // 确保 originalPrice > price（折扣价必须低于原价）
    const discountProductArbitrary = fc.integer({ min: 1, max: 50000000 }).chain(price => {
      return fc.record<ProductCardProps>({
        id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
        name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
        description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
        price: fc.constant(price),
        originalPrice: fc.integer({ min: price + 1, max: price * 3 }),
        image: fc.constantFrom(
          '/assets/images/product-muggo.png',
          '/assets/images/product-pingky.png',
          '/assets/images/product-potty.png',
          '/assets/images/product-respira.png'
        ),
        label: fc.option(
          fc.record({
            type: fc.constant('discount' as const),
            value: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
          }),
          { nil: undefined }
        ),
      });
    });

    fc.assert(
      fc.property(discountProductArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 验证价格容器存在
        const priceContainer = container.querySelector('[class*="priceContainer"]');
        expect(priceContainer).toBeTruthy();
        expect(priceContainer).toBeInTheDocument();
        
        // 1. 验证折扣价格存在并正确显示
        const discountedPriceElement = priceContainer?.querySelector('span[class*="price"]:not([class*="originalPrice"])');
        expect(discountedPriceElement).toBeTruthy();
        expect(discountedPriceElement).toBeInTheDocument();
        
        const expectedDiscountedPrice = `Rp ${product.price.toLocaleString('id-ID')}`;
        expect(discountedPriceElement?.textContent).toBe(expectedDiscountedPrice);
        
        // 2. 验证原价存在并正确显示
        const originalPriceElement = container.querySelector('[class*="originalPrice"]');
        expect(originalPriceElement).toBeTruthy();
        expect(originalPriceElement).toBeInTheDocument();
        
        const expectedOriginalPrice = `Rp ${product.originalPrice.toLocaleString('id-ID')}`;
        expect(originalPriceElement?.textContent).toBe(expectedOriginalPrice);
        
        // 3. 验证原价有删除线样式（通过 CSS 类）
        expect(originalPriceElement?.className).toContain('originalPrice');
        
        // 4. 验证价格容器中同时包含两个价格元素
        const allPriceElements = priceContainer?.querySelectorAll('span');
        expect(allPriceElements?.length).toBeGreaterThanOrEqual(2);
        
        // 5. 验证原价在 DOM 中的位置（应该在折扣价之后）
        if (discountedPriceElement && originalPriceElement) {
          const priceContainerChildren = Array.from(priceContainer?.children || []);
          const discountedPriceIndex = priceContainerChildren.indexOf(discountedPriceElement);
          const originalPriceIndex = priceContainerChildren.indexOf(originalPriceElement);
          
          // 折扣价应该在原价之前显示
          expect(discountedPriceIndex).toBeLessThan(originalPriceIndex);
        }
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should display original price with strikethrough styling', () => {
    // 测试特定的折扣产品以验证删除线样式
    const discountProducts: ProductCardProps[] = [
      {
        id: '1',
        name: 'Syltherine',
        description: 'Stylish cafe chair',
        price: 2500000,
        originalPrice: 3500000,
        image: '/assets/images/product-muggo.png',
        label: { type: 'discount', value: '-30%' },
      },
      {
        id: '3',
        name: 'Lolito',
        description: 'Luxury big sofa',
        price: 7000000,
        originalPrice: 14000000,
        image: '/assets/images/product-pingky.png',
        label: { type: 'discount', value: '-50%' },
      },
      {
        id: '7',
        name: 'Pingky',
        description: 'Cute bed set',
        price: 7000000,
        originalPrice: 14000000,
        image: '/assets/images/product-potty.png',
        label: { type: 'discount', value: '-50%' },
      },
    ];

    discountProducts.forEach((product) => {
      const { container, unmount } = render(<ProductCard {...product} />);
      
      // 验证原价元素存在
      const originalPriceElement = container.querySelector('[class*="originalPrice"]');
      expect(originalPriceElement).toBeTruthy();
      expect(originalPriceElement).toBeInTheDocument();
      
      // 验证原价有正确的 CSS 类（用于应用删除线样式）
      expect(originalPriceElement?.className).toContain('originalPrice');
      
      // 验证原价内容正确
      const expectedOriginalPrice = `Rp ${product.originalPrice!.toLocaleString('id-ID')}`;
      expect(originalPriceElement?.textContent).toBe(expectedOriginalPrice);
      
      unmount();
    });
  });

  it('should not display original price for products without discount', () => {
    // 验证没有折扣的产品不显示原价
    const regularProductArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
      // 明确设置 originalPrice 为 undefined
      originalPrice: fc.constant(undefined),
      label: fc.option(
        fc.record({
          type: fc.constant('new' as const),
          value: fc.constant(undefined),
        }),
        { nil: undefined }
      ),
    });

    fc.assert(
      fc.property(regularProductArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 验证价格容器存在
        const priceContainer = container.querySelector('[class*="priceContainer"]');
        expect(priceContainer).toBeTruthy();
        
        // 验证折扣价格存在
        const priceElement = priceContainer?.querySelector('span[class*="price"]:not([class*="originalPrice"])');
        expect(priceElement).toBeTruthy();
        
        // 验证原价不存在
        const originalPriceElement = container.querySelector('[class*="originalPrice"]');
        expect(originalPriceElement).toBeNull();
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should format both prices in Indonesian Rupiah format', () => {
    // 验证价格格式化（印尼盾格式：Rp X,XXX,XXX）
    const discountProductArbitrary = fc.integer({ min: 1000, max: 50000000 }).chain(price => {
      return fc.record<ProductCardProps>({
        id: fc.string({ minLength: 1 }),
        name: fc.string({ minLength: 1, maxLength: 50 }),
        description: fc.string({ minLength: 1, maxLength: 100 }),
        price: fc.constant(price),
        originalPrice: fc.integer({ min: price + 1000, max: price * 3 }),
        image: fc.constant('/assets/images/product-muggo.png'),
      });
    });

    fc.assert(
      fc.property(discountProductArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 验证折扣价格格式（印尼盾使用点号作为千位分隔符）
        const discountedPriceElement = container.querySelector('span[class*="price"]:not([class*="originalPrice"])');
        expect(discountedPriceElement?.textContent).toMatch(/^Rp \d{1,3}(\.\d{3})*$/);
        expect(discountedPriceElement?.textContent).toBe(`Rp ${product.price.toLocaleString('id-ID')}`);
        
        // 验证原价格式
        const originalPriceElement = container.querySelector('[class*="originalPrice"]');
        expect(originalPriceElement?.textContent).toMatch(/^Rp \d{1,3}(\.\d{3})*$/);
        expect(originalPriceElement?.textContent).toBe(`Rp ${product.originalPrice.toLocaleString('id-ID')}`);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should maintain price display order: discounted price first, then original price', () => {
    // 验证价格显示顺序：折扣价在前，原价在后
    const discountProductArbitrary = fc.integer({ min: 1, max: 50000000 }).chain(price => {
      return fc.record<ProductCardProps>({
        id: fc.string({ minLength: 1 }),
        name: fc.string({ minLength: 1, maxLength: 50 }),
        description: fc.string({ minLength: 1, maxLength: 100 }),
        price: fc.constant(price),
        originalPrice: fc.integer({ min: price + 1, max: price * 3 }),
        image: fc.constant('/assets/images/product-muggo.png'),
      });
    });

    fc.assert(
      fc.property(discountProductArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        const priceContainer = container.querySelector('[class*="priceContainer"]');
        expect(priceContainer).toBeTruthy();
        
        // 获取价格容器中的所有子元素
        const priceElements = Array.from(priceContainer?.children || []);
        expect(priceElements.length).toBeGreaterThanOrEqual(2);
        
        // 查找折扣价和原价元素
        const discountedPriceElement = priceElements.find(
          el => el.className.includes('price') && !el.className.includes('originalPrice')
        );
        const originalPriceElement = priceElements.find(
          el => el.className.includes('originalPrice')
        );
        
        expect(discountedPriceElement).toBeTruthy();
        expect(originalPriceElement).toBeTruthy();
        
        // 验证折扣价在原价之前
        const discountedIndex = priceElements.indexOf(discountedPriceElement!);
        const originalIndex = priceElements.indexOf(originalPriceElement!);
        expect(discountedIndex).toBeLessThan(originalIndex);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: landing-page, Property 7: 产品标签显示
 * 验证需求：4.5
 * 
 * 属性：对于任意有标签（New 或折扣百分比）的产品，应该在产品图片右上角显示圆形徽章
 */
describe('Property 7: Product label display', () => {
  it('should always display a circular badge in the top-right corner for products with labels', () => {
    // 定义带标签的产品数据生成器
    const productWithLabelArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constantFrom(
        '/assets/images/product-muggo.png',
        '/assets/images/product-pingky.png',
        '/assets/images/product-potty.png',
        '/assets/images/product-respira.png'
      ),
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      // 确保 label 存在
      label: fc.oneof(
        fc.record({
          type: fc.constant('new' as const),
          value: fc.constant(undefined),
        }),
        fc.record({
          type: fc.constant('discount' as const),
          value: fc.string({ minLength: 1, maxLength: 10 }).filter(s => s.trim().length > 0),
        })
      ),
    });

    fc.assert(
      fc.property(productWithLabelArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 1. 验证徽章元素存在
        const badge = container.querySelector('[class*="badge"]');
        expect(badge).toBeTruthy();
        expect(badge).toBeInTheDocument();
        
        // 2. 验证徽章在图片容器中（右上角位置）
        const imageContainer = container.querySelector('[class*="imageContainer"]');
        expect(imageContainer).toBeTruthy();
        expect(imageContainer?.contains(badge!)).toBe(true);
        
        // 3. 验证徽章有正确的类型样式
        if (product.label.type === 'new') {
          expect(badge?.className).toContain('badgeNew');
          expect(badge?.textContent).toBe('New');
        } else if (product.label.type === 'discount') {
          expect(badge?.className).toContain('badgeDiscount');
          expect(badge?.textContent).toBe(product.label.value);
        }
        
        // 4. 验证徽章有基础 badge 类
        expect(badge?.className).toContain('badge');
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should display "New" badge with correct styling for new products', () => {
    // 测试 New 标签的特定样式
    const newProductArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.record({
        type: fc.constant('new' as const),
        value: fc.constant(undefined),
      }),
    });

    fc.assert(
      fc.property(newProductArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 验证 New 徽章存在
        const badge = container.querySelector('[class*="badge"]');
        expect(badge).toBeTruthy();
        expect(badge).toBeInTheDocument();
        
        // 验证 New 徽章有正确的 CSS 类
        expect(badge?.className).toContain('badge');
        expect(badge?.className).toContain('badgeNew');
        
        // 验证 New 徽章显示 "New" 文本
        expect(badge?.textContent).toBe('New');
        
        // 验证 New 徽章不包含 discount 类
        expect(badge?.className).not.toContain('badgeDiscount');
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should display discount badge with percentage value for discount products', () => {
    // 测试折扣标签的特定样式
    const discountProductArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.record({
        type: fc.constant('discount' as const),
        value: fc.oneof(
          fc.constant('-30%'),
          fc.constant('-50%'),
          fc.constant('-25%'),
          fc.constant('-10%'),
          fc.string({ minLength: 1, maxLength: 10 }).filter(s => s.trim().length > 0)
        ),
      }),
    });

    fc.assert(
      fc.property(discountProductArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 验证折扣徽章存在
        const badge = container.querySelector('[class*="badge"]');
        expect(badge).toBeTruthy();
        expect(badge).toBeInTheDocument();
        
        // 验证折扣徽章有正确的 CSS 类
        expect(badge?.className).toContain('badge');
        expect(badge?.className).toContain('badgeDiscount');
        
        // 验证折扣徽章显示折扣值
        expect(badge?.textContent).toBe(product.label.value);
        
        // 验证折扣徽章不包含 new 类
        expect(badge?.className).not.toContain('badgeNew');
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should not display badge for products without labels', () => {
    // 验证没有标签的产品不显示徽章
    const productWithoutLabelArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.constant(undefined),
    });

    fc.assert(
      fc.property(productWithoutLabelArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 验证徽章不存在
        const badge = container.querySelector('[class*="badge"]');
        expect(badge).toBeNull();
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should position badge in the top-right corner of the image container', () => {
    // 验证徽章位置在图片容器的右上角
    const testProducts: ProductCardProps[] = [
      {
        id: '1',
        name: 'Test Product 1',
        description: 'Test Description',
        price: 1000000,
        image: '/assets/images/product-muggo.png',
        label: { type: 'new' },
      },
      {
        id: '2',
        name: 'Test Product 2',
        description: 'Test Description',
        price: 2000000,
        originalPrice: 3000000,
        image: '/assets/images/product-pingky.png',
        label: { type: 'discount', value: '-30%' },
      },
      {
        id: '3',
        name: 'Test Product 3',
        description: 'Test Description',
        price: 5000000,
        originalPrice: 10000000,
        image: '/assets/images/product-potty.png',
        label: { type: 'discount', value: '-50%' },
      },
    ];

    testProducts.forEach((product) => {
      const { container, unmount } = render(<ProductCard {...product} />);
      
      // 验证图片容器存在
      const imageContainer = container.querySelector('[class*="imageContainer"]');
      expect(imageContainer).toBeTruthy();
      
      // 验证徽章存在且在图片容器内
      const badge = container.querySelector('[class*="badge"]');
      expect(badge).toBeTruthy();
      expect(imageContainer?.contains(badge!)).toBe(true);
      
      // 验证徽章是图片容器的直接子元素
      const imageContainerChildren = Array.from(imageContainer?.children || []);
      expect(imageContainerChildren).toContain(badge);
      
      unmount();
    });
  });

  it('should display badge with circular shape styling', () => {
    // 验证徽章是圆形的（通过 CSS 类）
    const productWithLabelArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }),
      name: fc.string({ minLength: 1, maxLength: 50 }),
      description: fc.string({ minLength: 1, maxLength: 100 }),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
      label: fc.oneof(
        fc.record({ type: fc.constant('new' as const), value: fc.constant(undefined) }),
        fc.record({ type: fc.constant('discount' as const), value: fc.constant('-30%') })
      ),
    });

    fc.assert(
      fc.property(productWithLabelArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 验证徽章存在
        const badge = container.querySelector('[class*="badge"]');
        expect(badge).toBeTruthy();
        
        // 验证徽章有 badge 基础类（该类应用圆形样式）
        expect(badge?.className).toContain('badge');
        
        // 验证徽章有类型特定的类
        if (product.label.type === 'new') {
          expect(badge?.className).toContain('badgeNew');
        } else {
          expect(badge?.className).toContain('badgeDiscount');
        }
        
        unmount();
      }),
      { numRuns: 50 }
    );
  });

  it('should maintain badge visibility regardless of other product properties', () => {
    // 验证徽章显示不受其他产品属性影响
    const productWithLabelArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constantFrom(
        '/assets/images/product-muggo.png',
        '/assets/images/product-pingky.png',
        '/assets/images/product-potty.png',
        '/assets/images/product-respira.png'
      ),
      // 随机包含或不包含 originalPrice
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      // 确保有标签
      label: fc.oneof(
        fc.record({ type: fc.constant('new' as const), value: fc.constant(undefined) }),
        fc.record({ type: fc.constant('discount' as const), value: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0) })
      ),
    });

    fc.assert(
      fc.property(productWithLabelArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 无论其他属性如何，只要有 label，徽章就应该显示
        const badge = container.querySelector('[class*="badge"]');
        expect(badge).toBeTruthy();
        expect(badge).toBeInTheDocument();
        
        // 验证徽章内容正确
        if (product.label.type === 'new') {
          expect(badge?.textContent).toBe('New');
        } else {
          expect(badge?.textContent).toBe(product.label.value);
        }
        
        // 验证其他必需字段仍然存在（徽章不影响其他元素）
        const productName = container.querySelector('[class*="productName"]');
        const productDescription = container.querySelector('[class*="productDescription"]');
        const priceContainer = container.querySelector('[class*="priceContainer"]');
        
        expect(productName).toBeTruthy();
        expect(productDescription).toBeTruthy();
        expect(priceContainer).toBeTruthy();
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: landing-page, Property 8: 产品卡片悬停覆盖层
 * 验证需求：4.6
 * 
 * 属性：对于任意产品卡片，当鼠标悬停时应该显示包含"Add to cart"、"Share"、"Compare"和"Like"操作的覆盖层
 */
describe('Property 8: Product card hover overlay', () => {
  it('should display overlay with all action buttons when hovering over any product card', () => {
    // 定义产品数据生成器
    const productArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constantFrom(
        '/assets/images/product-muggo.png',
        '/assets/images/product-pingky.png',
        '/assets/images/product-potty.png',
        '/assets/images/product-respira.png'
      ),
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.option(
        fc.oneof(
          fc.record({ type: fc.constant('new' as const), value: fc.constant(undefined) }),
          fc.record({ type: fc.constant('discount' as const), value: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0) })
        ),
        { nil: undefined }
      ),
    });

    fc.assert(
      fc.property(productArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 获取产品卡片元素
        const productCard = container.querySelector('[data-product-id]');
        expect(productCard).toBeTruthy();

        // 初始状态：覆盖层不应该存在（因为没有悬停）
        let overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeNull();
        
        // 模拟鼠标悬停事件
        if (productCard) {
          fireEvent.mouseEnter(productCard);
        }
        
        // 悬停后：覆盖层应该显示
        overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeTruthy();
        expect(overlay).toBeInTheDocument();
        
        // 1. 验证 "Add to cart" 按钮存在
        const addToCartBtn = overlay?.querySelector('[class*="addToCartBtn"]');
        expect(addToCartBtn).toBeTruthy();
        expect(addToCartBtn).toBeInTheDocument();
        expect(addToCartBtn?.textContent).toBe('Add to cart');
        expect(addToCartBtn?.tagName).toBe('BUTTON');
        
        // 2. 验证操作按钮容器存在
        const actionsContainer = overlay?.querySelector('[class*="actions"]');
        expect(actionsContainer).toBeTruthy();
        expect(actionsContainer).toBeInTheDocument();

        // 3. 验证所有操作按钮存在（Share、Compare、Like）
        const actionButtons = actionsContainer?.querySelectorAll('[class*="actionBtn"]');
        expect(actionButtons?.length).toBe(3);
        
        // 将 NodeList 转换为数组以便操作
        const actionButtonsArray = Array.from(actionButtons || []);
        const buttonTexts = actionButtonsArray.map(btn => btn.textContent?.trim());
        
        // 验证包含所有必需的操作按钮
        expect(buttonTexts).toContain('Share');
        expect(buttonTexts).toContain('Compare');
        expect(buttonTexts).toContain('Like');
        
        // 4. 验证每个操作按钮都是 button 元素
        actionButtonsArray.forEach(btn => {
          expect(btn.tagName).toBe('BUTTON');
        });
        
        // 模拟鼠标离开事件
        if (productCard) {
          fireEvent.mouseLeave(productCard);
        }
        
        // 鼠标离开后：覆盖层应该消失
        overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeNull();
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should display overlay in the correct position within image container', () => {
    // 验证覆盖层在图片容器内的正确位置
    const testProducts: ProductCardProps[] = [
      {
        id: '1',
        name: 'Syltherine',
        description: 'Stylish cafe chair',
        price: 2500000,
        image: '/assets/images/product-muggo.png',
      },
      {
        id: '2',
        name: 'Leviosa',
        description: 'Stylish cafe chair',
        price: 2500000,
        originalPrice: 3500000,
        image: '/assets/images/product-pingky.png',
        label: { type: 'discount', value: '-30%' },
      },
    ];

    testProducts.forEach((product) => {
      const { container, unmount } = render(<ProductCard {...product} />);
      
      const productCard = container.querySelector('[data-product-id]');
      const imageContainer = container.querySelector('[class*="imageContainer"]');
      
      expect(productCard).toBeTruthy();
      expect(imageContainer).toBeTruthy();
      
      // 模拟悬停
      if (productCard) {
        fireEvent.mouseEnter(productCard);
      }
      
      // 验证覆盖层存在
      const overlay = container.querySelector('[class*="overlay"]');
      expect(overlay).toBeTruthy();
      
      // 验证覆盖层在图片容器内
      expect(imageContainer?.contains(overlay!)).toBe(true);
      
      unmount();
    });
  });

  it('should display all action buttons with correct icons', () => {
    // 验证所有操作按钮都有正确的图标
    const sampleProduct: ProductCardProps = {
      id: 'test-1',
      name: 'Test Product',
      description: 'Test Description',
      price: 1000000,
      image: '/assets/images/product-muggo.png',
    };

    const { container, unmount } = render(<ProductCard {...sampleProduct} />);
    
    const productCard = container.querySelector('[data-product-id]');
    if (productCard) {
      fireEvent.mouseEnter(productCard);
    }
    
    const overlay = container.querySelector('[class*="overlay"]');
    expect(overlay).toBeTruthy();
    
    // 验证 Share 按钮和图标
    const shareBtn = Array.from(overlay?.querySelectorAll('[class*="actionBtn"]') || [])
      .find(btn => btn.textContent?.includes('Share'));
    expect(shareBtn).toBeTruthy();
    const shareIcon = shareBtn?.querySelector('img');
    expect(shareIcon).toBeTruthy();
    expect(shareIcon?.getAttribute('src')).toBe('/assets/icons/share-icon.svg');
    
    // 验证 Compare 按钮和图标
    const compareBtn = Array.from(overlay?.querySelectorAll('[class*="actionBtn"]') || [])
      .find(btn => btn.textContent?.includes('Compare'));
    expect(compareBtn).toBeTruthy();
    const compareIcon = compareBtn?.querySelector('img');
    expect(compareIcon).toBeTruthy();
    expect(compareIcon?.getAttribute('src')).toBe('/assets/icons/compare-icon.svg');
    
    // 验证 Like 按钮和图标
    const likeBtn = Array.from(overlay?.querySelectorAll('[class*="actionBtn"]') || [])
      .find(btn => btn.textContent?.includes('Like'));
    expect(likeBtn).toBeTruthy();
    const likeIcon = likeBtn?.querySelector('img');
    expect(likeIcon).toBeTruthy();
    expect(likeIcon?.getAttribute('src')).toBe('/assets/icons/heart-icon.svg');
    
    unmount();
  });

  it('should maintain overlay functionality regardless of product properties', () => {
    // 验证覆盖层功能不受产品其他属性影响
    const productArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.option(
        fc.oneof(
          fc.record({ type: fc.constant('new' as const), value: fc.constant(undefined) }),
          fc.record({ type: fc.constant('discount' as const), value: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0) })
        ),
        { nil: undefined }
      ),
    });

    fc.assert(
      fc.property(productArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        const productCard = container.querySelector('[data-product-id]');
        
        // 悬停前：覆盖层不存在
        let overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeNull();
        
        // 悬停
        if (productCard) {
          fireEvent.mouseEnter(productCard);
        }
        
        // 悬停后：覆盖层存在且包含所有必需元素
        overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeTruthy();
        
        const addToCartBtn = overlay?.querySelector('[class*="addToCartBtn"]');
        const actionButtons = overlay?.querySelectorAll('[class*="actionBtn"]');
        
        expect(addToCartBtn).toBeTruthy();
        expect(actionButtons?.length).toBe(3);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: landing-page, Property 17: 产品卡片悬停过渡
 * 验证需求：9.2
 * 
 * 属性：对于任意产品卡片，悬停时覆盖层应该以平滑过渡显示
 */
describe('Property 17: Product card hover transition', () => {
  it('should display overlay with smooth transition animation when hovering over any product card', () => {
    // 定义产品数据生成器
    const productArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constantFrom(
        '/assets/images/product-muggo.png',
        '/assets/images/product-pingky.png',
        '/assets/images/product-potty.png',
        '/assets/images/product-respira.png'
      ),
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.option(
        fc.oneof(
          fc.record({ type: fc.constant('new' as const), value: fc.constant(undefined) }),
          fc.record({ type: fc.constant('discount' as const), value: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0) })
        ),
        { nil: undefined }
      ),
    });

    fc.assert(
      fc.property(productArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        // 获取产品卡片元素
        const productCard = container.querySelector('[data-product-id]');
        expect(productCard).toBeTruthy();

        // 初始状态：覆盖层不应该存在
        let overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeNull();
        
        // 模拟鼠标悬停事件
        if (productCard) {
          fireEvent.mouseEnter(productCard);
        }
        
        // 悬停后：覆盖层应该显示
        overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeTruthy();
        expect(overlay).toBeInTheDocument();
        
        // 1. 验证覆盖层有 overlay CSS 类（包含过渡动画样式）
        // overlay 类在 CSS 中定义了 fadeIn 动画和 0.3s ease 过渡
        expect(overlay?.className).toContain('overlay');
        
        // 2. 验证覆盖层的样式属性（确保应用了正确的 CSS 类）
        const computedStyle = window.getComputedStyle(overlay!);
        
        // 验证覆盖层的定位（绝对定位，覆盖整个图片容器）
        expect(computedStyle.position).toBe('absolute');
        
        // 验证覆盖层的背景色存在（半透明黑色）
        expect(computedStyle.backgroundColor).toBeTruthy();
        
        // 验证覆盖层的 display 属性（flex 布局）
        expect(computedStyle.display).toBe('flex');
        
        // 3. 验证覆盖层包含所有必需的交互元素（确保过渡不影响内容）
        const addToCartBtn = overlay?.querySelector('[class*="addToCartBtn"]');
        const actionButtons = overlay?.querySelectorAll('[class*="actionBtn"]');
        
        expect(addToCartBtn).toBeTruthy();
        expect(actionButtons?.length).toBe(3);
        
        // 4. 验证覆盖层在图片容器内（正确的层级结构）
        const imageContainer = container.querySelector('[class*="imageContainer"]');
        expect(imageContainer?.contains(overlay!)).toBe(true);
        
        // 5. 验证覆盖层的 z-index（应该在其他元素之上）
        expect(computedStyle.zIndex).toBeTruthy();
        
        // 模拟鼠标离开事件
        if (productCard) {
          fireEvent.mouseLeave(productCard);
        }
        
        // 鼠标离开后：覆盖层应该消失（平滑过渡）
        overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeNull();
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should apply smooth transition to overlay for specific test products', () => {
    // 测试特定产品以验证过渡效果的一致性
    const testProducts: ProductCardProps[] = [
      {
        id: '1',
        name: 'Syltherine',
        description: 'Stylish cafe chair',
        price: 2500000,
        image: '/assets/images/product-muggo.png',
      },
      {
        id: '2',
        name: 'Leviosa',
        description: 'Stylish cafe chair',
        price: 2500000,
        originalPrice: 3500000,
        image: '/assets/images/product-pingky.png',
        label: { type: 'discount', value: '-30%' },
      },
      {
        id: '4',
        name: 'Respira',
        description: 'Outdoor bar table and stool',
        price: 500000,
        image: '/assets/images/product-respira.png',
        label: { type: 'new' },
      },
    ];

    testProducts.forEach((product) => {
      const { container, unmount } = render(<ProductCard {...product} />);
      
      const productCard = container.querySelector('[data-product-id]');
      expect(productCard).toBeTruthy();
      
      // 悬停前：无覆盖层
      let overlay = container.querySelector('[class*="overlay"]');
      expect(overlay).toBeNull();
      
      // 触发悬停
      if (productCard) {
        fireEvent.mouseEnter(productCard);
      }
      
      // 悬停后：覆盖层出现
      overlay = container.querySelector('[class*="overlay"]');
      expect(overlay).toBeTruthy();
      
      // 验证覆盖层有正确的 CSS 类（包含过渡动画定义）
      expect(overlay?.className).toContain('overlay');
      
      // 验证覆盖层的样式属性
      const computedStyle = window.getComputedStyle(overlay!);
      
      // 验证覆盖层的定位和布局
      expect(computedStyle.position).toBe('absolute');
      expect(computedStyle.display).toBe('flex');
      
      // 验证覆盖层包含所有交互元素
      const addToCartBtn = overlay?.querySelector('[class*="addToCartBtn"]');
      const actionButtons = overlay?.querySelectorAll('[class*="actionBtn"]');
      expect(addToCartBtn).toBeTruthy();
      expect(actionButtons?.length).toBe(3);
      
      unmount();
    });
  });

  it('should maintain smooth transition regardless of product properties', () => {
    // 验证过渡效果不受产品其他属性影响
    const productArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
      // 随机包含或不包含可选属性
      originalPrice: fc.option(fc.integer({ min: 1, max: 100000000 }), { nil: undefined }),
      label: fc.option(
        fc.oneof(
          fc.record({ type: fc.constant('new' as const), value: fc.constant(undefined) }),
          fc.record({ type: fc.constant('discount' as const), value: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0) })
        ),
        { nil: undefined }
      ),
    });

    fc.assert(
      fc.property(productArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        const productCard = container.querySelector('[data-product-id]');
        
        // 触发悬停
        if (productCard) {
          fireEvent.mouseEnter(productCard);
        }
        
        // 验证覆盖层存在并有过渡动画样式类
        const overlay = container.querySelector('[class*="overlay"]');
        expect(overlay).toBeTruthy();
        
        // 验证覆盖层有正确的 CSS 类（包含过渡动画定义）
        expect(overlay?.className).toContain('overlay');
        
        // 验证样式属性（无论产品其他属性如何）
        const computedStyle = window.getComputedStyle(overlay!);
        expect(computedStyle.position).toBe('absolute');
        expect(computedStyle.display).toBe('flex');
        
        // 验证覆盖层内容完整（过渡不影响功能）
        const addToCartBtn = overlay?.querySelector('[class*="addToCartBtn"]');
        const actionButtons = overlay?.querySelectorAll('[class*="actionBtn"]');
        
        expect(addToCartBtn).toBeTruthy();
        expect(actionButtons?.length).toBe(3);
        
        unmount();
      }),
      { numRuns: 100 }
    );
  });

  it('should apply transition animation with correct CSS properties', () => {
    // 验证过渡动画的 CSS 属性配置
    const sampleProduct: ProductCardProps = {
      id: 'test-transition',
      name: 'Test Product',
      description: 'Test Description',
      price: 1000000,
      image: '/assets/images/product-muggo.png',
    };

    const { container, unmount } = render(<ProductCard {...sampleProduct} />);
    
    const productCard = container.querySelector('[data-product-id]');
    
    // 触发悬停
    if (productCard) {
      fireEvent.mouseEnter(productCard);
    }
    
    const overlay = container.querySelector('[class*="overlay"]');
    expect(overlay).toBeTruthy();
    
    // 验证覆盖层有正确的 CSS 类（包含 fadeIn 动画定义）
    expect(overlay?.className).toContain('overlay');
    
    // 获取计算后的样式
    const computedStyle = window.getComputedStyle(overlay!);
    
    // 验证覆盖层的定位（绝对定位，覆盖整个图片容器）
    expect(computedStyle.position).toBe('absolute');
    
    // 验证覆盖层的背景色存在（半透明黑色）
    expect(computedStyle.backgroundColor).toBeTruthy();
    
    // 验证覆盖层的布局（flex 布局用于居中内容）
    expect(computedStyle.display).toBe('flex');
    expect(computedStyle.flexDirection).toBe('column');
    expect(computedStyle.alignItems).toBe('center');
    expect(computedStyle.justifyContent).toBe('center');
    
    // 验证覆盖层的 z-index（应该在其他元素之上）
    expect(computedStyle.zIndex).toBeTruthy();
    
    // 验证覆盖层覆盖整个图片容器
    expect(computedStyle.top).toBe('0px');
    expect(computedStyle.left).toBe('0px');
    expect(computedStyle.right).toBe('0px');
    expect(computedStyle.bottom).toBe('0px');
    
    unmount();
  });

  it('should show and hide overlay smoothly on multiple hover events', () => {
    // 验证多次悬停事件的过渡一致性
    const productArbitrary = fc.record<ProductCardProps>({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1, maxLength: 50 }).filter(s => s.trim().length > 0),
      description: fc.string({ minLength: 1, maxLength: 100 }).filter(s => s.trim().length > 0),
      price: fc.integer({ min: 1, max: 100000000 }),
      image: fc.constant('/assets/images/product-muggo.png'),
    });

    fc.assert(
      fc.property(productArbitrary, (product) => {
        const { container, unmount } = render(<ProductCard {...product} />);
        
        const productCard = container.querySelector('[data-product-id]');
        expect(productCard).toBeTruthy();
        
        // 执行多次悬停和离开操作
        for (let i = 0; i < 3; i++) {
          // 悬停
          if (productCard) {
            fireEvent.mouseEnter(productCard);
          }
          
          // 验证覆盖层出现并有动画
          let overlay = container.querySelector('[class*="overlay"]');
          expect(overlay).toBeTruthy();
          
          const computedStyle = window.getComputedStyle(overlay!);
          expect(computedStyle.animationName).not.toBe('none');
          
          // 离开
          if (productCard) {
            fireEvent.mouseLeave(productCard);
          }
          
          // 验证覆盖层消失
          overlay = container.querySelector('[class*="overlay"]');
          expect(overlay).toBeNull();
        }
        
        unmount();
      }),
      { numRuns: 50 }
    );
  });
});
