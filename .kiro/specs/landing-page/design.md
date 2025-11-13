# 设计文档

## 概述

本文档描述了 Furniro 电商平台着陆页的技术设计。着陆页是一个完全响应式的单页应用，使用 React 19.2 和 TypeScript 5.9 构建，采用 CSS 模块进行样式管理。设计遵循组件化架构，确保代码的可维护性和可复用性。

### 设计目标

1. **像素级还原 Figma 设计**：严格按照 Figma 设计稿实现所有视觉元素
2. **响应式布局**：支持桌面、平板和移动设备
3. **性能优化**：快速加载和流畅的用户体验
4. **可维护性**：清晰的组件结构和代码组织
5. **类型安全**：充分利用 TypeScript 的类型系统

## 架构

### 整体架构

着陆页采用组件化架构，将页面分解为独立的、可复用的组件。架构遵循以下原则：

- **单一职责**：每个组件只负责一个功能
- **组件组合**：通过组合小组件构建复杂 UI
- **Props 驱动**：组件通过 props 接收数据和配置
- **样式隔离**：使用 CSS 模块避免样式冲突

### 目录结构

```
src/
├── components/
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── Header.module.css
│   ├── Hero/
│   │   ├── Hero.tsx
│   │   └── Hero.module.css
│   ├── BrowseRange/
│   │   ├── BrowseRange.tsx
│   │   ├── BrowseRange.module.css
│   │   └── CategoryCard.tsx
│   ├── Products/
│   │   ├── Products.tsx
│   │   ├── Products.module.css
│   │   ├── ProductCard.tsx
│   │   └── ProductCard.module.css
│   ├── Inspiration/
│   │   ├── Inspiration.tsx
│   │   ├── Inspiration.module.css
│   │   └── Carousel.tsx
│   ├── ShareSetup/
│   │   ├── ShareSetup.tsx
│   │   └── ShareSetup.module.css
│   └── Footer/
│       ├── Footer.tsx
│       └── Footer.module.css
├── pages/
│   └── LandingPage.tsx
├── types/
│   └── index.ts
├── constants/
│   ├── colors.ts
│   └── products.ts
├── assets/
│   ├── images/
│   └── icons/
├── App.tsx
└── main.tsx
```

## 组件和接口

### 1. Header 组件

**职责**：显示导航栏，包含品牌标志、导航链接和用户操作图标

**Props 接口**：
```typescript
interface HeaderProps {
  className?: string;
}
```

**子组件**：
- Logo：品牌标志和名称
- Navigation：导航链接列表
- UserActions：用户操作图标（账户、搜索、心愿单、购物车）

### 2. Hero 组件

**职责**：显示主横幅区域，包含背景图片和行动号召

**Props 接口**：
```typescript
interface HeroProps {
  className?: string;
}
```

**状态**：无（静态内容）

### 3. BrowseRange 组件

**职责**：显示房间类别浏览区域

**Props 接口**：
```typescript
interface BrowseRangeProps {
  className?: string;
}

interface CategoryCardProps {
  image: string;
  title: string;
  alt: string;
}
```

### 4. Products 组件

**职责**：显示产品网格和"Show More"按钮

**Props 接口**：
```typescript
interface ProductsProps {
  className?: string;
}

interface ProductCardProps {
  id: string;
  image: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  label?: {
    type: 'new' | 'discount';
    value?: string;
  };
}
```

**状态**：
- `hoveredProduct: string | null` - 当前悬停的产品 ID

### 5. Inspiration 组件

**职责**：显示房间灵感轮播

**Props 接口**：
```typescript
interface InspirationProps {
  className?: string;
}

interface InspirationSlide {
  id: string;
  image: string;
  roomType: string;
  title: string;
}
```

**状态**：
- `currentSlide: number` - 当前显示的幻灯片索引
- `slides: InspirationSlide[]` - 幻灯片数据

### 6. ShareSetup 组件

**职责**：显示用户生成内容的瀑布流网格

**Props 接口**：
```typescript
interface ShareSetupProps {
  className?: string;
}

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}
```

### 7. Footer 组件

**职责**：显示页脚信息和新闻订阅

**Props 接口**：
```typescript
interface FooterProps {
  className?: string;
}
```

**状态**：
- `email: string` - 订阅邮箱输入值

## 数据模型

### Product 类型

```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  label?: {
    type: 'new' | 'discount';
    value?: string; // 折扣百分比，如 "-30%"
  };
}
```

### Category 类型

```typescript
interface Category {
  id: string;
  name: string;
  image: string;
}
```

### InspirationRoom 类型

```typescript
interface InspirationRoom {
  id: string;
  image: string;
  roomType: string;
  title: string;
}
```

### 设计令牌（Design Tokens）

```typescript
// colors.ts
export const colors = {
  primary: '#B88E2F',
  fontColor: '#333333',
  fontColor1: '#666666',
  lightBg: '#F4F5F7',
  gray1: '#3A3A3A',
  gray2: '#616161',
  gray3: '#898989',
  gray4: '#B0B0B0',
  gray5: '#D8D8D8',
  white: '#FFFFFF',
  redAccent: '#E97171',
  greenAccent: '#2EC1AC',
  creamBg: '#FFF3E3',
  inspirationBg: '#FCF8F3',
} as const;
```

## 正确性属性

基于需求文档中的验收标准，我们定义以下可测试的正确性属性。这些属性将通过属性基测试（Property-Based Testing）来验证。

### 属性 1：背景图片响应式行为

*对于任意*视口宽度，Hero 区域的背景图片应该覆盖全宽并保持适当的宽高比
**验证需求：1.4**

### 属性 2：导航链接悬停反馈

*对于任意*导航链接，当鼠标悬停时应该提供视觉反馈（样式变化）
**验证需求：2.4**

### 属性 3：类别卡片结构完整性

*对于任意*类别卡片，都应该包含图片元素和类别标签文本
**验证需求：3.3**

### 属性 4：类别卡片尺寸一致性

*对于所有*类别卡片，它们的尺寸和间距应该保持一致
**验证需求：3.5**

### 属性 5：产品卡片必需字段

*对于任意*产品卡片，都应该包含产品图片、名称、描述和价格
**验证需求：4.3**

### 属性 6：折扣产品价格显示

*对于任意*有折扣的产品，应该同时显示带删除线的原价和折扣价
**验证需求：4.4**

### 属性 7：产品标签显示

*对于任意*有标签（New 或折扣百分比）的产品，应该在产品图片右上角显示圆形徽章
**验证需求：4.5**

### 属性 8：产品卡片悬停覆盖层

*对于任意*产品卡片，当鼠标悬停时应该显示包含"Add to cart"、"Share"、"Compare"和"Like"操作的覆盖层
**验证需求：4.6**

### 属性 9：轮播导航功能

*对于任意*当前幻灯片索引，点击下一个箭头后应该过渡到下一张幻灯片（或循环回第一张）
**验证需求：5.5**

### 属性 10：图片尺寸多样性

*对于*分享区域的图片网格，应该包含不同尺寸的图片以创造视觉趣味
**验证需求：6.3**

### 属性 11：移动端单列布局

*对于任意*移动设备视口宽度（< 768px），着陆页的主要内容区域应该调整为单列格式
**验证需求：8.1**

### 属性 12：移动端导航适配

*对于任意*移动设备视口宽度（< 768px），导航栏应该调整为移动友好格式
**验证需求：8.2**

### 属性 13：移动端产品网格列数

*对于任意*移动设备视口宽度（< 768px），产品网格应该减少列数以适应屏幕宽度
**验证需求：8.3**

### 属性 14：移动端 Hero 区域布局

*对于任意*移动设备视口宽度（< 768px），Hero 区域应该垂直堆叠内容并调整文本大小
**验证需求：8.4**

### 属性 15：移动端页脚布局

*对于任意*移动设备视口宽度（< 768px），页脚列应该垂直堆叠
**验证需求：8.5**

### 属性 16：按钮悬停视觉反馈

*对于任意*按钮元素，当鼠标悬停时应该改变视觉外观
**验证需求：9.1**

### 属性 17：产品卡片悬停过渡

*对于任意*产品卡片，悬停时覆盖层应该以平滑过渡显示
**验证需求：9.2**

### 属性 18：导航链接悬停反馈

*对于任意*导航链接，当鼠标悬停时应该提供视觉反馈
**验证需求：9.3**

### 属性 19：焦点指示器显示

*对于任意*交互元素，当获得焦点时应该显示适当的焦点指示器
**验证需求：9.4**

### 属性 20：按钮点击反馈

*对于任意*按钮元素，当点击时应该提供即时视觉反馈
**验证需求：9.5**

## 错误处理

### 图片加载失败

**场景**：图片资源加载失败

**处理策略**：
1. 显示占位符图片或背景色
2. 在控制台记录错误信息
3. 不影响页面其他部分的正常显示

**实现**：
```typescript
<img 
  src={imageSrc} 
  alt={altText}
  onError={(e) => {
    e.currentTarget.src = '/placeholder.png';
    console.error(`Failed to load image: ${imageSrc}`);
  }}
/>
```

### 轮播边界处理

**场景**：用户在第一张或最后一张幻灯片时点击导航

**处理策略**：
1. 在最后一张时点击"下一个"，循环回第一张
2. 在第一张时点击"上一个"，跳转到最后一张
3. 提供平滑的过渡动画

### 表单验证

**场景**：用户在新闻订阅表单中输入无效邮箱

**处理策略**：
1. 实时验证邮箱格式
2. 显示错误提示信息
3. 禁用提交按钮直到输入有效

**实现**：
```typescript
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
```

### 响应式断点处理

**场景**：浏览器窗口大小改变

**处理策略**：
1. 使用 CSS 媒体查询自动调整布局
2. 使用 `window.matchMedia` 监听断点变化
3. 确保过渡平滑，避免布局闪烁

## 测试策略

### 单元测试

使用 Vitest 和 React Testing Library 进行组件单元测试。

**测试范围**：
- 组件渲染测试
- Props 传递测试
- 事件处理测试
- 条件渲染测试

**示例**：
```typescript
describe('ProductCard', () => {
  it('should render product information correctly', () => {
    const product = {
      id: '1',
      name: 'Test Product',
      description: 'Test Description',
      price: 1000,
      image: '/test.jpg'
    };
    
    render(<ProductCard {...product} />);
    
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText(/1000/)).toBeInTheDocument();
  });
});
```

### 属性基测试（Property-Based Testing）

使用 **fast-check** 库进行属性基测试。

**配置**：
- 每个属性测试运行至少 100 次迭代
- 使用随机生成的测试数据
- 每个测试必须明确标注对应的正确性属性

**测试库选择**：fast-check（JavaScript/TypeScript 的属性基测试库）

**示例**：
```typescript
import fc from 'fast-check';

/**
 * Feature: landing-page, Property 5: 产品卡片必需字段
 * 验证需求：4.3
 */
describe('Property 5: Product card required fields', () => {
  it('should always render all required fields for any product', () => {
    fc.assert(
      fc.property(
        fc.record({
          id: fc.string(),
          name: fc.string({ minLength: 1 }),
          description: fc.string({ minLength: 1 }),
          price: fc.integer({ min: 0 }),
          image: fc.webUrl()
        }),
        (product) => {
          const { container } = render(<ProductCard {...product} />);
          
          // 验证所有必需字段都存在
          expect(container.querySelector('img')).toBeInTheDocument();
          expect(screen.getByText(product.name)).toBeInTheDocument();
          expect(screen.getByText(product.description)).toBeInTheDocument();
          expect(screen.getByText(new RegExp(product.price.toString()))).toBeInTheDocument();
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### 集成测试

测试多个组件协同工作的场景。

**测试范围**：
- 页面整体渲染
- 组件间交互
- 数据流动

### 视觉回归测试

使用 Chrome DevTools 进行视觉对比测试。

**测试流程**：
1. 在开发环境中运行应用
2. 使用 Chrome DevTools 截图
3. 与 Figma 设计稿对比
4. 验证像素级还原度

**对比维度**：
- 布局位置
- 颜色值
- 字体大小和行高
- 间距和边距
- 响应式断点

### 响应式测试

测试不同屏幕尺寸下的布局表现。

**测试断点**：
- 移动端：320px, 375px, 425px
- 平板：768px, 1024px
- 桌面：1440px, 1920px

**测试内容**：
- 布局调整
- 文本大小
- 图片缩放
- 导航菜单变化

### 可访问性测试

确保页面符合 WCAG 2.1 AA 标准。

**测试工具**：
- axe-core
- React Testing Library 的可访问性查询

**测试内容**：
- 语义化 HTML
- ARIA 属性
- 键盘导航
- 焦点管理
- 颜色对比度

## 性能优化

### 图片优化

1. **懒加载**：使用 `loading="lazy"` 属性延迟加载非首屏图片
2. **响应式图片**：使用 `srcset` 提供不同尺寸的图片
3. **格式优化**：优先使用 WebP 格式，提供 JPEG/PNG 作为后备
4. **压缩**：使用工具压缩图片，减小文件大小

```typescript
<img
  src="/images/product-small.webp"
  srcSet="/images/product-small.webp 300w, /images/product-medium.webp 600w, /images/product-large.webp 1200w"
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  alt="Product"
  loading="lazy"
/>
```

### 代码分割

1. **路由级分割**：虽然是单页应用，但可以为未来扩展做准备
2. **组件级分割**：使用 `React.lazy` 和 `Suspense` 延迟加载大型组件

```typescript
const Inspiration = React.lazy(() => import('./components/Inspiration/Inspiration'));

<Suspense fallback={<div>Loading...</div>}>
  <Inspiration />
</Suspense>
```

### CSS 优化

1. **CSS 模块**：自动生成唯一类名，避免样式冲突
2. **关键 CSS**：内联首屏关键样式
3. **移除未使用的样式**：通过构建工具自动清理

### 渲染优化

1. **React.memo**：对纯展示组件使用 memo 避免不必要的重渲染
2. **useMemo/useCallback**：缓存计算结果和回调函数
3. **虚拟滚动**：对长列表使用虚拟滚动（如果产品数量很多）

```typescript
const ProductCard = React.memo(({ product }: ProductCardProps) => {
  // 组件实现
});
```

## 实现细节

### 响应式断点

```css
/* Mobile */
@media (max-width: 767px) {
  /* 单列布局 */
}

/* Tablet */
@media (min-width: 768px) and (max-width: 1023px) {
  /* 2列布局 */
}

/* Desktop */
@media (min-width: 1024px) {
  /* 4列布局 */
}
```

### 动画和过渡

使用 CSS transitions 实现平滑的交互效果：

```css
.button {
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.button:hover {
  background-color: #a07828;
  transform: translateY(-2px);
}

.product-overlay {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .product-overlay {
  opacity: 1;
}
```

### 图片资源管理

**下载策略**：
1. 从 Figma MCP localhost 服务器下载所有图片
2. 保存到 `public/assets/images/` 目录
3. SVG 图标保存到 `public/assets/icons/` 目录
4. 使用原始文件名或基于内容的哈希命名

**引用方式**：
```typescript
// 在组件中引用
import heroImage from '/assets/images/hero-bg.jpg';

// 或直接使用公共路径
<img src="/assets/images/hero-bg.jpg" alt="Hero" />
```

### 字体加载

使用 Google Fonts 加载 Poppins 和 Montserrat 字体：

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### 状态管理

由于是静态展示页面，大部分组件不需要复杂的状态管理。仅在以下场景使用 React state：

1. **轮播组件**：当前幻灯片索引
2. **产品卡片**：悬停状态
3. **新闻订阅表单**：邮箱输入值和验证状态

```typescript
// 轮播状态
const [currentSlide, setCurrentSlide] = useState(0);

// 产品悬停状态
const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

// 表单状态
const [email, setEmail] = useState('');
const [isValid, setIsValid] = useState(false);
```

## 部署和构建

### 构建配置

Vite 配置已经包含在项目中，无需额外配置。

**构建命令**：
```bash
npm run build
```

**预览构建**：
```bash
npm run preview
```

### 环境变量

如果需要配置 API 端点或其他环境变量，使用 `.env` 文件：

```
VITE_API_URL=https://api.furniro.com
```

### 静态资源处理

Vite 会自动处理 `public/` 目录下的静态资源，这些资源会被复制到构建输出目录。

## 浏览器兼容性

**目标浏览器**：
- Chrome/Edge (最新版本)
- Firefox (最新版本)
- Safari (最新版本)
- 移动浏览器 (iOS Safari, Chrome Mobile)

**Polyfills**：
Vite 会根据 browserslist 配置自动添加必要的 polyfills。

## 开发工作流

1. **本地开发**：`npm run dev`
2. **代码检查**：`npm run lint`
3. **类型检查**：`tsc --noEmit`
4. **运行测试**：`npm test`
5. **构建生产版本**：`npm run build`
6. **预览生产版本**：`npm run preview`

## 文档和注释

### 组件文档

每个组件应包含 JSDoc 注释：

```typescript
/**
 * ProductCard 组件
 * 
 * 显示单个产品的卡片，包含图片、名称、描述、价格和交互覆盖层
 * 
 * @param {ProductCardProps} props - 组件属性
 * @returns {JSX.Element} 产品卡片组件
 * 
 * @example
 * <ProductCard
 *   id="1"
 *   name="Syltherine"
 *   description="Stylish cafe chair"
 *   price={2500000}
 *   originalPrice={3500000}
 *   image="/assets/images/product-1.jpg"
 *   label={{ type: 'discount', value: '-30%' }}
 * />
 */
```

### 类型定义

所有类型定义应集中在 `src/types/index.ts` 文件中，并包含详细注释。

## 维护和扩展

### 添加新产品

在 `src/constants/products.ts` 中添加新产品数据：

```typescript
export const products: Product[] = [
  {
    id: '1',
    name: 'Syltherine',
    description: 'Stylish cafe chair',
    price: 2500000,
    originalPrice: 3500000,
    image: '/assets/images/product-1.jpg',
    label: { type: 'discount', value: '-30%' }
  },
  // 添加新产品...
];
```

### 修改设计令牌

在 `src/constants/colors.ts` 中修改颜色值，所有组件会自动应用新颜色。

### 添加新组件

1. 在 `src/components/` 下创建新目录
2. 创建组件文件和对应的 CSS 模块文件
3. 定义 TypeScript 接口
4. 编写单元测试
5. 在父组件中引入使用
